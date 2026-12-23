export type FieldId = "frontend" | "uiux" | "data" | "copywriting" | "admin";
export type VerseContext = "home" | "studio" | "stuck" | "karyawan" | "kisah";
export type VerseKey =
  | "anjam"
  | "insyirah56"
  | "insyirah78"
  | "rad11"
  | "baqarah286"
  | "aliimran139"
  | "talaq23"
  | "qasas77";
export type CrisisLevel = "none" | "soft" | "severe";
export type StoryLabel = "contoh" | "arsip_publik" | "anonim_berizin";
export type AgeBucket = "Semua" | "18–21" | "22–25" | "26–30";
export type IssueBucket =
  | "Semua"
  | "Ditolak kerja"
  | "Salah jurusan"
  | "Usaha gagal";
export type BoundaryTone = "halus" | "tegas" | "formal";

export interface BriefIndex {
  business: number;
  problem: number;
}

export interface ImpactEntry {
  id: string;
  text: string;
  createdAt: string;
}

export interface FieldOption {
  id: FieldId;
  label: string;
  enabled: boolean;
  firstWin: string;
  deliverable: string;
}

export interface BriefPack {
  id: string;
  fieldId: FieldId;
  businessName: string;
  category: string;
  cityContext: string;
  summary: string;
  targetUser: string;
  coreProblem: string;
  scopeLimit: string[];
  sampleData: {
    headline: string;
    subheadline: string;
    items: string[];
    ctaLabel: string;
  };
  selfCheck: string[];
}

export interface SprintDay {
  fieldId: FieldId;
  day: number;
  short: string;
  title: string;
  durationMin: number;
  goal: string;
  steps: string[];
  output: string;
  commonMistake: string;
  hint: string;
  tenMin: string;
  doneCriteria: string[];
}

export interface VerseEntry {
  key: VerseKey;
  surah: number;
  ayatNumbers: number[];
  ref: string;
  tag?: string;
  contexts?: VerseContext[];
  themeNote?: string;
  arabic: string;
  translation: string;
  source: string;
  reviewedByUstadz: boolean;
}

export interface StoryItem {
  id: string;
  label: StoryLabel;
  age: Exclude<AgeBucket, "Semua">;
  ageLabel: string;
  issue: Exclude<IssueBucket, "Semua">;
  low: string;
  process: string;
  turn: string;
  sourceName: string;
  sourceUrl: string | null;
}

export interface BoundaryTemplate {
  id: string;
  label: string;
  situation: string;
  whenToUse: string;
  tones: Record<BoundaryTone, string>;
}

export interface FieldProgress {
  briefIndex: BriefIndex;
  currentDay: number;
  completedDays: number[];
  day6Checks: [boolean, boolean, boolean];
  projectUrl: string;
  reflection: string;
}

export interface JejakState {
  schemaVersion: number;
  fieldId: FieldId;
  fieldProgress: Partial<Record<FieldId, FieldProgress>>;
  briefIndex: BriefIndex;
  currentDay: number;
  completedDays: number[];
  day6Checks: [boolean, boolean, boolean];
  projectUrl: string;
  reflection: string;
  ageFilter: AgeBucket;
  issueFilter: IssueBucket;
  boundaryId: string;
  impacts: ImpactEntry[];
  timerEndAt: number | null;
}

