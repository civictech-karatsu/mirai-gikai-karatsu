import { describe, expect, it } from "vitest";
import { getCandidateNoun, getElectionPhase } from "./election-phase";

const schedule = {
  kokujiDate: "2026-12-03",
  voteClosesAt: "2026-12-20T20:00:00+09:00",
};

describe("getElectionPhase", () => {
  it("告示日の 0 時（日本時間）より前は before-kokuji", () => {
    expect(
      getElectionPhase(new Date("2026-12-02T23:59:59+09:00"), schedule)
    ).toBe("before-kokuji");
  });

  it("告示日の 0 時ちょうどから campaigning", () => {
    expect(
      getElectionPhase(new Date("2026-12-03T00:00:00+09:00"), schedule)
    ).toBe("campaigning");
  });

  it("投票終了の直前までは campaigning", () => {
    expect(
      getElectionPhase(new Date("2026-12-20T19:59:59+09:00"), schedule)
    ).toBe("campaigning");
  });

  it("投票終了ちょうどから after-vote", () => {
    expect(
      getElectionPhase(new Date("2026-12-20T20:00:00+09:00"), schedule)
    ).toBe("after-vote");
  });
});

describe("getCandidateNoun", () => {
  it("告示前は立候補予定者", () => {
    expect(getCandidateNoun("before-kokuji")).toBe("立候補予定者");
  });

  it("告示後・投票後は候補者", () => {
    expect(getCandidateNoun("campaigning")).toBe("候補者");
    expect(getCandidateNoun("after-vote")).toBe("候補者");
  });
});
