import type { CalendarDay, CalendarDayKind, ElectionSchedule } from "../types";
import { daysBetween, parseDateString } from "./jst-date";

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

const DAYS_PER_WEEK = 7;

/**
 * 告示日の週から投票日の週までを、日曜はじまりの週ごとの並びにする。
 * 各週は必ず 7 日ぶん持つ。
 */
export function buildCampaignCalendar(
  schedule: ElectionSchedule,
  today: string
): CalendarDay[][] {
  const kokuji = parseDateString(schedule.kokujiDate);
  const firstSunday = addDays(kokuji, -kokuji.getUTCDay());
  const weekCount =
    Math.floor(
      daysBetween(toDateString(firstSunday), schedule.voteDate) / DAYS_PER_WEEK
    ) + 1;

  return Array.from({ length: weekCount }, (_, week) =>
    Array.from({ length: DAYS_PER_WEEK }, (_, weekday) => {
      const d = addDays(firstSunday, week * DAYS_PER_WEEK + weekday);
      const date = toDateString(d);
      return {
        date,
        month: d.getUTCMonth() + 1,
        day: d.getUTCDate(),
        kind: getDayKind(date, schedule),
        isToday: date === today,
      };
    })
  );
}

function addDays(base: Date, days: number): Date {
  const d = new Date(base);
  d.setUTCDate(d.getUTCDate() + days);
  return d;
}

function toDateString(d: Date): string {
  return d.toISOString().slice(0, 10);
}
