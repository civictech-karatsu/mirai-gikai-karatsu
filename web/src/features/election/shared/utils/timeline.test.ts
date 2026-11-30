import { describe, expect, it } from "vitest";
import { getTimelineEventStatus } from "./timeline";

describe("getTimelineEventStatus", () => {
  const single = { date: "2026-12-03" };
  const period = { date: "2026-12-04", endDate: "2026-12-19" };

  it("単日の出来事は、当日が now、翌日から past", () => {
    expect(getTimelineEventStatus(single, "2026-12-02")).toBe("upcoming");
    expect(getTimelineEventStatus(single, "2026-12-03")).toBe("now");
    expect(getTimelineEventStatus(single, "2026-12-04")).toBe("past");
  });

  it("期間の出来事は、初日から最終日まで now", () => {
    expect(getTimelineEventStatus(period, "2026-12-03")).toBe("upcoming");
    expect(getTimelineEventStatus(period, "2026-12-04")).toBe("now");
    expect(getTimelineEventStatus(period, "2026-12-19")).toBe("now");
    expect(getTimelineEventStatus(period, "2026-12-20")).toBe("past");
  });
});
