import "server-only";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layouts/container";
import { routes } from "@/lib/routes";
import { ELECTION_SCHEDULE } from "../../shared/data/saga-governor-2026";
import { getCandidateNoun } from "../../shared/utils/election-phase";
import { formatMonthDayJa } from "../../shared/utils/jst-date";
import { getElectionPageData } from "../loaders/get-election-page-data";

/** TOPページに置く特設ページへの導線。投票が終わったら出さない */
export function ElectionBanner() {
  const { phase, daysToVote } = getElectionPageData();
  if (phase === "after-vote") {
    return null;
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
