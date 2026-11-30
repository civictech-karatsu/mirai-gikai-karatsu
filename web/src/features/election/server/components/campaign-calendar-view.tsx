import "server-only";
import { cn } from "@/lib/utils";
import type { CalendarDayKind, ElectionSchedule } from "../../shared/types";
import { buildCampaignCalendar } from "../../shared/utils/campaign-calendar";
import { WEEKDAYS_JA } from "../../shared/utils/jst-date";

type Props = {
  schedule: ElectionSchedule;
  today: string;
};

const DAY_STYLE: Record<CalendarDayKind, { label: string; className: string }> =
  {
    kokuji: { label: "告示", className: "bg-primary-accent text-white" },
    "early-voting": {
      label: "期日前",
      className: "bg-election-early-voting text-mirai-text",
    },
    vote: { label: "投票日", className: "bg-election-vote text-mirai-text" },
    none: { label: "", className: "bg-card text-mirai-text-muted" },
  };

const LEGEND: { kind: CalendarDayKind; text: string }[] = [
  { kind: "kokuji", text: "告示（立候補の届出・選挙運動スタート）" },
  { kind: "early-voting", text: "期日前投票ができる日" },
  { kind: "vote", text: "投票日（夜に開票）" },
];

/** 告示から投票日までを、日曜はじまりのカレンダーで色分けして見せる */
export function CampaignCalendarView({ schedule, today }: Props) {
  const days = buildCampaignCalendar(schedule, today);

  return (
    <div>
      <table className="w-full table-fixed border-collapse overflow-hidden rounded-xl bg-card text-sm">
        <caption className="sr-only">告示から投票日までの日程</caption>
        <thead>
          <tr>
            {WEEKDAYS_JA.map((weekday) => (
              <th
                key={weekday}
                scope="col"
                className="bg-mirai-text py-1.5 text-xs font-bold text-white"
              >
                {weekday}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: days.length / 7 }, (_, week) =>
            days.slice(week * 7, week * 7 + 7)
          ).map((week) => (
            <tr key={week[0].date}>
              {week.map((day, i) => {
                const style = DAY_STYLE[day.kind];
                // 週の頭と月初めには月を添える
                const showMonth = i === 0 || day.day === 1;
                return (
                  <td
                    key={day.date}
                    className={cn(
                      "relative h-16 border border-mirai-border p-1 align-top sm:h-[4.5rem] sm:p-1.5",
                      style.className,
                      day.isToday &&
                        "outline-3 -outline-offset-3 outline-election-today"
                    )}
                  >
                    <span className="block font-bold">
                      {showMonth ? `${day.month}/${day.day}` : day.day}
                    </span>
                    {style.label && (
                      <span className="block text-[10px] font-bold leading-tight sm:text-xs">
                        {style.label}
                      </span>
                    )}
                    {day.isToday && (
                      <span className="absolute right-1 top-1 hidden rounded bg-election-today px-1 text-[10px] font-bold text-white sm:block">
                        今日
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-mirai-text-secondary">
        {LEGEND.map((item) => (
          <li key={item.kind} className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className={cn(
                "inline-block size-3.5 rounded-sm border border-mirai-border",
                DAY_STYLE[item.kind].className
              )}
            />
            {item.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
