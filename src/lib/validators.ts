export function isSafeHttpsUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" && parsed.hostname.length > 0;
  } catch {
    return false;
  }
}

export function safeExternalHref(value: string | null | undefined): string | null {
  if (!value) return null;
  return isSafeHttpsUrl(value) ? value.trim() : null;
}

export function clampText(value: string, maxLength: number): string {
  return value.slice(0, maxLength);
}