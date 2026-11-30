import "server-only";
import type {
  Candidate,
  ElectionPhase,
  WithdrawnPerson,
} from "../../shared/types";
import { orderCandidates } from "../../shared/utils/candidate-order";
import { getCandidateNoun } from "../../shared/utils/election-phase";
import { formatMonthDayJa } from "../../shared/utils/jst-date";
import { CandidateCard } from "./candidate-card";
import { SectionHeading } from "./section-heading";

type Props = {
  phase: ElectionPhase;
  candidates: Candidate[];
  withdrawn: WithdrawnPerson[];
};

function getOrderDescription(
  phase: ElectionPhase,
  isFilingOrderPending: boolean
): string {
  if (phase === "before-kokuji") {
    return "立候補を表明している人を表明順に並べています。正式な候補者は告示日の届出で確定し、その後は届出順に並べ替えます。";
  }
  return isFilingOrderPending
    ? "届出順を確認でき次第、届出順に並べ替えます。それまでは表明順で並べています。"
    : "届出順に並べています。";
}

export function CandidatesSection({ phase, candidates, withdrawn }: Props) {
  const ordering = orderCandidates(candidates, phase);

  return (
    <section className="flex flex-col gap-5">
      <SectionHeading
        eyebrow="01 — CANDIDATES"
        title={`${getCandidateNoun(phase)}（${ordering.orderLabel}）`}
        description={getOrderDescription(phase, ordering.isFilingOrderPending)}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {ordering.candidates.map((candidate) => (
          <CandidateCard key={candidate.id} candidate={candidate} />
        ))}
      </div>
      {withdrawn.map((person) => (
        <p key={person.name} className="text-sm text-mirai-text-secondary">
          ※ {person.name}氏（{person.title}）は
          {formatMonthDayJa(person.announcedAt)}に表明しましたが、
          {formatMonthDayJa(person.withdrewAt)}に{person.note}。
        </p>
      ))}
      <p className="text-xs text-mirai-text-muted">
        SNSは各人の公式サイトにリンクされているものだけを載せています。
      </p>
    </section>
  );
}
