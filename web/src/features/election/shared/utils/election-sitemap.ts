import { routes } from "@/lib/routes";
import type { Issue } from "../types";

/** サイトマップに載せる選挙特設ページのパス（特設トップと、分野ごとの比較ページ） */
export function buildElectionSitemapPaths(issues: Issue[]): string[] {
  return [
    routes.electionSagaGovernor2026(),
    ...issues.map((issue) => routes.electionSagaGovernor2026Issue(issue.id)),
  ];
}
