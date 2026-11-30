import "server-only";
import { cn } from "@/lib/utils";
import type { TimelineEvent } from "../../shared/types";
import {
  formatFullDateJa,
  formatMonthDayJa,
} from "../../shared/utils/jst-date";
import {
  getTimelineEventStatus,
  type TimelineEventStatus,
} from "../../shared/utils/timeline";

type Props = {
  events: TimelineEvent[];
  today: string;
};

const DOT_CLASS: Record<TimelineEventStatus, string> = {
  past: "border-mirai-border bg-mirai-border",
  now: "border-election-today bg-election-today",
  upcoming: "border-primary bg-card",
};

/** 主要日程で、まだ来ていないものは金で目立たせる */
const KEY_UPCOMING_DOT_CLASS = "border-election-vote-deep bg-election-vote";

/** 表明から任期満了までの経緯。終わった出来事は薄く、進行中のものは朱で示す */
export function ElectionTimeline({ events, today }: Props) {
  return (
    <ol className="border-l-[3px] border-mirai-border">
      {events.map((event) => {
        const status = getTimelineEventStatus(event, today);
        return (
          <li
            key={`${event.date}-${event.label}`}
            className={cn(
              "relative pb-4 pl-5",
              status === "past" && "opacity-55"
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute -left-[9px] top-1.5 size-3.5 rounded-full border-[3px]",
                event.isKey && status === "upcoming"
                  ? KEY_UPCOMING_DOT_CLASS
                  : DOT_CLASS[status]
              )}
            />
            <time
              dateTime={event.date}
              className="text-xs font-bold text-primary-accent"
            >
              {formatFullDateJa(event.date)}
              {event.endDate && `〜${formatMonthDayJa(event.endDate)}`}
            </time>
            <p
              className={cn(
                "font-bold text-mirai-text",
                event.isKey && "text-base sm:text-lg"
              )}
            >
              {event.label}
              {status === "now" && (
                <span className="ml-2 rounded bg-election-today px-1.5 py-0.5 align-middle text-[10px] text-white">
                  いまここ
                </span>
              )}
            </p>
            {event.note && (
              <p className="text-xs text-mirai-text-subtle">{event.note}</p>
            )}
          </li>
        );
      })}
    </ol>
  );
}
