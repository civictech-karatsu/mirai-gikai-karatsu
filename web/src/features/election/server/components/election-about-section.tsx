import "server-only";
import type { SourceLink } from "../../shared/types";
import { formatFullDateJa } from "../../shared/utils/jst-date";

type Props = {
  candidateNoun: string;
  checkedAt: string;
  sources: SourceLink[];
};

/** 非公式であること・中立性・出典の注記。特設ページには必ず置く */
export function ElectionAboutSection({
  candidateNoun,
  checkedAt,
  sources,
}: Props) {
  return (
    <section className="rounded-xl border border-mirai-border bg-mirai-surface p-5 text-sm leading-[1.8]">
      <h2 className="text-base font-bold">このページについて</h2>
      <ul className="mt-2 list-disc pl-5 text-mirai-text-secondary">
        <li>
          非公式サイトによる整理です。選挙管理委員会や各陣営とは関係ありません。
        </li>
        <li>
          特定の{candidateNoun}
          を評価・推薦したり、投票を呼びかけたりするものではありません。
        </li>
        <li>
          報道と各人の公式サイトをもとに整理し、
          {formatFullDateJa(checkedAt)}時点で人が確認しました。
        </li>
      </ul>
      <h3 className="mt-4 font-bold">出典</h3>
      <ul className="mt-1 list-disc break-all pl-5">
        {sources.map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="text-primary-accent underline"
            >
              {source.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
