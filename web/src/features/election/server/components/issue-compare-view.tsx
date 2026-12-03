import "server-only";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { CANDIDATES, CHECKED_AT } from "../../shared/data/saga-governor-2026";
import { ISSUES } from "../../shared/data/saga-governor-2026-issues";
import type { ElectionPhase, Issue } from "../../shared/types";
import { orderCandidates } from "../../shared/utils/candidate-order";
import { getCandidateNoun } from "../../shared/utils/election-phase";
import { formatFullDateJa } from "../../shared/utils/jst-date";
import { IssuePositionCard } from "./issue-position-card";
import { Eyebrow } from "./section-heading";

type Props = {
  issue: Issue;
  phase: ElectionPhase;
};

/**
 * 1つの分野について、全員の記述を同じ形で並べるページ。
 * 並び順は候補者一覧と同じ（告示前は表明順、告示後は届出順）。
 */
export function IssueCompareView({ issue, phase }: Props) {
  const noun = getCandidateNoun(phase);
  const ordering = orderCandidates(CANDIDATES, phase);

  return (
    <div className="flex flex-col gap-8">
      <Breadcrumb
        items={[
          {
            label: "佐賀県知事選挙",
            href: routes.electionSagaGovernor2026(),
          },
          { label: issue.label },
        ]}
      />

      <section>
        <Eyebrow>ISSUE {issue.no}</Eyebrow>
        <h1 className="mt-2 text-2xl font-bold text-mirai-text">
          {issue.label}
        </h1>
        <p className="mt-3 rounded-xl bg-mirai-surface px-4 py-3.5 text-sm leading-[1.9] text-mirai-text-secondary">
          {issue.background}
        </p>
        <IssueNav currentId={issue.id} />
      </section>

      <section className="flex flex-col gap-3">
        <p className="text-xs text-mirai-text-muted">
          {noun}を{ordering.orderLabel}に並べています。
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {ordering.candidates.map((candidate) => (
            <IssuePositionCard
              key={candidate.id}
              candidate={candidate}
              issueId={issue.id}
            />
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-mirai-border bg-mirai-surface p-5 text-sm leading-[1.8] text-mirai-text-secondary">
        <h2 className="text-base font-bold text-mirai-text">
          この比較について
        </h2>
        <ul className="mt-2 list-disc pl-5">
          <li>
            非公式サイトによる整理です。各{noun}
            の公式サイトと報道をもとに、
            {formatFullDateJa(CHECKED_AT)}時点で人が確認しました。
          </li>
          <li>
            「表明済み」「未表明」は言及が確認できたかどうかを示すもので、優劣や賛否を示すものではありません。
          </li>
          <li>
            本人の言葉はかぎかっこで原文どおりに載せ、報道による要約とは分けています。
          </li>
          <li>
            特定の{noun}
            を評価・推薦したり、投票を呼びかけたりするものではありません。
          </li>
        </ul>
      </section>
    </div>
  );
}

function IssueNav({ currentId }: { currentId: Issue["id"] }) {
  return (
    <nav aria-label="分野" className="mt-4 flex flex-wrap gap-1.5">
      {ISSUES.map((other) => {
        const isActive = other.id === currentId;
        return (
          <Link
            key={other.id}
            href={routes.electionSagaGovernor2026Issue(other.id)}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-bold transition-colors",
              isActive
                ? "border-primary-accent bg-primary-accent text-white"
                : "border-mirai-border bg-card text-mirai-text-subtle hover:border-primary-accent"
            )}
          >
            {other.label}
          </Link>
        );
      })}
    </nav>
  );
}
