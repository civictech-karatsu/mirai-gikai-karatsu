import type { TimelineEvent } from "../types";

/** タイムラインの出来事が、今日から見て終わったか・進行中か・これからか */
export type TimelineEventStatus = "past" | "now" | "upcoming";

export function getTimelineEventStatus(
  event: Pick<TimelineEvent, "date" | "endDate">,
  today: string
): TimelineEventStatus {
  const end = event.endDate ?? event.date;
  if (end < today) return "past";
  if (event.date <= today) return "now";
  return "upcoming";
}
