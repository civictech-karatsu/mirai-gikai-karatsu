/**
 * 選挙の進行段階。告示前は「立候補予定者・表明順」、告示後は「候補者・届出順」と
 * 呼称と並び順が変わる。
 */
export type ElectionPhase = "before-kokuji" | "campaigning" | "after-vote";

/** 発信チャンネルの種別 */
export type SnsKind =
  | "X"
  | "Instagram"
  | "Facebook"
  | "YouTube"
  | "LINE"
  | "TikTok"
  | "Threads";

/**
 * 発信チャンネル。本人の公式サイトに実際にリンクされているものだけを載せる。
 * 推測で探したアカウントは載せない（なりすましを避けるため）。
 * 埋め込みは行わずリンクのみ。人によって露出に差が出ないようにするため。
 */
export type SnsChannel = {
  kind: SnsKind;
  url: string;
};

export type Candidate = {
  id: string;
  name: string;
  kana: string;
  /** 表明時点で報道された年齢 */
  age: number;
  incumbency: "現職" | "新人";
  party: string;
  title: string;
  /** 立候補を表明した日。"YYYY-MM-DD" 形式 */
  announcedAt: string;
  /** 表明日の出典の媒体名 */
  announcedSource: string;
  /** 告示日の届出順（1 始まり）。告示後に入力する。全員分そろうと届出順で並ぶ（orderCandidates） */
  filingOrder?: number;
  websiteUrl: string;
  sns: SnsChannel[];
  /** 全 IssueId のキーを必ず持つ。言及が確認できない分野は「未表明」として並べる */
  positions: Record<IssueId, CandidatePosition>;
};

/**
 * 争点（分野）の ID。並び順は全員で共通に固定する。
 * `sonota` は他の分野に当てはまらない主張の受け皿で、常に最後に置く。
 */
export type IssueId =
  | "shinkansen"
  | "kenritsudai"
  | "kotsu"
  | "kosodate"
  | "fukushi"
  | "keizai"
  | "norinsuisan"
  | "bosai"
  | "energy"
  | "kensei"
  | "sonota";

export type Issue = {
  id: IssueId;
  /** 表示用の連番（"01" 形式） */
  no: string;
  label: string;
  /** その分野で何が論点になっているかの事実の説明。どちらかの側の言葉は使わない */
  background: string;
};

/**
 * 分野ごとの立場。「推進」「慎重」のような分類はこちらの解釈が混ざるため使わず、
 * 言及が確認できたかどうかだけを示す。優劣を示すものではない。
 */
export type Stance = "表明済み" | "未表明";

/**
 * 個々の発言・記述の記録。要約（summary）の根拠として残す。
 * 本人の言葉はかぎかっこで原文どおりに書き、報道の要約とは区別する。
 */
export type StatementLog = {
  /** "2026-06-17" 形式。降順に並べ替えるので日付形式を崩さないこと */
  date: string;
  /** 発言・記述の場。"公式サイト" "インタビュー" "報道" など */
  place: string;
  /** 媒体名・ページ名 */
  source: string;
  text: string;
  url: string;
};

export type CandidatePosition = {
  stance: Stance;
  /**
   * 現在の立場を1〜2文で。新しい発言が出たら追記ではなく書き換え、根拠を log に残す。
   * 言及が確認できない「未表明」は空文字。「順次発表」のような予告だけがある場合は、その旨を書く
   */
  summary: string;
  log: StatementLog[];
};

/** 表明後に立候補を取りやめた人。候補者カードには出さず、経緯として記す */
export type WithdrawnPerson = {
  name: string;
  title: string;
  announcedAt: string;
  withdrewAt: string;
  note: string;
};

/** 日付はすべて日本時間の "YYYY-MM-DD" 形式 */
export type ElectionSchedule = {
  kokujiDate: string;
  earlyVotingStartDate: string;
  earlyVotingEndDate: string;
  voteDate: string;
  /**
   * 投票終了日時。公職選挙法40条の標準時刻（20時）であり、
   * 投票所ごとの公表値ではない
   */
  voteClosesAt: string;
};

export type TimelineEvent = {
  date: string;
  /** 期間の終わり。単日なら省略 */
  endDate?: string;
  label: string;
  note?: string;
  /** 選挙期間中の主要日程として強調する */
  isKey?: boolean;
};

export type SourceLink = {
  label: string;
  url: string;
};

export type CalendarDayKind = "kokuji" | "early-voting" | "vote" | "none";

export type CalendarDay = {
  date: string;
  month: number;
  day: number;
  kind: CalendarDayKind;
  isToday: boolean;
};

/** 候補者1人分の得票。得票率は選管・報道の公表値をそのまま持つ（こちらで計算し直さない） */
export type CandidateVotes = {
  /** Candidate.id */
  candidateId: string;
  votes: number;
  /** 得票率（%）。"55.58" なら 55.58 */
  rate: number;
};

/** ある区域（県全体・市町）の投票と開票の結果 */
export type AreaResult = {
  /** "佐賀県全体" "唐津市" など */
  area: string;
  /** 当日の有権者数 */
  electorate: number;
  voters: number;
  /** 投票率（%） */
  turnout: number;
  invalidVotes: number;
  candidates: CandidateVotes[];
};

export type ElectionResult = {
  /** 当選者の Candidate.id */
  electedId: string;
  /** 開票の確定日時（日本時間）。"2026-12-20T23:25:00+09:00" 形式 */
  confirmedAt: string;
  prefecture: AreaResult;
  /** 唐津市など、県全体とは別に載せる市町 */
  municipalities: AreaResult[];
  /** 市町別でどの候補者が上回ったか。事実だけを短く書く */
  municipalityNote: string;
  sources: SourceLink[];
};
