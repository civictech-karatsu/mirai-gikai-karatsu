import "server-only";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { routes } from "@/lib/routes";
import type { Candidate, ElectionPhase, Issue } from "../../shared/types";
import { orderCandidates } from "../../shared/utils/candidate-order";
import { getCandidateNoun } from "../../shared/utils/election-phase";
import { SectionHeading } from "./section-heading";
import { StancePill } from "./stance-pill";

type Props = {
  phase: ElectionPhase;
  candidates: Candidate[];
  issues: Issue[];
};

/** 特設トップの「争点で比べる」。分野を選ぶと、その分野の記述を横並びで読める */
export function IssuesSection({ phase, candidates, issues }: Props) {
  const ordering = orderCandidates(candidates, phase);

  return (
    <section className="flex flex-col gap-5">
      <SectionHeading
        eyebrow="02 — ISSUES"
        title="争点で比べる"
        description={`分野を選ぶと、各${getCandidateNoun(phase)}の公式サイトと報道での発言を並べて読めます。「表明済み」「未表明」は言及が確認できたかどうかを示すもので、優劣を示すものではありません。`}
      />
      <ul className="grid gap-3 sm:grid-cols-2">
        {issues.map((issue) => (
          <li key={issue.id}>
            <Link
              href={routes.electionSagaGovernor2026Issue(issue.id)}
              className="flex h-full flex-col gap-3 rounded-xl border border-mirai-border bg-card p-4 transition-colors hover:border-primary-accent"
            >
              <span className="flex items-center gap-2">
                <span className="font-lexend text-xs font-bold text-primary-accent">
                  {issue.no}
                </span>
                <span className="flex-1 font-bold text-mirai-text">
                  {issue.label}
                </span>
                <ChevronRight className="size-4 text-primary-accent" />
              </span>
              <span className="flex flex-col gap-1.5">
                {ordering.candidates.map((candidate) => (
                  <span
                    key={candidate.id}
                    className="flex items-center justify-between gap-2 text-xs text-mirai-text-secondary"
                  >
                    {candidate.name}
                    <StancePill stance={candidate.positions[issue.id].stance} />
                  </span>
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
