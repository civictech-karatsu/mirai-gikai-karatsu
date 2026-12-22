import type { ElectionPhase } from "../types";
import { toJstDateString } from "./jst-date";

export type TopBannerVariant = "countdown" | "archive" | "hidden";

/**
 * TOPページの特設ページ導線をどう出すか。
 * 投票前はカウントダウン、投票後はアーカイブとして小さく出し、
 * archiveEndDate（日本時間）の 0 時以降は出さない（フッターのリンクだけ残す）。
 */
export function getTopBannerVariant(
  now: Date,
  phase: ElectionPhase,
  archiveEndDate: string
): TopBannerVariant {
  if (phase !== "after-vote") {
    return "countdown";
  }
  // "YYYY-MM-DD" どうしは文字列の大小で日付の前後を比べられる
  if (toJstDateString(now) >= archiveEndDate) {
    return "hidden";
  }
  return "archive";
}
