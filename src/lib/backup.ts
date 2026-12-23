import { MAX_BACKUP_BYTES, SCHEMA_VERSION } from "@/lib/constants";
import { validateAndNormalizeState } from "@/lib/storage";
import type { FieldId, FieldProgress, JejakState } from "@/types/jejak";

interface BackupPayload {
  app: "jejak-ikhtiar";
  schemaVersion: number;
  exportedAt: string;
  includesFreeText: boolean;
  state: JejakState;
}

export function buildBackupJson(
  state: JejakState,
  includeFreeText = false,
): string {
  let safeState: JejakState = state;

  if (!includeFreeText) {
    const sanitizedProgress: Partial<Record<FieldId, FieldProgress>> = {};
    for (const [id, entry] of Object.entries(state.fieldProgress)) {
      if (!entry) continue;
      sanitizedProgress[id as FieldId] = {
        ...entry,
        reflection: "",
      };
    }

    safeState = {
      ...state,
      reflection: "",
      impacts: [],
      fieldProgress: sanitizedProgress,
    };
  }

  const payload: BackupPayload = {
    app: "jejak-ikhtiar",
    schemaVersion: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    includesFreeText: includeFreeText,
    state: safeState,
  };

  return JSON.stringify(payload, null, 2);
}

export type ParseBackupResult =
  | { ok: true; state: JejakState; includesFreeText: boolean }
  | { ok: false; error: string };

export function parseBackupJson(raw: string): ParseBackupResult {
  if (!raw || raw.length > MAX_BACKUP_BYTES) {
    return { ok: false, error: "Ukuran berkas terlalu besar atau kosong." };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { ok: false, error: "Format berkas bukan JSON yang valid." };
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return { ok: false, error: "Struktur berkas cadangan tidak dikenali." };
  }

  const record = parsed as Record<string, unknown>;
  const candidateState =
    record.app === "jejak-ikhtiar" && "state" in record ? record.state : record;

  return {
    ok: true,
    state: validateAndNormalizeState(candidateState),
    includesFreeText: Boolean(record.includesFreeText),
  };
}