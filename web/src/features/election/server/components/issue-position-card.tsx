import "server-only";
import { ArrowUpRight } from "lucide-react";
import type { Candidate, IssueId } from "../../shared/types";
import { PositionBody } from "./position-body";
import { StancePill } from "./stance-pill";

type Props = {
  candidate: Candidate;
  issueId: IssueId;
};

/** 1つの分野についての1人分の記述。全員を同じ項目・同じ見た目で並べる（中立性のため） */
export function IssuePositionCard({ candidate, issueId }: Props) {
  const position = candidate.positions[issueId];

  return (
    <article className="flex flex-col gap-4 rounded-xl border border-mirai-border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-mirai-text">
            {candidate.name}
          </h2>
          <p className="text-xs text-mirai-text-muted">
            {candidate.incumbency}・{candidate.party}
          </p>
        </div>
        <StancePill stance={position.stance} />
      </div>
      <PositionBody position={position} />
      <a
        href={candidate.websiteUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-auto inline-flex items-center gap-1 self-end text-xs font-bold text-primary-accent"
      >
        {candidate.name}氏の公式サイト
        <ArrowUpRight className="size-3" />
      </a>
    </article>
  );
}
