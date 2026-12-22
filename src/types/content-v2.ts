export type SprintFieldId = "frontend" | "uiux" | "data" | "copywriting";

export interface RichSprintDay {
  fieldId: SprintFieldId;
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

export interface RichBriefPack {
  id: string;
  fieldId: SprintFieldId;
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

export type BoundaryTone = "halus" | "tegas" | "formal";

export interface RichBoundaryScenario {
  id: string;
  label: string;
  situation: string;
  whenToUse: string;
  tones: Record<BoundaryTone, string>;
}