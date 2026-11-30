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
