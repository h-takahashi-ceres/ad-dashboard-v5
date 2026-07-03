// 静的モックデータ（すべてプレーンなJavaScriptオブジェクト。ロジックなし）

export const teamSummary = {
  totalCost: 12500000,
  totalCv: 2650,
  avgCpa: 4717,
  overCpaCount: 2,
  activeProjectCount: 6,
  yesterdayCost: 410000,
  yesterdayCv: 88,
  yesterdayCpa: 4659,
};

export const projects = [
  {
    id: "p1",
    name: "ABCコスメ 新規獲得キャンペーン",
    owner: "佐藤 花子",
    media: ["Meta", "TikTok"],
    adtr: "ADTR-00231",
    targetCpa: 4500,
    targetCost: 3000000,
    targetCv: 650,
    actualCost: 2100000,
    consumptionRate: 70.0,
    forecast: 3150000,
    cv: 480,
    cpa: 4375,
    over: false,
    status: "進行中",
  },
  {
    id: "p2",
    name: "フィットネスアプリ DL訴求",
    owner: "鈴木 一郎",
    media: ["Meta", "SmartNews", "Taboola"],
    adtr: "ADTR-00198",
    targetCpa: 2800,
    targetCost: 1800000,
    targetCv: 640,
    actualCost: 1750000,
    consumptionRate: 97.2,
    forecast: 1820000,
    cv: 380,
    cpa: 4605,
    over: true,
    status: "進行中",
  },
  {
    id: "p3",
    name: "オンライン英会話 無料体験",
    owner: "山田 次郎",
    media: ["TikTok", "Popin", "Outbrain"],
    adtr: "ADTR-00265",
    targetCpa: 6000,
    targetCost: 2200000,
    targetCv: 366,
    actualCost: 1400000,
    consumptionRate: 63.6,
    forecast: 2250000,
    cv: 210,
    cpa: 6666,
    over: true,
    status: "進行中",
  },
  {
    id: "p4",
    name: "不動産投資セミナー集客",
    owner: "佐藤 花子",
    media: ["Meta", "Taboola"],
    adtr: "ADTR-00301",
    targetCpa: 9000,
    targetCost: 1500000,
    targetCv: 166,
    actualCost: 980000,
    consumptionRate: 65.3,
    forecast: 1520000,
    cv: 95,
    cpa: 8888,
    over: false,
    status: "進行中",
  },
  {
    id: "p5",
    name: "転職エージェント 登録訴求",
    owner: "鈴木 一郎",
    media: ["Meta", "TikTok", "SmartNews"],
    adtr: "ADTR-00312",
    targetCpa: 5500,
    targetCost: 2600000,
    targetCv: 472,
    actualCost: 1980000,
    consumptionRate: 76.2,
    forecast: 2610000,
    cv: 401,
    cpa: 4938,
    over: false,
    status: "進行中",
  },
  {
    id: "p6",
    name: "サプリ定期購入 LTV訴求",
    owner: "山田 次郎",
    media: ["Meta", "Outbrain"],
    adtr: "ADTR-00287",
    targetCpa: 3800,
    targetCost: 980000,
    targetCv: 258,
    actualCost: 610000,
    consumptionRate: 62.2,
    forecast: 990000,
    cv: 149,
    cpa: 4094,
    over: true,
    status: "停止中",
  },
];

export const alertProjects = projects.filter(
  (p) => p.over || p.consumptionRate > 95
);

export const dailyCost = [
  { date: "6/26", cost: 380000 },
  { date: "6/27", cost: 410000 },
  { date: "6/28", cost: 395000 },
  { date: "6/29", cost: 420000 },
  { date: "6/30", cost: 405000 },
  { date: "7/1", cost: 430000 },
  { date: "7/2", cost: 410000 },
];

export const campaigns = [
  { id: "c1", name: "【Meta】ABCコスメ 通常配信 #1", media: "Meta", cost: 520000, cpa: 4200, ctr: 1.8, cvr: 3.2, cv: 124 },
  { id: "c2", name: "【TikTok】ABCコスメ 通常配信 #1", media: "TikTok", cost: 380000, cpa: 4600, ctr: 2.1, cvr: 2.8, cv: 82 },
  { id: "c3", name: "【Meta】ABCコスメ リターゲ #1", media: "Meta", cost: 210000, cpa: 3900, ctr: 2.4, cvr: 4.1, cv: 53 },
  { id: "c4", name: "【TikTok】ABCコスメ 興味関心 #2", media: "TikTok", cost: 165000, cpa: 5100, ctr: 1.6, cvr: 2.2, cv: 32 },
];

export const adSets = [
  { id: "as1", name: "広告セット_興味関心_1", media: "Meta", cost: 180000, cpa: 4100, ctr: 1.9, cvr: 3.4, cv: 44 },
  { id: "as2", name: "広告セット_類似オーディエンス_1", media: "Meta", cost: 220000, cpa: 3900, ctr: 2.2, cvr: 3.8, cv: 56 },
  { id: "as3", name: "広告セット_リターゲ_1", media: "TikTok", cost: 95000, cpa: 5200, ctr: 1.5, cvr: 2.0, cv: 18 },
];

export const ads = [
  { id: "ad1", name: "クリエイティブ_A_訴求1", media: "Meta", thumbnail: "https://picsum.photos/seed/ad1/100/100", cost: 88000, cpa: 3600, ctr: 2.3, cvr: 4.0, cv: 24 },
  { id: "ad2", name: "クリエイティブ_B_訴求2", media: "Meta", thumbnail: "https://picsum.photos/seed/ad2/100/100", cost: 76000, cpa: 3900, ctr: 2.1, cvr: 3.6, cv: 19 },
  { id: "ad3", name: "クリエイティブ_C_訴求3", media: "TikTok", thumbnail: "https://picsum.photos/seed/ad3/100/100", cost: 65000, cpa: 4200, ctr: 1.9, cvr: 3.1, cv: 15 },
  { id: "ad4", name: "クリエイティブ_D_訴求4", media: "TikTok", thumbnail: "https://picsum.photos/seed/ad4/100/100", cost: 54000, cpa: 4800, ctr: 1.6, cvr: 2.6, cv: 11 },
  { id: "ad5", name: "クリエイティブ_E_訴求5", media: "Meta", thumbnail: "https://picsum.photos/seed/ad5/100/100", cost: 42000, cpa: 5200, ctr: 1.4, cvr: 2.2, cv: 8 },
];

export const creatives = [
  { id: "cr1", name: "creative_001", project: "ABCコスメ", media: "Meta", type: "画像", size: "1080x1080", cost: 320000, ctr: 2.1, cvr: 3.4, cpa: 3900, frequency: 2.1, thumbnail: "https://picsum.photos/seed/cr1/300/300" },
  { id: "cr2", name: "creative_002", project: "フィットネスアプリ", media: "TikTok", type: "動画", size: "1080x1920", cost: 280000, ctr: 3.2, cvr: 2.1, cpa: 5200, frequency: 1.8, thumbnail: "https://picsum.photos/seed/cr2/300/300" },
  { id: "cr3", name: "creative_003", project: "オンライン英会話", media: "Popin", type: "画像", size: "1200x628", cost: 150000, ctr: 1.4, cvr: 1.8, cpa: 7200, frequency: 2.6, thumbnail: "https://picsum.photos/seed/cr3/300/300" },
  { id: "cr4", name: "creative_004", project: "不動産投資セミナー", media: "Meta", type: "動画", size: "1080x1080", cost: 410000, ctr: 2.8, cvr: 4.2, cpa: 3600, frequency: 1.5, thumbnail: "https://picsum.photos/seed/cr4/300/300" },
  { id: "cr5", name: "creative_005", project: "ABCコスメ", media: "TikTok", type: "画像", size: "1080x1920", cost: 190000, ctr: 1.9, cvr: 2.6, cpa: 4800, frequency: 2.3, thumbnail: "https://picsum.photos/seed/cr5/300/300" },
  { id: "cr6", name: "creative_006", project: "フィットネスアプリ", media: "Taboola", type: "画像", size: "1200x628", cost: 95000, ctr: 1.1, cvr: 1.5, cpa: 8100, frequency: 3.1, thumbnail: "https://picsum.photos/seed/cr6/300/300" },
  { id: "cr7", name: "creative_007", project: "転職エージェント", media: "Meta", type: "動画", size: "1080x1080", cost: 260000, ctr: 2.5, cvr: 3.1, cpa: 4300, frequency: 1.9, thumbnail: "https://picsum.photos/seed/cr7/300/300" },
  { id: "cr8", name: "creative_008", project: "サプリ定期購入", media: "Outbrain", type: "画像", size: "1200x628", cost: 72000, ctr: 0.9, cvr: 1.2, cpa: 9400, frequency: 3.4, thumbnail: "https://picsum.photos/seed/cr8/300/300" },
];

export const creativeRequestColumns = [
  {
    status: "未着手",
    items: [
      { id: "r1", project: "ABCコスメ", media: "Meta", owner: "佐藤 花子", desiredDate: "7/8", budget: 15000 },
      { id: "r2", project: "フィットネスアプリ", media: "SmartNews", owner: "鈴木 一郎", desiredDate: "7/10", budget: 10000 },
    ],
  },
  {
    status: "制作中",
    items: [
      { id: "r3", project: "オンライン英会話", media: "TikTok", owner: "山田 次郎", desiredDate: "7/6", budget: 20000 },
    ],
  },
  {
    status: "レビュー中",
    items: [
      { id: "r4", project: "不動産投資セミナー", media: "Meta", owner: "佐藤 花子", desiredDate: "7/5", budget: 12000 },
    ],
  },
  {
    status: "入稿待ち",
    items: [
      { id: "r5", project: "ABCコスメ", media: "TikTok", owner: "佐藤 花子", desiredDate: "7/4", budget: 18000 },
      { id: "r6", project: "フィットネスアプリ", media: "Meta", owner: "鈴木 一郎", desiredDate: "7/4", budget: 9000 },
    ],
  },
  {
    status: "完了",
    items: [
      { id: "r7", project: "オンライン英会話", media: "Popin", owner: "山田 次郎", desiredDate: "7/1", budget: 14000 },
    ],
  },
];

export const users = [
  { id: "u1", name: "田中 太郎", email: "tanaka@agency.co.jp", role: "管理者" },
  { id: "u2", name: "佐藤 花子", email: "sato@agency.co.jp", role: "運用者" },
  { id: "u3", name: "鈴木 一郎", email: "suzuki@agency.co.jp", role: "運用者" },
  { id: "u4", name: "山田 次郎", email: "yamada@agency.co.jp", role: "運用者" },
  { id: "u5", name: "クライアント様", email: "client@brand.co.jp", role: "クライアント" },
];

export const mediaList = ["Meta", "TikTok", "SmartNews", "Popin", "Taboola", "Outbrain"];

export const roleScope = {
  管理者: "全案件・全機能を閲覧・編集可能",
  運用者: "担当案件のKPI・クリエイティブ分析・入稿依頼を閲覧・編集可能",
  クライアント: "自社案件のKPI・クリエイティブ分析のみ閲覧可能（編集不可）",
};
