import "server-only";
import { ArrowUpRight, Globe } from "lucide-react";
import type { Candidate } from "../../shared/types";
import { formatFullDateJa } from "../../shared/utils/jst-date";

type Props = {
  candidate: Candidate;
};

/**
 * 候補者カード。全員を同じ項目・同じ見た目で並べる（中立性のため）。
 * 写真は肖像の利用許諾が取れていないため載せない。
 */
export function CandidateCard({ candidate }: Props) {
  return (
    <article className="flex flex-col gap-4 rounded-xl border border-mirai-border bg-card p-5">
      <div>
        <p className="text-xs tracking-[0.1em] text-mirai-text-muted">
          {candidate.kana}
        </p>
        <h3 className="mt-0.5 text-2xl font-bold tracking-[0.08em] text-mirai-text">
          {candidate.name}
        </h3>
        <p className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
          <span className="rounded border border-mirai-border bg-mirai-surface px-2 py-0.5 font-bold">
            {candidate.incumbency}
          </span>
          <span className="rounded border border-mirai-border bg-mirai-surface px-2 py-0.5 font-bold">
            {candidate.party}
          </span>
          <span className="text-mirai-text-secondary">{candidate.age}歳</span>
        </p>
        <p className="mt-1.5 text-sm text-mirai-text-secondary">
          {candidate.title}
        </p>
      </div>

      <a
        href={candidate.websiteUrl}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-2 rounded-full bg-primary-accent px-4 py-3 text-sm font-bold text-white transition-opacity hover:opacity-85"
      >
        <Globe className="size-4" />
        公式サイトを見る
        <ArrowUpRight className="size-4" />
      </a>

      <ul
        className="flex flex-wrap gap-2"
        aria-label={`${candidate.name}のSNS`}
      >
        {candidate.sns.map((channel) => (
          <li key={channel.kind}>
            <a
              href={channel.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-primary-accent px-3 py-1 text-xs font-bold text-primary-accent transition-colors hover:bg-mirai-gradient-end"
            >
              {channel.kind}
              <ArrowUpRight className="size-3" />
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-auto text-[11px] text-mirai-text-muted">
        表明：{formatFullDateJa(candidate.announcedAt)}・
        {candidate.announcedSource}
      </p>
    </article>
  );
}
