export type FieldId = "frontend" | "uiux" | "data" | "copywriting";
export type VerseKey = "anjam" | "insyirah56" | "insyirah78";
export type CrisisLevel = "none" | "soft" | "severe";
export type StoryLabel = "contoh" | "arsip_publik" | "anonim_berizin";
export type AgeBucket = "Semua" | "18–21" | "22–25" | "26–30";
export type IssueBucket =
  | "Semua"
  | "Ditolak kerja"
  | "Salah jurusan"
  | "Usaha gagal";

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

export interface BriefBank {
  businesses: string[];
  problems: string[];
}

export interface SprintDay {
  day: number;
  short: string;
  title: string;
  task: string;
  hint: string;
  tenMin: string;
}

export interface VerseEntry {
  key: VerseKey;
  surah: number;
  ayatNumbers: number[];
  ref: string;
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
  text: string;
}

export interface JejakState {
  schemaVersion: number;
  fieldId: FieldId;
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