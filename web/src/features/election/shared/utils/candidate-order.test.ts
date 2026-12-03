import { describe, expect, it } from "vitest";
import type { Candidate } from "../types";
import { orderCandidates } from "./candidate-order";

function candidate(
  id: string,
  announcedAt: string,
  filingOrder?: number
): Candidate {
  return {
    id,
    name: id,
    kana: id,
    age: 50,
    incumbency: "新人",
    party: "無所属",
    title: "",
    announcedAt,
    announcedSource: "",
    filingOrder,
    websiteUrl: "https://example.com/",
    sns: [],
    // 並び順の判定には使わない
    positions: {} as Candidate["positions"],
  };
}

const ids = (list: Candidate[]) => list.map((c) => c.id);

describe("orderCandidates", () => {
  const filed = [
    candidate("b", "2026-06-17", 1),
    candidate("a", "2026-06-15", 2),
  ];
  const partlyFiled = [
    candidate("b", "2026-06-17", 1),
    candidate("a", "2026-06-15"),
  ];

  it("告示前は届出順があっても表明順", () => {
    const result = orderCandidates(filed, "before-kokuji");
    expect(ids(result.candidates)).toEqual(["a", "b"]);
    expect(result.orderLabel).toBe("表明順");
    expect(result.isFilingOrderPending).toBe(false);
  });

  it("告示後で全員の届出順があれば届出順", () => {
    const result = orderCandidates(filed, "campaigning");
    expect(ids(result.candidates)).toEqual(["b", "a"]);
    expect(result.orderLabel).toBe("届出順");
    expect(result.isFilingOrderPending).toBe(false);
  });

  it("告示後でも届出順が欠けていれば表明順のまま、未反映であることを返す", () => {
    const result = orderCandidates(partlyFiled, "after-vote");
    expect(ids(result.candidates)).toEqual(["a", "b"]);
    expect(result.orderLabel).toBe("表明順");
    expect(result.isFilingOrderPending).toBe(true);
  });

  it("元の配列を書き換えない", () => {
    orderCandidates(filed, "campaigning");
    expect(ids(filed)).toEqual(["b", "a"]);
  });
});
