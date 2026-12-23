import boundariesJson from "@/data/boundaries.json";
import briefsJson from "@/data/briefs.json";
import fieldsJson from "@/data/fields.json";

import {
  MAX_IMPACT_CHARS,
  MAX_IMPACT_ITEMS,
  MAX_REFLECTION_CHARS,
  SCHEMA_VERSION,
  STORAGE_KEY,
} from "@/lib/constants";
import { isSafeHttpsUrl } from "@/lib/validators";
import type {
  AgeBucket,
  BoundaryTemplate,
  BriefPack,
  FieldId,
  FieldOption,
  FieldProgress,
  ImpactEntry,
  IssueBucket,
  JejakState,
} from "@/types/jejak";

const fields = fieldsJson as FieldOption[];
const briefs = briefsJson as BriefPack[];
const boundaries = boundariesJson as BoundaryTemplate[];

const LEGACY_BOUNDARY_MAP: Record<string, string> = {
  lembur: "lembur-mendadak",
  luar_jam: "chat-malam",
  akhir_pekan: "revisi-weekend",
};

const VALID_AGES: AgeBucket[] = ["Semua", "18–21", "22–25", "26–30"];
const VALID_ISSUES: IssueBucket[] = [
  "Semua",
  "Ditolak kerja",
  "Salah jurusan",
  "Usaha gagal",
];

export function createDefaultFieldProgress(): FieldProgress {
  return {
    briefIndex: { business: 0, problem: 0 },
    currentDay: 1,
    completedDays: [],
    day6Checks: [false, false, false],
    projectUrl: "",
    reflection: "",
  };
}

export function createDefaultState(): JejakState {
  const firstEnabled = fields.find((f) => f.enabled)?.id ?? "frontend";
  const initialProgress = createDefaultFieldProgress();

  return {
    schemaVersion: SCHEMA_VERSION,
    fieldId: firstEnabled,
    fieldProgress: {
      [firstEnabled]: initialProgress,
    },
    ...initialProgress,
    ageFilter: "Semua",
    issueFilter: "Semua",
    boundaryId: boundaries[0]?.id ?? "chat-malam",
    impacts: [],
    timerEndAt: null,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getBriefCountForField(fieldId: FieldId): number {
  const count = briefs.filter((item) => item.fieldId === fieldId).length;
  return count > 0 ? count : briefs.length;
}

function normalizeFieldProgress(
  input: Record<string, unknown>,
  fieldId: FieldId,
): FieldProgress {
  const progress = createDefaultFieldProgress();

  if (isRecord(input.briefIndex)) {
    const maxLen = getBriefCountForField(fieldId);
    const b = Number(input.briefIndex.business);
    if (Number.isInteger(b) && b >= 0 && b < maxLen) {
      progress.briefIndex.business = b;
    }
    progress.briefIndex.problem = 0;
  }

  if (
    typeof input.currentDay === "number" &&
    Number.isInteger(input.currentDay) &&
    input.currentDay >= 1 &&
    input.currentDay <= 7
  ) {
    progress.currentDay = input.currentDay;
  }

  if (Array.isArray(input.completedDays)) {
    const validDays = input.completedDays.filter(
      (d): d is number =>
        typeof d === "number" && Number.isInteger(d) && d >= 1 && d <= 7,
    );
    progress.completedDays = [...new Set(validDays)].sort((a, b) => a - b);
  }

  if (Array.isArray(input.day6Checks) && input.day6Checks.length === 3) {
    progress.day6Checks = [
      Boolean(input.day6Checks[0]),
      Boolean(input.day6Checks[1]),
      Boolean(input.day6Checks[2]),
    ];
  }

  if (typeof input.projectUrl === "string" && isSafeHttpsUrl(input.projectUrl)) {
    progress.projectUrl = input.projectUrl.trim();
  }

  if (typeof input.reflection === "string") {
    progress.reflection = input.reflection.slice(0, MAX_REFLECTION_CHARS);
  }

  return progress;
}

function normalizeImpacts(raw: unknown): ImpactEntry[] {
  if (!Array.isArray(raw)) return [];
  const clean: ImpactEntry[] = [];

  for (const item of raw) {
    if (!isRecord(item)) continue;
    const text = typeof item.text === "string" ? item.text.trim() : "";
    if (!text) continue;
    clean.push({
      id:
        typeof item.id === "string" && item.id.trim()
          ? item.id.slice(0, 64)
          : `imp-${clean.length + 1}`,
      text: text.slice(0, MAX_IMPACT_CHARS),
      createdAt:
        typeof item.createdAt === "string" ? item.createdAt.slice(0, 32) : "",
    });
    if (clean.length >= MAX_IMPACT_ITEMS) break;
  }

  return clean;
}

export function validateAndNormalizeState(input: unknown): JejakState {
  const base = createDefaultState();
  if (!isRecord(input)) return base;

  if (
    typeof input.fieldId === "string" &&
    fields.some((f) => f.id === input.fieldId && f.enabled)
  ) {
    base.fieldId = input.fieldId as FieldId;
  }

  const fieldProgress: Partial<Record<FieldId, FieldProgress>> = {};
  if (isRecord(input.fieldProgress)) {
    for (const [rawId, rawEntry] of Object.entries(input.fieldProgress)) {
      if (!isRecord(rawEntry)) continue;
      if (!fields.some((f) => f.id === rawId && f.enabled)) continue;
      const validId = rawId as FieldId;
      fieldProgress[validId] = normalizeFieldProgress(rawEntry, validId);
    }
  }

  // Migrasi otomatis v1 -> v2 jika slot bidang aktif belum ada di fieldProgress
  const activeProgress =
    fieldProgress[base.fieldId] ?? normalizeFieldProgress(input, base.fieldId);
  fieldProgress[base.fieldId] = activeProgress;

  base.fieldProgress = fieldProgress;
  base.briefIndex = activeProgress.briefIndex;
  base.currentDay = activeProgress.currentDay;
  base.completedDays = activeProgress.completedDays;
  base.day6Checks = activeProgress.day6Checks;
  base.projectUrl = activeProgress.projectUrl;
  base.reflection = activeProgress.reflection;

  if (
    typeof input.ageFilter === "string" &&
    VALID_AGES.includes(input.ageFilter as AgeBucket)
  ) {
    base.ageFilter = input.ageFilter as AgeBucket;
  }

  if (
    typeof input.issueFilter === "string" &&
    VALID_ISSUES.includes(input.issueFilter as IssueBucket)
  ) {
    base.issueFilter = input.issueFilter as IssueBucket;
  }

  if (typeof input.boundaryId === "string") {
    const mapped = LEGACY_BOUNDARY_MAP[input.boundaryId] ?? input.boundaryId;
    if (boundaries.some((b) => b.id === mapped)) {
      base.boundaryId = mapped;
    }
  }

  base.impacts = normalizeImpacts(input.impacts);

  if (typeof input.timerEndAt === "number" && Number.isFinite(input.timerEndAt)) {
    base.timerEndAt = input.timerEndAt;
  }

  return base;
}

export function loadState(): { state: JejakState; storageOk: boolean } {
  if (typeof window === "undefined") {
    return { state: createDefaultState(), storageOk: true };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { state: createDefaultState(), storageOk: true };
    const parsed: unknown = JSON.parse(raw);
    return { state: validateAndNormalizeState(parsed), storageOk: true };
  } catch {
    return { state: createDefaultState(), storageOk: false };
  }
}

export function saveState(state: JejakState): boolean {
  if (typeof window === "undefined") return true;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearLocalState(): boolean {
  if (typeof window === "undefined") return true;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}