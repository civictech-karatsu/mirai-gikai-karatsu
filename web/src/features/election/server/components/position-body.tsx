import "server-only";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { CandidatePosition } from "../../shared/types";
import { sortLogsByDateDesc } from "../../shared/utils/issue";
import { formatFullDateJa } from "../../shared/utils/jst-date";

type Props = {
  position: CandidatePosition;
};

/** 分野ごとの要約と、その根拠になった発言・記述の記録 */
export function PositionBody({ position }: Props) {
  if (position.summary === "") {
    return (
      <p className="text-sm leading-[1.9] text-mirai-text-muted">
        この分野への言及は、公式サイトと報道では確認できていません。
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm leading-[1.9] text-mirai-text">
        {position.summary}
      </p>
      {position.log.length > 0 && (
        <details className="group rounded-lg bg-mirai-surface px-3.5 py-2.5">
          <summary className="flex cursor-pointer list-none items-center gap-1 text-xs font-bold text-mirai-text-secondary">
            根拠になった発言・記述（{position.log.length}件）
            <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" />
          </summary>
          <ol className="mt-2.5 flex flex-col gap-3">
            {sortLogsByDateDesc(position.log).map((entry) => (
              <li
                key={`${entry.date}-${entry.text}`}
                className="border-l-2 border-mirai-border pl-3"
              >
                <p className="text-[11px] text-mirai-text-muted">
                  {formatFullDateJa(entry.date)}・{entry.place}
                </p>
                <p className="mt-0.5 text-[13px] leading-[1.8] text-mirai-text">
                  {entry.text}
                </p>
                <a
                  href={entry.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-0.5 inline-flex items-center gap-0.5 text-[11px] font-bold text-primary-accent"
                >
                  {entry.source}
                  <ArrowUpRight className="size-3" />
                </a>
              </li>
            ))}
          </ol>
        </details>
      )}
    </div>
  );
}
