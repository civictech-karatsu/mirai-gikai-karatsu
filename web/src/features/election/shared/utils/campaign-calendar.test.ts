import { describe, expect, it } from "vitest";
import type { ElectionSchedule } from "../types";
import { buildCampaignCalendar } from "./campaign-calendar";

const schedule: ElectionSchedule = {
  kokujiDate: "2026-12-03",
  earlyVotingStartDate: "2026-12-04",
  earlyVotingEndDate: "2026-12-19",
  voteDate: "2026-12-20",
  voteClosesAt: "2026-12-20T20:00:00+09:00",
};

describe("buildCampaignCalendar", () => {
  const weeks = buildCampaignCalendar(schedule, "2026-12-10");
  const days = weeks.flat();

  it("告示の週の日曜から投票日の週の土曜までを、7日ずつの週で並べる", () => {
    expect(weeks).toHaveLength(4);
    for (const week of weeks) {
      expect(week).toHaveLength(7);
    }
    expect(days[0].date).toBe("2026-11-29");
    expect(days.at(-1)?.date).toBe("2026-12-26");
  });

  it("投票日が日曜でなくても、その週の土曜まで含める", () => {
    const saturdayVote = buildCampaignCalendar(
      { ...schedule, voteDate: "2026-12-16" },
      "2026-12-10"
    );
    expect(saturdayVote).toHaveLength(3);
    expect(saturdayVote.at(-1)?.at(-1)?.date).toBe("2026-12-19");
  });

  it("告示・期日前投票・投票日を区別する", () => {
    const kindOf = (date: string) => days.find((d) => d.date === date)?.kind;
    expect(kindOf("2026-12-02")).toBe("none");
    expect(kindOf("2026-12-03")).toBe("kokuji");
    expect(kindOf("2026-12-04")).toBe("early-voting");
    expect(kindOf("2026-12-19")).toBe("early-voting");
    expect(kindOf("2026-12-20")).toBe("vote");
    expect(kindOf("2026-12-21")).toBe("none");
  });

  it("今日の日付だけに isToday を立てる", () => {
    expect(days.filter((d) => d.isToday).map((d) => d.date)).toEqual([
      "2026-12-10",
    ]);
  });

  it("月をまたいでも月日を正しく持つ", () => {
    expect(days[0]).toMatchObject({ month: 11, day: 29 });
    expect(days[2]).toMatchObject({ month: 12, day: 1 });
  });
});
