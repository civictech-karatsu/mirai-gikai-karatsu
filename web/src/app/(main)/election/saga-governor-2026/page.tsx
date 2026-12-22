import type { Metadata } from "next";
import { Container } from "@/components/layouts/container";
import { siteConfig } from "@/config/site.config";
import { ElectionTopView } from "@/features/election/server/components/election-top-view";
import { getElectionPageData } from "@/features/election/server/loaders/get-election-page-data";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: `佐賀県知事選挙 2026 | ${siteConfig.siteName}`,
  description:
    "2026年12月20日投票の佐賀県知事選挙。開票結果、候補者の公式サイト・SNS、争点ごとの発言の比較、選挙の日程をまとめています。非公式サイトによる整理で、評価や推薦は行いません。",
  alternates: { canonical: routes.electionSagaGovernor2026() },
};

/**
 * 告示日・投票日をまたぐと呼称（立候補予定者／候補者）や残り日数が変わるため、
 * ビルド時の判定で固定されないよう定期的に再生成する。
 */
export const revalidate = 3600;

export default function ElectionSagaGovernor2026Page() {
  return (
    <Container className="py-8">
      <ElectionTopView {...getElectionPageData()} />
    </Container>
  );
}
