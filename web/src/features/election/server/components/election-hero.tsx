import "server-only";
import { cn } from "@/lib/utils";
import type { ElectionSchedule } from "../../shared/types";
import { formatMonthDayJa } from "../../shared/utils/jst-date";
import type { ElectionPageData } from "../loaders/get-election-page-data";
import { Eyebrow } from "./section-heading";

type Props = ElectionPageData & {
  schedule: ElectionSchedule;
  candidateNoun: string;
};

function getKeyDates(schedule: ElectionSchedule) {
  return [
    { label: "告示", value: formatMonthDayJa(schedule.kokujiDate) },
    {
      label: "期日前投票",
      value: `${formatMonthDayJa(schedule.earlyVotingStartDate)}〜${formatMonthDayJa(schedule.earlyVotingEndDate)}`,
    },
    {
      label: "投票日",
      value: formatMonthDayJa(schedule.voteDate),
      emphasized: true,
    },
  ];
}

function Countdown({
  phase,
  daysToVote,
  daysToKokuji,
}: Pick<Props, "phase" | "daysToVote" | "daysToKokuji">) {
  if (phase === "after-vote") {
    return (
      <p className="text-sm font-bold">
        投票は終了しました。このページは記録として残しています。開票結果はこのすぐ下にまとめています。
      </p>
    );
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

export function ElectionHero({ schedule, candidateNoun, ...data }: Props) {
  return (
    <section className="rounded-2xl bg-mirai-gradient p-6 sm:p-8">
      <Eyebrow>2026 / SAGA GUBERNATORIAL ELECTION</Eyebrow>
      <h1 className="mt-2 text-3xl font-bold leading-tight text-mirai-text sm:text-4xl">
        佐賀県知事選挙
        <span className="mt-1 block text-lg sm:text-xl">
          {candidateNoun}と日程
        </span>
      </h1>
      <p className="mt-4 text-sm leading-[1.9] text-mirai-text-secondary">
        現知事の任期満了（2027年1月10日）にともなう佐賀県知事選挙です。
        {candidateNoun}
        の公式サイト・SNSと、いつ何があるかをひとつのページにまとめました。
      </p>

      <dl className="mt-6 grid gap-3 sm:grid-cols-3">
        {getKeyDates(schedule).map((item) => (
          <div
            key={item.label}
            className={cn(
              "rounded-xl p-3.5",
              item.emphasized
                ? "border-2 border-election-vote bg-card"
                : "bg-card/80"
            )}
          >
            <dt
              className={cn(
                "text-xs font-bold",
                item.emphasized
                  ? "text-election-vote-deep"
                  : "text-primary-accent"
              )}
            >
              {item.label}
            </dt>
            <dd className="font-bold">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5">
        <Countdown {...data} />
      </div>
    </section>
  );
}
