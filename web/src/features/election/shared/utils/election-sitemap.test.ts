import { describe, expect, it } from "vitest";
import { ISSUES } from "../data/saga-governor-2026-issues";
import { buildElectionSitemapPaths } from "./election-sitemap";

describe("buildElectionSitemapPaths", () => {
  it("特設トップを先頭に、全分野の比較ページを並び順どおりに返す", () => {
    const paths = buildElectionSitemapPaths(ISSUES);
    expect(paths[0]).toBe("/election/saga-governor-2026");
    expect(paths.slice(1)).toEqual(
      ISSUES.map((issue) => `/election/saga-governor-2026/issues/${issue.id}`)
    );
  });

  it("分野がなければ特設トップだけ", () => {
    expect(buildElectionSitemapPaths([])).toEqual([
      "/election/saga-governor-2026",
    ]);
  });
});
