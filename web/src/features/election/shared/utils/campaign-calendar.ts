import type { CalendarDay, CalendarDayKind, ElectionSchedule } from "../types";
import { parseDateString } from "./jst-date";

function getDayKind(date: string, schedule: ElectionSchedule): CalendarDayKind {
  if (date === schedule.kokujiDate) return "kokuji";
  if (date === schedule.voteDate) return "vote";
  if (
    date >= schedule.earlyVotingStartDate &&
    date <= schedule.earlyVotingEndDate
  ) {
    return "early-voting";
  }
  return "none";
}

/**
 * 告示日の週から投票日の週までを、日曜はじまりのカレンダーの日の並びにする。
 * 戻り値の長さは常に 7 の倍数。
 */
export function buildCampaignCalendar(
  schedule: ElectionSchedule,
  today: string
): CalendarDay[] {
  const start = parseDateString(schedule.kokujiDate);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());
  const end = parseDateString(schedule.voteDate);
  end.setUTCDate(end.getUTCDate() + (6 - end.getUTCDay()));

  const days: CalendarDay[] = [];
  for (const d = start; d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
    const date = d.toISOString().slice(0, 10);
    days.push({
      date,
      month: d.getUTCMonth() + 1,
      day: d.getUTCDate(),
      kind: getDayKind(date, schedule),
      isToday: date === today,
    });
  }
  return days;
}
