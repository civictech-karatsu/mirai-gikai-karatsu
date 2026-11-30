import type { Candidate, ElectionPhase } from "../types";

export type CandidateOrdering = {
  candidates: Candidate[];
  /** 並び順の根拠。見出しに出す */
  orderLabel: "表明順" | "届出順";
  /** 告示後なのに届出順がまだ入っていない */
  isFilingOrderPending: boolean;
};

const byAnnounced = (a: Candidate, b: Candidate) =>
  a.announcedAt.localeCompare(b.announcedAt);

/**
 * 表示順に並べた候補者と、その並びの根拠を返す。
 *
 * 告示後は届出順で並べるが、全員の届出順（filingOrder）が入るまでは表明順のまま
 * 「表明順」と表示する。ラベルだけ「届出順」に変わって並びが伴わないと、
 * 事実と異なる順序を示すことになり中立性を損なうため。
 */
export function orderCandidates(
  candidates: Candidate[],
  phase: ElectionPhase
): CandidateOrdering {
  const hasFilingOrder = candidates.every((c) => c.filingOrder !== undefined);

  if (phase !== "before-kokuji" && hasFilingOrder) {
    return {
      candidates: [...candidates].sort(
        (a, b) => (a.filingOrder ?? 0) - (b.filingOrder ?? 0)
      ),
      orderLabel: "届出順",
      isFilingOrderPending: false,
    };
  }
  return {
    candidates: [...candidates].sort(byAnnounced),
    orderLabel: "表明順",
    isFilingOrderPending: phase !== "before-kokuji",
  };
}
