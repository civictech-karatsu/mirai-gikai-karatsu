import "server-only";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { routes } from "@/lib/routes";
import {
  ELECTION_SCHEDULE,
  TOP_ARCHIVE_BANNER_END_DATE,
} from "../../shared/data/saga-governor-2026";
import { getCandidateNoun } from "../../shared/utils/election-phase";
import { formatMonthDayJa } from "../../shared/utils/jst-date";
import { getTopBannerVariant } from "../../shared/utils/top-banner";
import { getElectionPageData } from "../loaders/get-election-page-data";

/**
 * TOPページに置く特設ページへの導線。
 * 投票が終わったらアーカイブとして小さく出し、期限を過ぎたら出さない
 */
export function ElectionBanner() {
  const now = new Date();
  const { phase, daysToVote } = getElectionPageData(now);
  const variant = getTopBannerVariant(now, phase, TOP_ARCHIVE_BANNER_END_DATE);
  if (variant === "hidden") {
    return null;
  }
  if (variant === "archive") {
    return <ElectionArchiveBanner />;
  }

  return (
    <Container className="pt-4">
      {/* 告示・投票日をまたいで古い表示が残らないよう prefetch しない */}
      <Link
        href={routes.electionSagaGovernor2026()}
        prefetch={false}
        className="block rounded-[14px] border border-primary-accent/30 bg-mirai-gradient p-5 transition-transform duration-200 hover:-translate-y-0.5"
      >
        <span className="inline-block rounded-[5px] bg-primary-accent px-2.5 py-1 text-[11px] font-bold tracking-[0.1em] text-white">
          特設ページ
        </span>
        <span className="mt-3 block text-xl font-bold leading-snug text-mirai-text">
          佐賀県知事選挙 2026
          <br />
          {getCandidateNoun(phase)}と日程
        </span>
        <span className="mt-2 block text-xs leading-[1.8] text-mirai-text-secondary">
          {formatMonthDayJa(ELECTION_SCHEDULE.kokujiDate)}告示・
          {formatMonthDayJa(ELECTION_SCHEDULE.voteDate)}
          投票。公式サイト・SNSへのリンクと日程をまとめています。評価や推薦は行いません。
        </span>
        <span className="mt-4 flex flex-wrap items-center gap-4">
          <span className="inline-flex h-10 items-center gap-1.5 rounded-full border border-mirai-text bg-card px-5 text-sm font-bold text-mirai-text">
            特設ページを見る
            <ArrowRight className="size-4" />
          </span>
          <span className="flex items-baseline gap-1.5">
            <span className="text-xs font-bold text-primary-accent">
              投票日まで
            </span>
            <span className="font-lexend text-2xl font-black text-mirai-text">
              {daysToVote}
            </span>
            <span className="text-xs font-bold text-mirai-text-secondary">
              日
            </span>
          </span>
        </span>
      </Link>
    </Container>
  );
}

function ElectionArchiveBanner() {
  return (
    <Container className="pt-4">
      {/* リンク先の特設ページは投票後に表示が切り替わらないので、prefetch してよい */}
      <Link
        href={routes.electionSagaGovernor2026()}
        className="flex items-center justify-between gap-4 rounded-[14px] border border-mirai-border-muted bg-card p-4 transition-colors hover:bg-mirai-surface-muted"
      >
        <span className="min-w-0">
          <span className="inline-block rounded-[5px] border border-mirai-border-muted px-2 py-0.5 text-[11px] font-bold tracking-[0.1em] text-mirai-text-secondary">
            アーカイブ
          </span>
          <span className="mt-1.5 block font-bold leading-snug text-mirai-text">
            佐賀県知事選挙 2026
          </span>
          <span className="mt-1 block text-xs leading-[1.8] text-mirai-text-secondary">
            開票結果と、候補者の公式サイト・争点ごとの発言・日程の記録
          </span>
        </span>
        <ArrowRight className="size-5 shrink-0 text-mirai-text-secondary" />
      </Link>
    </Container>
  );
}
