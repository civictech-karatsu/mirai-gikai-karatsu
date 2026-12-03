import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layouts/container";
import { siteConfig } from "@/config/site.config";
import { IssueCompareView } from "@/features/election/server/components/issue-compare-view";
import { getIssuePageData } from "@/features/election/server/loaders/get-election-page-data";
import { ISSUES } from "@/features/election/shared/data/saga-governor-2026-issues";
import { routes } from "@/lib/routes";

type Props = {
  params: Promise<{ issueId: string }>;
};

/**
 * 告示日・投票日をまたぐと呼称（立候補予定者／候補者）と並び順が変わるため、
 * ビルド時の判定で固定されないよう定期的に再生成する。
 */
export const revalidate = 3600;

export function generateStaticParams() {
  return ISSUES.map((issue) => ({ issueId: issue.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { issueId } = await params;
  const data = getIssuePageData(issueId);
  if (!data) {
    return {};
  }
  return {
    title: `${data.issue.label} | 佐賀県知事選挙 2026 | ${siteConfig.siteName}`,
    description: `佐賀県知事選挙の${data.issue.label}について、各候補者の公式サイトと報道での発言を並べて整理しています。非公式サイトによる整理で、評価や推薦は行いません。`,
    alternates: {
      canonical: routes.electionSagaGovernor2026Issue(data.issue.id),
    },
  };
}

export default async function ElectionSagaGovernor2026IssuePage({
  params,
}: Props) {
  const { issueId } = await params;
  const data = getIssuePageData(issueId);
  if (!data) {
    notFound();
  }

  return (
    <Container className="py-8">
      <IssueCompareView issue={data.issue} phase={data.phase} />
    </Container>
  );
}
