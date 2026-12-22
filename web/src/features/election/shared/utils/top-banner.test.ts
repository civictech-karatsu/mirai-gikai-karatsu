import { describe, expect, it } from "vitest";
import { getTopBannerVariant } from "./top-banner";

const archiveEndDate = "2027-01-10";

describe("getTopBannerVariant", () => {
  it("投票前はカウントダウンを出す", () => {
    const now = new Date("2026-12-10T12:00:00+09:00");
    expect(getTopBannerVariant(now, "campaigning", archiveEndDate)).toBe(
      "countdown"
    );
    expect(getTopBannerVariant(now, "before-kokuji", archiveEndDate)).toBe(
      "countdown"
    );
  });

  it("投票終了の直後からアーカイブに切り替わる", () => {
    expect(
      getTopBannerVariant(
        new Date("2026-12-20T20:00:00+09:00"),
        "after-vote",
        archiveEndDate
      )
    ).toBe("archive");
  });

  it("投票後、終了日の前日まではアーカイブとして出す", () => {
    expect(
      getTopBannerVariant(
        new Date("2027-01-09T23:59:59+09:00"),
        "after-vote",
        archiveEndDate
      )
    ).toBe("archive");
  });

  it("終了日の 0 時（日本時間）からは出さない", () => {
    expect(
      getTopBannerVariant(
        new Date("2027-01-10T00:00:00+09:00"),
        "after-vote",
        archiveEndDate
      )
    ).toBe("hidden");
  });
});
