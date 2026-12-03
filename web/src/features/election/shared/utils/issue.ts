import type { Issue, Stance, StatementLog } from "../types";

/** URL の issueId に対応する分野を返す。存在しなければ undefined */
export function findIssue(issues: Issue[], issueId: string): Issue | undefined {
  return issues.find((issue) => issue.id === issueId);
}

/**
 * 発言の記録を新しい順に並べる。同じ日付のものは元の並びを保つ。
 * 日付は "YYYY-MM-DD" 形式なので文字列比較で並べられる。
 */
export function sortLogsByDateDesc(log: StatementLog[]): StatementLog[] {
  return [...log].sort((a, b) => b.date.localeCompare(a.date));
}

/**
 * 立場ラベルの配色クラス。
 * 言及の有無を示すだけで優劣を示すものではないため、どちらも同じ強さの色にし、
 * 違いは枠線の種類（実線／破線）で表す。片方だけを強調色にすると、
 * 表明済みの多い人が目立って見えるため。
 */
const STANCE_CLASS: Record<Stance, string> = {
  表明済み: "border-solid border-mirai-border-muted text-mirai-text-note",
  未表明: "border-dashed border-mirai-border-muted text-mirai-text-note",
};

export function getStanceClass(stance: Stance): string {
  return STANCE_CLASS[stance];
}
