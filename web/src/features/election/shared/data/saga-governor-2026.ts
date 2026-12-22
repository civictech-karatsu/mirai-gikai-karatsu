import type {
  Candidate,
  ElectionResult,
  ElectionSchedule,
  SourceLink,
  TimelineEvent,
  WithdrawnPerson,
} from "../types";
import {
  YAMAGUCHI_POSITIONS,
  YOSHIDA_POSITIONS,
} from "./saga-governor-2026-issues";

/**
 * 2026年 佐賀県知事選挙のデータ。
 *
 * - 告示（12/3）の届出後、各候補者に filingOrder（届出順）を入れる。
 *   全員分そろうまでは表明順のまま「表明順」と表示される（orderCandidates）
 * - SNS は本人の公式サイトに実際にリンクされているものだけを載せる
 * - 内容を見直したら CHECKED_AT を更新する
 */

export const CHECKED_AT = "2026-12-22";

export const ELECTION_SCHEDULE: ElectionSchedule = {
  kokujiDate: "2026-12-03",
  earlyVotingStartDate: "2026-12-04",
  earlyVotingEndDate: "2026-12-19",
  voteDate: "2026-12-20",
  voteClosesAt: "2026-12-20T20:00:00+09:00",
};

/**
 * TOPページのアーカイブ導線を出すのはこの日の前日まで（日本時間）。
 * 新しい任期が始まる頃を目安にし、以降はフッターのリンクだけ残す
 */
export const TOP_ARCHIVE_BANNER_END_DATE = "2027-01-10";

export const CANDIDATES: Candidate[] = [
  {
    id: "yoshida-yukari",
    name: "吉田 ゆかり",
    kana: "よしだ ゆかり",
    age: 52,
    incumbency: "新人",
    party: "無所属",
    title: "元航空自衛官（1等空佐）",
    announcedAt: "2026-06-15",
    announcedSource: "朝日新聞",
    filingOrder: 2,
    websiteUrl: "https://yukari-saga.jp/",
    sns: [
      { kind: "X", url: "https://x.com/yukari490227" },
      { kind: "Instagram", url: "https://www.instagram.com/yukari_saga_" },
      {
        kind: "Facebook",
        url: "https://www.facebook.com/profile.php?id=61592059432021",
      },
      {
        kind: "YouTube",
        url: "https://www.youtube.com/channel/UCJkhY75_t1sI0q_wbq4Z7EQ",
      },
      { kind: "LINE", url: "https://line.me/ti/p/@447fftiv" },
      { kind: "TikTok", url: "https://www.tiktok.com/@yukari_saga" },
      { kind: "Threads", url: "https://www.threads.com/@yukari_saga_" },
    ],
    positions: YOSHIDA_POSITIONS,
  },
  {
    id: "yamaguchi-yoshinori",
    name: "山口 祥義",
    kana: "やまぐち よしのり",
    age: 61,
    incumbency: "現職",
    party: "無所属",
    title: "佐賀県知事（3期）",
    announcedAt: "2026-06-17",
    announcedSource: "朝日新聞",
    filingOrder: 1,
    websiteUrl: "https://www.yamaguchi-yoshinori.jp/main/",
    sns: [
      { kind: "Instagram", url: "https://www.instagram.com/yoshinorinext/" },
      {
        kind: "Facebook",
        url: "https://www.facebook.com/yamaguchi.yoshinori.official",
      },
    ],
    positions: YAMAGUCHI_POSITIONS,
  },
];

export const WITHDRAWN: WithdrawnPerson[] = [
  {
    name: "吉田 卓善",
    title: "元佐賀県職員",
    announcedAt: "2026-10-05",
    withdrewAt: "2026-11-11",
    note: "立候補を取りやめました",
  },
];

export const TIMELINE: TimelineEvent[] = [
  { date: "2026-06-15", label: "吉田ゆかり氏が立候補を表明" },
  { date: "2026-06-17", label: "山口祥義氏が立候補を表明" },
  { date: "2026-10-05", label: "吉田卓善氏が立候補を表明" },
  {
    date: "2026-11-09",
    label: "立候補予定者説明会",
    note: "3陣営が出席（KBC）",
  },
  { date: "2026-11-11", label: "吉田卓善氏が立候補を取りやめ" },
  {
    date: ELECTION_SCHEDULE.kokujiDate,
    label: "告示（立候補の届出）",
    note: "選挙運動はこの日から。2人が届け出",
    isKey: true,
  },
  {
    date: ELECTION_SCHEDULE.earlyVotingStartDate,
    endDate: ELECTION_SCHEDULE.earlyVotingEndDate,
    label: "期日前投票",
    note: "投票日に行けない人は、この期間に投票できます",
    isKey: true,
  },
  { date: ELECTION_SCHEDULE.voteDate, label: "投票日・開票", isKey: true },
  { date: "2027-01-10", label: "現知事の任期満了" },
];

export const PREVIOUS_TURNOUT = { year: 2022, rate: 33.28 };

export const SOURCES: SourceLink[] = [
  {
    label: "NHK「佐賀県知事選 12月3日告示12月20日投票で決定 県選管」",
    url: "https://news.web.nhk/newsweb/na/nb-5080021635",
  },
  {
    label: "Wikipedia「2026年佐賀県知事選挙」",
    url: "https://ja.wikipedia.org/wiki/2026%E5%B9%B4%E4%BD%90%E8%B3%80%E7%9C%8C%E7%9F%A5%E4%BA%8B%E9%81%B8%E6%8C%99",
  },
  {
    label: "選挙ドットコム「佐賀県知事選挙」",
    url: "https://go2senkyo.com/local/senkyo/26018",
  },
  {
    label: "KBC「佐賀県知事選挙立候補者説明会に3陣営が出席」",
    url: "https://kbc.co.jp/news/article.php?id=18476747&ymd=2026-11-09",
  },
  {
    label:
      "佐賀新聞「現職の山口祥義氏、新人の吉田ゆかり氏が届け出 佐賀県知事選が告示」",
    url: "https://www.saga-s.co.jp/articles/-/1842661",
  },
  {
    label:
      "KBC「佐賀県知事選告示 現職と新人の2人が届け出 20日投開票」（Yahoo!ニュース）",
    url: "https://news.yahoo.co.jp/articles/a6b317ca3e5170104d713b6452f500e0ca80008f",
  },
];

/**
 * 開票結果（12月20日 23時25分確定）。
 * 数字は県選管の確定値と佐賀新聞の開票速報で照合したもの。得票率は公表値をそのまま載せる
 */
export const RESULT: ElectionResult = {
  electedId: "yamaguchi-yoshinori",
  confirmedAt: "2026-12-20T23:25:00+09:00",
  prefecture: {
    area: "佐賀県全体",
    electorate: 645_475,
    voters: 326_801,
    turnout: 50.63,
    invalidVotes: 1_700,
    candidates: [
      { candidateId: "yamaguchi-yoshinori", votes: 180_675, rate: 55.58 },
      { candidateId: "yoshida-yukari", votes: 144_424, rate: 44.42 },
    ],
  },
  municipalities: [
    {
      area: "唐津市",
      electorate: 92_758,
      voters: 43_557,
      turnout: 46.96,
      invalidVotes: 241,
      candidates: [
        { candidateId: "yamaguchi-yoshinori", votes: 23_006, rate: 53.11 },
        { candidateId: "yoshida-yukari", votes: 20_310, rate: 46.89 },
      ],
    },
  ],
  municipalityNote:
    "20市町のうち、吉田ゆかり氏が上回ったのは嬉野市と武雄市、山口祥義氏が上回ったのは残りの18市町でした。",
  sources: [
    {
      label: "佐賀県選挙管理委員会「投票結果（確定）」",
      url: "https://www.pref.saga.lg.jp/kiji003122225/index.html",
    },
    {
      label: "佐賀県選挙管理委員会「開票結果（確定）」",
      url: "https://www.pref.saga.lg.jp/kiji003122235/index.html",
    },
    {
      label: "佐賀新聞「佐賀県知事選 開票速報」",
      url: "https://www.saga-s.co.jp/feature/election/saga-governor",
    },
  ],
};
