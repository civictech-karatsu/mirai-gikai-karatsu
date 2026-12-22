import { describe, expect, it } from "vitest";
import {
  CANDIDATES,
  PREVIOUS_TURNOUT,
  RESULT,
} from "../data/saga-governor-2026";
import type { AreaResult } from "../types";
import {
  formatCount,
  formatPointChange,
  sortByVotesDesc,
  turnoutChange,
} from "./election-result";

describe("sortByVotesDesc", () => {
  it("得票の多い順に並べ、元の配列は書き換えない", () => {
    const original = [
      { candidateId: "a", votes: 100, rate: 40 },
      { candidateId: "b", votes: 150, rate: 60 },
    ];
    expect(sortByVotesDesc(original).map((c) => c.candidateId)).toEqual([
      "b",
      "a",
    ]);
    expect(original.map((c) => c.candidateId)).toEqual(["a", "b"]);
  });
});

describe("turnoutChange", () => {
  it("差を小数第2位までに丸める", () => {
    expect(turnoutChange(50.63, 33.28)).toBe(17.35);
  });

  it("下がったときは負の値", () => {
    expect(turnoutChange(30.1, 33.28)).toBe(-3.18);
  });
});

describe("formatPointChange", () => {
  it("増えたときは + を付ける", () => {
    expect(formatPointChange(17.35)).toBe("+17.35");
  });

  it("減ったときはそのまま", () => {
    expect(formatPointChange(-3.18)).toBe("-3.18");
  });

  it("変わらないときは符号を付けない", () => {
    expect(formatPointChange(0)).toBe("0");
  });
});

describe("formatCount", () => {
  it("3桁ごとにカンマを入れる", () => {
    expect(formatCount(180675)).toBe("180,675");
  });
});

describe("開票結果データ", () => {
  const areas: AreaResult[] = [RESULT.prefecture, ...RESULT.municipalities];

  it.each(
    areas.map((area) => [area.area, area] as const)
  )("%s：得票率の合計がほぼ100%%", (_, area) => {
    const total = area.candidates.reduce((sum, c) => sum + c.rate, 0);
    expect(total).toBeCloseTo(100, 1);
  });

  it.each(
    areas.map((area) => [area.area, area] as const)
  )("%s：得票数と無効票の合計が投票者数とほぼ一致する", (_, area) => {
    const counted =
      area.candidates.reduce((sum, c) => sum + c.votes, 0) + area.invalidVotes;
    // 県全体は公表値どうしで2票ずれる（持ち帰りなど）。それ以上ずれたら入力ミスを疑う
    expect(Math.abs(area.voters - counted)).toBeLessThanOrEqual(5);
  });

  it("当選者と各区域の候補者は、候補者一覧に載っている人", () => {
    const ids = new Set(CANDIDATES.map((c) => c.id));
    expect(ids.has(RESULT.electedId)).toBe(true);
    for (const area of areas) {
      for (const c of area.candidates) {
        expect(ids.has(c.candidateId)).toBe(true);
      }
    }
  });

  it("前回の投票率からの増減が公表値（+17.35ポイント）と一致する", () => {
    expect(
      turnoutChange(RESULT.prefecture.turnout, PREVIOUS_TURNOUT.rate)
    ).toBe(17.35);
  });
});
