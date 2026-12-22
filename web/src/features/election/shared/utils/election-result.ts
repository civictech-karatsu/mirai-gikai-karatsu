import type { CandidateVotes } from "../types";

/** 得票の多い順に並べる（開票結果の一般的な並び）。元の配列は書き換えない */
export function sortByVotesDesc(
  candidates: CandidateVotes[]
): CandidateVotes[] {
  return [...candidates].sort((a, b) => b.votes - a.votes);
}

/**
 * 前回からの投票率の増減（ポイント）。小数第2位までに丸める。
 * 浮動小数点の誤差で 17.349999… のような値にならないようにするため
 */
export function turnoutChange(current: number, previous: number): number {
  return Math.round((current - previous) * 100) / 100;
}

/** "+17.35" "-1.2" のように符号付きで表す */
export function formatPointChange(change: number): string {
  return `${change > 0 ? "+" : ""}${change}`;
}

/** 人数・票数を "180,675" の形にする */
export function formatCount(n: number): string {
  return n.toLocaleString("ja-JP");
}
