import { describe, expect, it } from "vitest";
import {
  ISSUES,
  YAMAGUCHI_POSITIONS,
  YOSHIDA_POSITIONS,
} from "../data/saga-governor-2026-issues";
import type { StatementLog } from "../types";
import { findIssue, getStanceClass, sortLogsByDateDesc } from "./issue";

function entry(date: string, text: string): StatementLog {
  return { date, place: "報道", source: "", text, url: "https://example.com/" };
}

describe("findIssue", () => {
  it("ID に一致する分野を返す", () => {
    expect(findIssue(ISSUES, "kenritsudai")?.label).toBe("県立大学構想");
  });

  it("存在しない ID なら undefined", () => {
    expect(findIssue(ISSUES, "unknown")).toBeUndefined();
  });
});

describe("sortLogsByDateDesc", () => {
  it("新しい日付から並べ、同じ日付は元の並びを保つ", () => {
    const sorted = sortLogsByDateDesc([
      entry("2026-06-17", "a"),
      entry("2026-12-03", "b"),
      entry("2026-12-03", "c"),
      entry("2026-12-02", "d"),
    ]);
    expect(sorted.map((e) => e.text)).toEqual(["b", "c", "d", "a"]);
  });

  it("元の配列を書き換えない", () => {
    const original = [entry("2026-06-17", "a"), entry("2026-12-03", "b")];
    sortLogsByDateDesc(original);
    expect(original.map((e) => e.text)).toEqual(["a", "b"]);
  });
});

describe("getStanceClass", () => {
  it("表明済みは実線、未表明は破線の枠で区別する", () => {
    expect(getStanceClass("表明済み")).toContain("border-solid");
    expect(getStanceClass("未表明")).toContain("border-dashed");
  });
});

describe("争点データ", () => {
  it("分野の番号は 01 から連番で、その他が最後", () => {
    expect(ISSUES.map((issue) => issue.no)).toEqual(
      ISSUES.map((_, i) => String(i + 1).padStart(2, "0"))
    );
    expect(ISSUES.at(-1)?.id).toBe("sonota");
  });

  it.each([
    ["山口氏", YAMAGUCHI_POSITIONS],
    ["吉田氏", YOSHIDA_POSITIONS],
  ])("%sの表明済みの分野には要約と根拠がある", (_, positions) => {
    for (const position of Object.values(positions)) {
      if (position.stance === "表明済み") {
        expect(position.summary).not.toBe("");
        expect(position.log.length).toBeGreaterThan(0);
      }
    }
  });
});
