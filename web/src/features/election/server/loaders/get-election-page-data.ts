import "server-only";
import { ELECTION_SCHEDULE } from "../../shared/data/saga-governor-2026";
import { ISSUES } from "../../shared/data/saga-governor-2026-issues";
import type { ElectionPhase, Issue } from "../../shared/types";
import { getElectionPhase } from "../../shared/utils/election-phase";
import { findIssue } from "../../shared/utils/issue";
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

export type IssuePageData = {
  issue: Issue;
  phase: ElectionPhase;
};

/** 分野別の比較ページのデータ。存在しない issueId なら null */
export function getIssuePageData(
  issueId: string,
  now: Date = new Date()
): IssuePageData | null {
  const issue = findIssue(ISSUES, issueId);
  if (!issue) {
    return null;
  }
  return { issue, phase: getElectionPhase(now, ELECTION_SCHEDULE) };
}
