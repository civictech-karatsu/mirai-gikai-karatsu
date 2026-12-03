import "server-only";
import type { ElectionSchedule, TimelineEvent } from "../../shared/types";
import { daysBetween } from "../../shared/utils/jst-date";
import { CampaignCalendarView } from "./campaign-calendar-view";
import { ElectionTimeline } from "./election-timeline";
import { SectionHeading } from "./section-heading";

type Props = {
  schedule: ElectionSchedule;
  timeline: TimelineEvent[];
  previousTurnout: { year: number; rate: number };
  today: string;
};

export function ScheduleSection({
  schedule,
  timeline,
  previousTurnout,
  today,
}: Props) {
  const campaignDays = daysBetween(schedule.kokujiDate, schedule.voteDate) + 1;

  return (
    <section className="flex flex-col gap-5">
      <SectionHeading
        eyebrow="03 — SCHEDULE"
        title="選挙のスケジュール"
        description={`告示から投票日までは${campaignDays}日間。期日前投票は告示の翌日から投票日の前日まで、毎日できます。`}
      />
      <CampaignCalendarView schedule={schedule} today={today} />

      <h3 className="mt-4 text-lg font-bold">これまでの経緯とこれから</h3>
      <ElectionTimeline events={timeline} today={today} />

      <p className="text-xs leading-[1.8] text-mirai-text-subtle">
        前回（{previousTurnout.year}年）の投票率は
        <span className="font-bold">{previousTurnout.rate}%</span>
        でした。投票所や期日前投票所の場所・時間は、お住まいの市町の選挙管理委員会のお知らせで確認してください。
      </p>
    </section>
  );
}
