import "server-only";
import type { ReactNode } from "react";
import {
  CANDIDATES,
  CHECKED_AT,
  ELECTION_SCHEDULE,
  PREVIOUS_TURNOUT,
  SOURCES,
  TIMELINE,
  WITHDRAWN,
} from "../../shared/data/saga-governor-2026";
import {
  getCandidateNoun,
  getOrderLabel,
} from "../../shared/utils/election-phase";
import {
  daysBetween,
  formatFullDateJa,
  formatMonthDayJa,
} from "../../shared/utils/jst-date";
import type { ElectionPageData } from "../loaders/get-election-page-data";
import { CampaignCalendarView } from "./campaign-calendar-view";
import { CandidateCard } from "./candidate-card";
import { ElectionTimeline } from "./election-timeline";

type Props = ElectionPageData;

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: ReactNode;
}) {
  return (
    <div>
      <p className="font-lexend text-[10px] font-bold tracking-[0.22em] text-primary-accent">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-[22px] font-bold text-mirai-text">{title}</h2>
      {description && (
        <p className="mt-2 text-sm leading-[1.9] text-mirai-text-subtle">
          {description}
        </p>
      )}
    </div>
  );
}

function CountdownText({
  phase,
  daysToVote,
  daysToKokuji,
}: Pick<Props, "phase" | "daysToVote" | "daysToKokuji">) {
  if (phase === "after-vote") {
    return <p className="text-sm font-bold">投票は終了しました。</p>;
  }
  if (daysToVote === 0) {
    return <p className="text-lg font-bold">今日が投票日です。</p>;
  }
  return (
    <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className="text-sm font-bold text-primary-accent">投票日まで</span>
      <span className="font-lexend text-4xl font-black text-mirai-text">
        {daysToVote}
      </span>
      <span className="text-sm font-bold">日</span>
      <span className="ml-1 rounded-full bg-card px-3 py-0.5 text-xs font-bold text-mirai-text-secondary">
        {phase === "before-kokuji"
          ? `告示まで あと${daysToKokuji}日`
          : "選挙期間中・期日前投票ができます"}
      </span>
    </p>
  );
}

/**
 * 佐賀県知事選挙の特設ページ。
 * 立候補予定者の公式サイト・SNSへの導線と、日程の可視化だけを扱う（MVP）。
 */
export function ElectionTopView({
  phase,
  today,
  daysToVote,
  daysToKokuji,
}: Props) {
  const noun = getCandidateNoun(phase);
  const schedule = ELECTION_SCHEDULE;
  const campaignDays = daysBetween(schedule.kokujiDate, schedule.voteDate) + 1;

  return (
    <div className="flex flex-col gap-12">
      {/* ヒーロー */}
      <section className="rounded-2xl bg-mirai-gradient p-6 sm:p-8">
        <p className="font-lexend text-[10px] font-bold tracking-[0.22em] text-primary-accent">
          2026 / SAGA GUBERNATORIAL ELECTION
        </p>
        <h1 className="mt-2 text-3xl font-bold leading-tight text-mirai-text sm:text-4xl">
          佐賀県知事選挙
          <span className="mt-1 block text-lg sm:text-xl">{noun}と日程</span>
        </h1>
        <p className="mt-4 text-sm leading-[1.9] text-mirai-text-secondary">
          現知事の任期満了（2027年1月10日）にともなう佐賀県知事選挙です。
          {noun}
          の公式サイト・SNSと、いつ何があるかをひとつのページにまとめました。
        </p>

        <dl className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-card/80 p-3.5">
            <dt className="text-xs font-bold text-primary-accent">告示</dt>
            <dd className="font-bold">
              {formatMonthDayJa(schedule.kokujiDate)}
            </dd>
          </div>
          <div className="rounded-xl bg-card/80 p-3.5">
            <dt className="text-xs font-bold text-primary-accent">
              期日前投票
            </dt>
            <dd className="font-bold">
              {formatMonthDayJa(schedule.earlyVotingStartDate)}〜
              {formatMonthDayJa(schedule.earlyVotingEndDate)}
            </dd>
          </div>
          <div className="rounded-xl border-2 border-election-vote bg-card p-3.5">
            <dt className="text-xs font-bold text-election-vote-deep">
              投票日
            </dt>
            <dd className="font-bold">{formatMonthDayJa(schedule.voteDate)}</dd>
          </div>
        </dl>

        <div className="mt-5">
          <CountdownText
            phase={phase}
            daysToVote={daysToVote}
            daysToKokuji={daysToKokuji}
          />
        </div>
      </section>

      {/* 01 候補者 */}
      <section className="flex flex-col gap-5">
        <SectionHeading
          eyebrow="01 — CANDIDATES"
          title={`${noun}（${getOrderLabel(phase)}）`}
          description={
            phase === "before-kokuji"
              ? "立候補を表明している人を表明順に並べています。正式な候補者は告示日の届出で確定し、その後は届出順に並べ替えます。"
              : "届出順に並べています。"
          }
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {CANDIDATES.map((candidate) => (
            <CandidateCard key={candidate.id} candidate={candidate} />
          ))}
        </div>
        {WITHDRAWN.map((person) => (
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

      {/* 02 日程 */}
      <section className="flex flex-col gap-5">
        <SectionHeading
          eyebrow="02 — SCHEDULE"
          title="選挙のスケジュール"
          description={`告示から投票日までは${campaignDays}日間。期日前投票は告示の翌日から投票日の前日まで、毎日できます。`}
        />
        <CampaignCalendarView schedule={schedule} today={today} />

        <h3 className="mt-4 text-lg font-bold">これまでの経緯とこれから</h3>
        <ElectionTimeline events={TIMELINE} today={today} />

        <p className="text-xs leading-[1.8] text-mirai-text-subtle">
          前回（{PREVIOUS_TURNOUT.year}年）の投票率は
          <span className="font-bold">{PREVIOUS_TURNOUT.rate}%</span>
          でした。投票所や期日前投票所の場所・時間は、お住まいの市町の選挙管理委員会のお知らせで確認してください。
        </p>
      </section>

      {/* 注意書き・出典 */}
      <section className="rounded-xl border border-mirai-border bg-mirai-surface p-5 text-sm leading-[1.8]">
        <h2 className="text-base font-bold">このページについて</h2>
        <ul className="mt-2 list-disc pl-5 text-mirai-text-secondary">
          <li>
            非公式サイトによる整理です。選挙管理委員会や各陣営とは関係ありません。
          </li>
          <li>
            特定の{noun}
            を評価・推薦したり、投票を呼びかけたりするものではありません。
          </li>
          <li>
            報道と各人の公式サイトをもとに整理し、
            {formatFullDateJa(CHECKED_AT)}時点で人が確認しました。
          </li>
        </ul>
        <h3 className="mt-4 font-bold">出典</h3>
        <ul className="mt-1 list-disc break-all pl-5">
          {SOURCES.map((source) => (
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
      </section>
    </div>
  );
}
