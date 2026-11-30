import { describe, expect, it } from "vitest";
import {
  daysBetween,
  formatFullDateJa,
  formatMonthDayJa,
  toJstDateString,
} from "./jst-date";

describe("toJstDateString", () => {
  it("UTC で前日でも、日本時間の日付を返す", () => {
    expect(toJstDateString(new Date("2026-12-02T15:00:00Z"))).toBe(
      "2026-12-03"
    );
  });

  it("日本時間の 23:59 はその日のまま", () => {
    expect(toJstDateString(new Date("2026-12-03T14:59:59Z"))).toBe(
      "2026-12-03"
    );
  });
});

describe("formatMonthDayJa", () => {
  it("月日と曜日を返す", () => {
    expect(formatMonthDayJa("2026-12-03")).toBe("12月3日（木）");
    expect(formatMonthDayJa("2026-12-20")).toBe("12月20日（日）");
  });
});

describe("formatFullDateJa", () => {
  it("年を付けて返す", () => {
    expect(formatFullDateJa("2027-01-10")).toBe("2027年1月10日（日）");
  });
});

describe("daysBetween", () => {
  it("暦日の差を返す", () => {
    expect(daysBetween("2026-11-30", "2026-12-20")).toBe(20);
  });

  it("同じ日は 0、過去は負", () => {
    expect(daysBetween("2026-12-20", "2026-12-20")).toBe(0);
    expect(daysBetween("2026-12-21", "2026-12-20")).toBe(-1);
  });
});
