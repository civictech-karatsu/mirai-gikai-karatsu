import "server-only";
import type { AreaResult, Candidate, ElectionResult } from "../../shared/types";
import {
  formatCount,
  formatPointChange,
  sortByVotesDesc,
  turnoutChange,
} from "../../shared/utils/election-result";
import { formatFullDateJa } from "../../shared/utils/jst-date";
import { SectionHeading } from "./section-heading";

type Props = {
  result: ElectionResult;
  candidates: Candidate[];
  previousTurnout: { year: number; rate: number };
};

/**
 * 開票結果。投票後だけ表示する。
 * 数字だけを載せ、勝因・敗因などの解釈は書かない。
 * 棒グラフは全員同じ色にし、当選者はラベルで示す（色で勝ち負けを強調しない）
 */
export function ResultSection({ result, candidates, previousTurnout }: Props) {
  const nameOf = (id: string) =>
    candidates.find((c) => c.id === id)?.name ?? id;
  const change = turnoutChange(result.prefecture.turnout, previousTurnout.rate);

  return (
    <section className="flex flex-col gap-5">
      <SectionHeading
        eyebrow="RESULT"
        title="開票結果"
        description={`${nameOf(result.electedId)}氏が当選しました。${formatFullDateJa(result.confirmedAt.slice(0, 10))}の開票で確定した数字です。`}
      />

      <AreaResultCard
        area={result.prefecture}
        electedId={result.electedId}
        nameOf={nameOf}
        turnoutNote={`前回（${previousTurnout.year}年）${previousTurnout.rate}%から${formatPointChange(change)}ポイント`}
      />

      {result.municipalities.map((area) => (
        <AreaResultCard
          key={area.area}
          area={area}
          electedId={result.electedId}
          nameOf={nameOf}
        />
      ))}

      <p className="text-sm leading-[1.8] text-mirai-text-secondary">
        {result.municipalityNote}
      </p>

      <div className="text-xs text-mirai-text-muted">
        <p>出典</p>
        <ul className="mt-1 list-disc break-all pl-5">
          {result.sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="text-primary-accent underline"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type AreaResultCardProps = {
  area: AreaResult;
  electedId: string;
  nameOf: (id: string) => string;
  turnoutNote?: string;
};

function AreaResultCard({
  area,
  electedId,
  nameOf,
  turnoutNote,
}: AreaResultCardProps) {
  return (
    <article className="rounded-xl border border-mirai-border bg-card p-5">
      <h3 className="text-lg font-bold text-mirai-text">{area.area}</h3>

      <ul className="mt-4 flex flex-col gap-4">
        {sortByVotesDesc(area.candidates).map((c) => (
          <li key={c.candidateId}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <span className="flex items-center gap-2 font-bold text-mirai-text">
                {nameOf(c.candidateId)}
                {c.candidateId === electedId && (
                  <span className="rounded border border-mirai-text px-1.5 text-[11px]">
                    当選
                  </span>
                )}
              </span>
              <span className="text-sm text-mirai-text-secondary">
                <span className="font-lexend text-base font-bold text-mirai-text">
                  {formatCount(c.votes)}
                </span>
                票（{c.rate}%）
              </span>
            </div>
            <div
              className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-mirai-surface-grouped"
              aria-hidden="true"
            >
              <div
                className="h-full rounded-full bg-primary-accent"
                style={{ width: `${c.rate}%` }}
              />
            </div>
          </li>
        ))}
      </ul>

      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-mirai-border pt-4 text-sm sm:grid-cols-4">
        <div>
          <dt className="text-xs text-mirai-text-muted">投票率</dt>
          <dd className="font-bold">{area.turnout}%</dd>
          {turnoutNote && (
            <dd className="text-[11px] text-mirai-text-muted">{turnoutNote}</dd>
          )}
        </div>
        <div>
          <dt className="text-xs text-mirai-text-muted">当日の有権者数</dt>
          <dd className="font-bold">{formatCount(area.electorate)}人</dd>
        </div>
        <div>
          <dt className="text-xs text-mirai-text-muted">投票者数</dt>
          <dd className="font-bold">{formatCount(area.voters)}人</dd>
        </div>
        <div>
          <dt className="text-xs text-mirai-text-muted">無効票</dt>
          <dd className="font-bold">{formatCount(area.invalidVotes)}票</dd>
        </div>
      </dl>
    </article>
  );
}
