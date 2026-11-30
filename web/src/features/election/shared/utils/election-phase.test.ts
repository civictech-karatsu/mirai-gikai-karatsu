import { describe, expect, it } from "vitest";
import {
  getCandidateNoun,
  getElectionPhase,
  getOrderLabel,
} from "./election-phase";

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

describe("getCandidateNoun / getOrderLabel", () => {
  it("告示前は立候補予定者・表明順", () => {
    expect(getCandidateNoun("before-kokuji")).toBe("立候補予定者");
    expect(getOrderLabel("before-kokuji")).toBe("表明順");
  });

  it("告示後は候補者・届出順", () => {
    expect(getCandidateNoun("campaigning")).toBe("候補者");
    expect(getOrderLabel("after-vote")).toBe("届出順");
  });
});
