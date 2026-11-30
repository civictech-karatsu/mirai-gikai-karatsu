import "server-only";
import { ELECTION_SCHEDULE } from "../../shared/data/saga-governor-2026";
import type { ElectionPhase } from "../../shared/types";
import { getElectionPhase } from "../../shared/utils/election-phase";
import { daysBetween, toJstDateString } from "../../shared/utils/jst-date";

export type ElectionPageData = {
  phase: ElectionPhase;
  /** 日本時間の今日（"YYYY-MM-DD"） */
  today: string;
  /** 投票日までの暦日の日数。当日は 0、過ぎたら負 */
  daysToVote: number;
  daysToKokuji: number;
};

export function getElectionPageData(now: Date = new Date()): ElectionPageData {
  const today = toJstDateString(now);
  return {
    phase: getElectionPhase(now, ELECTION_SCHEDULE),
    today,
    daysToVote: daysBetween(today, ELECTION_SCHEDULE.voteDate),
    daysToKokuji: daysBetween(today, ELECTION_SCHEDULE.kokujiDate),
  };
}
