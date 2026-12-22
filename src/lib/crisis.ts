import type { CrisisLevel } from "@/types/jejak";

const SEVERE_PATTERNS: RegExp[] = [
  /bunuh\s*diri/i,
  /akhiri\s*hidup/i,
  /peng[eo]?n\s*mati/i,
  /ingin\s*mati/i,
  /mau\s*mati/i,
  /lebih\s*baik\s*mati/i,
  /nyakitin?\s*diri/i,
  /menyakiti\s*diri/i,
  /gantung\s*diri/i,
  /self[\s-]?harm/i,
  /tidak\s*ingin\s*hidup/i,
  /(nggak|gak|ga)\s*(peng[eo]?n|mau)\s*hidup/i,
];

const SOFT_DISTRESS_PATTERNS: RegExp[] = [
  /(peng[eo]?n|ingin)\s*(hilang|ngilang)/i,
  /capek\s*(banget\s*)?hidup/i,
  /(nggak|gak|ga)\s*kuat\s*lagi/i,
  /putus\s*asa\s*banget/i,
  /hampa\s*banget/i,
];

function normalizeInput(text: string): string {
  return text.toLowerCase().replace(/\s+/g, " ").trim();
}

export function detectCrisisLevel(rawText: string): CrisisLevel {
  const normalized = normalizeInput(rawText);
  if (!normalized) return "none";

  if (SEVERE_PATTERNS.some((pattern) => pattern.test(normalized))) {
    return "severe";
  }

  if (SOFT_DISTRESS_PATTERNS.some((pattern) => pattern.test(normalized))) {
    return "soft";
  }

  return "none";
}