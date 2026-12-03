import "server-only";
import {
  CANDIDATES,
  CHECKED_AT,
  ELECTION_SCHEDULE,
  PREVIOUS_TURNOUT,
  SOURCES,
  TIMELINE,
  WITHDRAWN,
} from "../../shared/data/saga-governor-2026";
import { ISSUES } from "../../shared/data/saga-governor-2026-issues";
import { getCandidateNoun } from "../../shared/utils/election-phase";
import type { ElectionPageData } from "../loaders/get-election-page-data";
import { CandidatesSection } from "./candidates-section";
import { ElectionAboutSection } from "./election-about-section";
import { ElectionHero } from "./election-hero";
import { IssuesSection } from "./issues-section";
import { ScheduleSection } from "./schedule-section";

/**
 * 佐賀県知事選挙の特設ページ。
 * 候補者の公式サイト・SNSへの導線、争点ごとの比較、日程の可視化を扱う。
 */
export function ElectionTopView(data: ElectionPageData) {
  const candidateNoun = getCandidateNoun(data.phase);

  return (
    <div className="flex flex-col gap-12">
      <ElectionHero
        {...data}
        schedule={ELECTION_SCHEDULE}
        candidateNoun={candidateNoun}
      />
      <CandidatesSection
        phase={data.phase}
        candidates={CANDIDATES}
        withdrawn={WITHDRAWN}
      />
      <IssuesSection
        phase={data.phase}
        candidates={CANDIDATES}
        issues={ISSUES}
      />
      <ScheduleSection
        schedule={ELECTION_SCHEDULE}
        timeline={TIMELINE}
        previousTurnout={PREVIOUS_TURNOUT}
        today={data.today}
      />
      <ElectionAboutSection
        candidateNoun={candidateNoun}
        checkedAt={CHECKED_AT}
        sources={SOURCES}
      />
    </div>
  );
}
