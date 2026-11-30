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
import { getCandidateNoun } from "../../shared/utils/election-phase";
import type { ElectionPageData } from "../loaders/get-election-page-data";
import { CandidatesSection } from "./candidates-section";
import { ElectionAboutSection } from "./election-about-section";
import { ElectionHero } from "./election-hero";
import { ScheduleSection } from "./schedule-section";

/**
 * 佐賀県知事選挙の特設ページ。
 * 立候補予定者の公式サイト・SNSへの導線と、日程の可視化だけを扱う（MVP）。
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
