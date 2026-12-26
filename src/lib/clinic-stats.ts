export interface ClinicStat {
  label: string;
  value: string;
  suffix?: string;
}

const CONFIRMED_EXPERIENCE_STAT: ClinicStat = {
  value: "8",
  suffix: "+",
  label: "Years of Healthcare Experience",
};

function parseStatNumber(value: string | number | undefined): number {
  if (typeof value === "number") return value;
  const digits = String(value ?? "").replace(/[^\d-]/g, "");
  if (!digits) return Number.NaN;
  return parseInt(digits, 10);
}

/**
 * Normalizes public clinic statistics from CMS/DB `intro.content_json.stats`:
 * - Ignores null, undefined, primitive, or malformed entries without valid string labels.
 * - Always emits a single confirmed experience statistic:
 *   `8+ Years of Healthcare Experience` (never overridden by 0, 20, or 20+).
 * - Hides other zero-valued, negative, missing, or invalid stats (e.g. Happy
 *   patients treated, Specialists on team) while preserving valid positive counts.
 */
export function getPublicClinicStats(rawStats?: unknown): ClinicStat[] {
  const source = Array.isArray(rawStats) ? rawStats : [];
  const otherStats: ClinicStat[] = [];

  for (const item of source) {
    if (!item || typeof item !== "object") continue;

    const record = item as Partial<ClinicStat>;
    if (typeof record.label !== "string") continue;

    const label = record.label.trim();
    if (!label) continue;

    if (/experience/i.test(label)) {
      continue;
    }

    const numericValue = parseStatNumber(record.value);
    if (!Number.isNaN(numericValue) && numericValue > 0) {
      otherStats.push({
        label,
        value: String(record.value),
        ...(typeof record.suffix === "string" && record.suffix ? { suffix: record.suffix } : {}),
      });
    }
  }

  return [CONFIRMED_EXPERIENCE_STAT, ...otherStats];
}
