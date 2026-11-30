export const WEEKDAYS_JA = ["日", "月", "火", "水", "木", "金", "土"] as const;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** 日本時間での日付を "YYYY-MM-DD" で返す */
export function toJstDateString(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** "YYYY-MM-DD" を、タイムゾーンに左右されないよう UTC の 0 時として読む */
export function parseDateString(date: string): Date {
  return new Date(`${date}T00:00:00Z`);
}

/** "2026-12-03" → "12月3日（木）" */
export function formatMonthDayJa(date: string): string {
  const d = parseDateString(date);
  return `${d.getUTCMonth() + 1}月${d.getUTCDate()}日（${WEEKDAYS_JA[d.getUTCDay()]}）`;
}

/** "2026-12-03" → "2026年12月3日（木）" */
export function formatFullDateJa(date: string): string {
  return `${parseDateString(date).getUTCFullYear()}年${formatMonthDayJa(date)}`;
}

/** from から to までの暦日の差。to が過去なら負になる */
export function daysBetween(from: string, to: string): number {
  return Math.round(
    (parseDateString(to).getTime() - parseDateString(from).getTime()) /
      MS_PER_DAY
  );
}
