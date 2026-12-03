import type { CandidatePosition, Issue, IssueId, StatementLog } from "../types";

/**
 * 2026年 佐賀県知事選挙の争点（分野）と、各候補者の分野別の記述。
 *
 * - 分野の並びは全員で共通に固定する。省略・並べ替え・スコア付けはしない
 * - 分野名・背景は、賛否が分かれる側の言葉を避けて事実だけを書く
 * - summary は根拠（log）にある内容だけで書く。本人の言葉はかぎかっこで原文どおりに引く
 * - 言及が確認できない分野は「未表明」とし、推測で埋めない
 */

export const ISSUES: Issue[] = [
  {
    id: "shinkansen",
    no: "01",
    label: "西九州新幹線",
    background:
      "武雄温泉〜長崎間は2022年に開業しましたが、佐賀県内の新鳥栖〜武雄温泉間は整備方式やルートが決まっていません。整備方式・ルート、県の財政負担、在来線への影響などが論点です。",
  },
  {
    id: "kenritsudai",
    no: "02",
    label: "県立大学構想",
    background:
      "県は県立大学の新設を計画しています。設置の必要性や、開学後の運営の見通しなどが論点です。",
  },
  {
    id: "kotsu",
    no: "03",
    label: "空港・道路などの交通基盤",
    background:
      "佐賀空港、道路（有明海沿岸道路など）、港湾などの整備が対象です。新幹線は別の分野にしています。",
  },
  {
    id: "kosodate",
    no: "04",
    label: "子育て・教育",
    background:
      "子育て支援や、高校までの学校教育が対象です。県立大学構想は別の分野にしています。",
  },
  {
    id: "fukushi",
    no: "05",
    label: "医療・福祉",
    background: "医療、介護、高齢の方や障害のある方への支援が対象です。",
  },
  {
    id: "keizai",
    no: "06",
    label: "経済・産業・物価",
    background:
      "物価高への対応、商工業や企業誘致などの産業振興、観光が対象です。",
  },
  {
    id: "norinsuisan",
    no: "07",
    label: "農林水産業",
    background: "農業・畜産・林業、有明海や玄界灘の水産業が対象です。",
  },
  {
    id: "bosai",
    no: "08",
    label: "防災・危機管理",
    background: "災害への備えや、消防団などの地域の防災体制が対象です。",
  },
  {
    id: "energy",
    no: "09",
    label: "エネルギー・原子力",
    background:
      "唐津市の隣の玄海町に玄海原子力発電所があります。原子力発電を含むエネルギー政策や、原子力防災が対象です。",
  },
  {
    id: "kensei",
    no: "10",
    label: "県政の進め方",
    background: "現県政（3期12年）の評価や、県政の進め方が対象です。",
  },
  {
    id: "sonota",
    no: "11",
    label: "その他",
    background: "ほかの分野に当てはまらない主張をまとめています。",
  },
];

const UNSTATED: CandidatePosition = { stance: "未表明", summary: "", log: [] };

// ── 出典 ──────────────────────────────────────────────

const YAMAGUCHI_SITE = {
  date: "2026-12-03",
  place: "公式サイト",
  source: "「山口よしのりの政策」（12月3日に確認）",
  url: "https://www.yamaguchi-yoshinori.jp/main/6.html",
} as const;

const YAMAGUCHI_QA = {
  date: "2026-06-17",
  place: "インタビュー",
  source: "佐賀新聞「山口祥義氏への一問一答」",
  url: "https://www.saga-s.co.jp/articles/-/1731489",
} as const;

const YOSHIDA_SITE = {
  date: "2026-12-03",
  place: "公式サイト",
  source: "「政策」（12月3日に確認）",
  url: "https://yukari-saga.jp/#policy",
} as const;

const YOSHIDA_QA = {
  date: "2026-06-17",
  place: "インタビュー",
  source: "佐賀新聞「吉田ゆかり氏への一問一答」",
  url: "https://www.saga-s.co.jp/articles/-/1731488",
} as const;

const YOMIURI_1202 = {
  date: "2026-12-02",
  place: "報道",
  source: "読売新聞（Yahoo!ニュース）",
  url: "https://news.yahoo.co.jp/articles/b705cc0c64b8fdda820d641232466becfd33427d",
} as const;

const KYODO_1203 = {
  date: "2026-12-03",
  place: "報道",
  source: "共同通信（日本経済新聞）",
  url: "https://www.nikkei.com/article/DGXZQOCC030Z10T01C26A2000000/",
} as const;

function statement(
  base: Omit<StatementLog, "text">,
  text: string
): StatementLog {
  return { ...base, text };
}

// ── 山口祥義氏 ────────────────────────────────────────

export const YAMAGUCHI_POSITIONS: Record<IssueId, CandidatePosition> = {
  shinkansen: {
    stance: "表明済み",
    summary:
      "国土交通省との2者協議について「佐賀県民にとっていい形であれば、前に進んでいく可能性はある」と述べています。報道では、財政負担の軽減や在来線の運行本数の維持に向けた国・長崎県・JR九州との協議を重視する立場とされています。",
    log: [
      statement(
        YAMAGUCHI_SITE,
        "「国交省との二者合意等を踏まえ、新幹線整備のほか、道路・河川・空港・港湾など社会資本整備を推進。」"
      ),
      statement(
        YAMAGUCHI_QA,
        "「全線フル規格化の可能性をテーマに（国土交通省の水嶋智事務次官と）2者協議に臨んでいる。そんなに単純な問題ではない。知事は県政全体や将来を見て決断しなければならない。佐賀県民にとっていい形であれば、前に進んでいく可能性はある。」"
      ),
      statement(
        YOMIURI_1202,
        "整備の前に、財政負担の軽減や在来線の運行本数維持のため、国、長崎県、JR九州と協議することを重視していると報じられています。"
      ),
      statement(
        KYODO_1203,
        "フル規格で整備した場合の多額の財政負担といった課題を指摘し、慎重な検討を唱えていると報じられています。"
      ),
    ],
  },
  kenritsudai: {
    stance: "表明済み",
    summary:
      "佐賀県立大学の設立準備を進めるとしています。「『いい大学ができる』と県民に信頼してもらうことが大切だ」と述べています。",
    log: [
      statement(
        YAMAGUCHI_SITE,
        "「『佐賀県立大学』の設立準備、ネクストハイスクール構想を含む高校教育のアップデートを進めます。」"
      ),
      statement(
        YAMAGUCHI_QA,
        "「『偏差値輪切り』みたいな大学ではなく、別の価値をつくりたい。県議会では異論が続いている状況だが、『いい大学ができる』と県民に信頼してもらうことが大切だ。佐賀県と県民のためにと思ってやっている。その基軸がぶれたら山口県政ではない。」"
      ),
    ],
  },
  kotsu: {
    stance: "表明済み",
    summary:
      "国土交通省との2者合意などを踏まえ、道路・河川・空港・港湾などの社会資本整備を進めるとしています。",
    log: [
      statement(
        YAMAGUCHI_SITE,
        "「国交省との二者合意等を踏まえ、新幹線整備のほか、道路・河川・空港・港湾など社会資本整備を推進。暮らしに身近な環境整備も進めます。」"
      ),
    ],
  },
  kosodate: {
    stance: "表明済み",
    summary:
      "出会いから子育てまでのサポートの充実と、ネクストハイスクール構想を含む高校教育のアップデートを掲げています。",
    log: [
      statement(
        YAMAGUCHI_SITE,
        "「子育てし大県“さが”を発展型に」として「出会いから子育てまでライフステージに応じたサポートをさらに充実させます。」"
      ),
      statement(
        YAMAGUCHI_SITE,
        "「ネクストハイスクール構想を含む高校教育のアップデートを進めます。」"
      ),
    ],
  },
  fukushi: {
    stance: "表明済み",
    summary:
      "高齢の方、障害のある方、医療ケアを必要とする方などの声を聞いて施策にするとしています。",
    log: [
      statement(
        YAMAGUCHI_SITE,
        "「高齢の方、障害のある方、医療ケアを必要とする方、様々な声に耳を傾け、施策化。」"
      ),
    ],
  },
  keizai: {
    stance: "表明済み",
    summary:
      "物価高への支援と所得向上に結びつく企業支援、造船・半導体などの産業クラスターの構築、商工業者への伴走支援と企業誘致、SSP構想を核にしたビジネス創出を掲げています。",
    log: [
      statement(
        YAMAGUCHI_SITE,
        "「物価高への積極的支援の断行と、所得向上に結びつく企業支援を実施。造船・半導体・コスメ・SSP構想・佐賀の食・GXなど強い産業クラスターを構築します。」"
      ),
      statement(
        YAMAGUCHI_SITE,
        "「事業者に寄り添い伴走支援。人材育成、DX化、構造転換、起業など商工業者の成長を力強く後押し。戦略的な企業誘致にも引き続き取り組みます。」"
      ),
      statement(
        YAMAGUCHI_SITE,
        "「SSP構想を核に、新たなスポーツ・エンターテイメントビジネスを創出。さらに文化観光とも結びつけ、佐賀全体に波及させます。」"
      ),
    ],
  },
  norinsuisan: {
    stance: "表明済み",
    summary:
      "園芸農業、食品加工、畜産振興、林業支援、玄海・有明海再生などを進めるとしています。",
    log: [
      statement(
        YAMAGUCHI_SITE,
        "「農林水産業の振興なくして県勢の浮揚なし」として「園芸農業、食品加工、畜産振興、林業支援、玄海・有明海再生などを力強く推進します。」"
      ),
    ],
  },
  bosai: {
    stance: "表明済み",
    summary:
      "「危機管理先導県佐賀のさらなる深化」を掲げ、災害の予防対策や消防団の充実強化を進めるとしています。",
    log: [
      statement(
        YAMAGUCHI_SITE,
        "「救える「命」を救いたい。「危機管理のプロ」として県民を守ります。災害への予防対策や消防団の充実強化をさらに進めます。」"
      ),
    ],
  },
  energy: UNSTATED,
  kensei: {
    stance: "表明済み",
    summary:
      "争点は「私がこれまでやってきたことが、県民にどう評価されるかだろう」と述べています。",
    log: [
      statement(
        YAMAGUCHI_QA,
        "（出馬の動機と3期12年の総括について）「3期までの取り組みが芽を出して花開いている。初めて県民所得が九州で1位になるなど、足元の指標も改善している。新たな価値をさらに生み続ける佐賀県をつくりたい。」"
      ),
      statement(
        YAMAGUCHI_QA,
        "（選挙戦最大の争点について）「私がこれまでやってきたことが、県民にどう評価されるかだろう。嘘をつかない県政を掲げ、精魂込めて一つ一つ積み重ねてきた手応えがある。」"
      ),
    ],
  },
  sonota: {
    stance: "表明済み",
    summary: "女性やシニアの交流の場づくりを掲げています。",
    log: [
      statement(
        YAMAGUCHI_SITE,
        "「女性やシニアの交流の場づくり、活躍する環境を大切にします。」"
      ),
    ],
  },
};

// ── 吉田ゆかり氏 ──────────────────────────────────────

export const YOSHIDA_POSITIONS: Record<IssueId, CandidatePosition> = {
  shinkansen: {
    stance: "表明済み",
    summary:
      "フル規格・佐賀駅ルートでの整備を掲げています。「フル規格での開通は当然で、速やかに開通を目指したい」「県の財政負担は将来への投資だと考えている」と述べています。報道では、交流人口の増加や企業誘致に向けて早期の整備が必要だと強調しているとされています。",
    log: [
      statement(
        YOSHIDA_SITE,
        "「フル規格・佐賀駅ルートを推進し、交通インフラと経済を振興」"
      ),
      statement(
        YOSHIDA_QA,
        "「フル規格での開通は当然で、速やかに開通を目指したい。（詳細な）ルートは佐賀駅ルートが適切ではないか。新幹線だけでなく、全ての地域が新幹線と一緒に発展していくことを考えたい。県の財政負担は将来への投資だと考えている。」"
      ),
      statement(
        YOMIURI_1202,
        "JR佐賀駅を通るルートでの早期整備を主張していると報じられています。"
      ),
      statement(
        KYODO_1203,
        "交流人口増や企業誘致に向けて、フル規格で佐賀駅を通るルートを早期に整備する必要性を強調していると報じられています。"
      ),
    ],
  },
  kenritsudai: {
    stance: "表明済み",
    summary:
      "県立大構想は「いったん止めて見直す」としています。理由として18歳人口の減少と、佐賀大学との兼ね合いを挙げています。",
    log: [
      statement(YOSHIDA_SITE, "（県立大構想）「いったん止めて見直す」"),
      statement(
        YOSHIDA_QA,
        "「現段階ではいったん進めるのを停止して見直すべきだ。18歳人口が減る中で、本当に運営が継続していくのか。佐賀大にも経済学部があり、そことの兼ね合いも踏まえる必要がある。」"
      ),
      statement(
        KYODO_1203,
        "少子高齢化を踏まえ、現県政が進める県立大創設計画の見直しを主張していると報じられています。"
      ),
    ],
  },
  kotsu: {
    stance: "表明済み",
    summary:
      "佐賀空港の滑走路増設による機能拡大を掲げています。有明海沿岸道路や空港などは「早めの着手が必要」と述べています。",
    log: [
      statement(YOSHIDA_SITE, "（佐賀空港）「滑走路増設による機能拡大」"),
      statement(
        YOSHIDA_QA,
        "（出馬を決めた理由として）「停滞はマイナスで、新幹線や有明海沿岸道路、空港など、早めの着手が必要だと思った。」"
      ),
    ],
  },
  kosodate: {
    stance: "未表明",
    summary:
      "公式サイトでは、子育て・教育・福祉などの生活政策は「順次発表します」としています。",
    log: [
      statement(
        YOSHIDA_SITE,
        "「子育て・教育・福祉などの生活政策」について「順次発表します」"
      ),
    ],
  },
  fukushi: {
    stance: "未表明",
    summary:
      "公式サイトでは、子育て・教育・福祉などの生活政策は「順次発表します」としています。",
    log: [
      statement(
        YOSHIDA_SITE,
        "「子育て・教育・福祉などの生活政策」について「順次発表します」"
      ),
    ],
  },
  keizai: UNSTATED,
  norinsuisan: UNSTATED,
  bosai: UNSTATED,
  energy: UNSTATED,
  kensei: {
    stance: "表明済み",
    summary:
      "「スピード感を持って停滞を打破する」ことを掲げています。現県政については「新しい風を吹かせて次世代につなげる時期に来ているのではないか」と述べています。",
    log: [
      statement(YOSHIDA_SITE, "「スピード感を持って停滞を打破する」"),
      statement(
        YOSHIDA_QA,
        "（山口県政の評価について）「素晴らしいところもあるが、3期12年がたち、新しい風を吹かせて次世代につなげる時期に来ているのではないか。」"
      ),
    ],
  },
  sonota: UNSTATED,
};
