export type CardCategory =
  | "real-lab"
  | "maker-chess"
  | "tactics-lore"
  | "step-out";

export type CardSize = "2x2" | "2x1" | "1x1";

export type CardTemplate = "A" | "B" | "C" | "D";

export type CardArtworkKey =
  | "recon-map"
  | "heracles-myth"
  | "chess-endgame"
  | "air-car"
  | "tank-armor"
  | "east-wind"
  | "reaction-radar"
  | "jump-rope";

export type CardWidgetKey = "reaction-game" | "chess-endgame";

export interface CardSection {
  label: string;
  text: string;
}

export interface BaseCard {
  slug: string;
  order: number;
  size: CardSize;
  category: CardCategory;
  template: CardTemplate;
  artwork: CardArtworkKey;
  widget?: CardWidgetKey;
  questCode?: string;
  date: string;
  badgeZh: string;
  badgeEn: string;
  titleZh: string;
  titleEn: string;
  hookZh: string;
  hookEn: string;
  sectionsZh: CardSection[];
  sectionsEn: CardSection[];
  englishSpark?: string;
  coolTranslation?: string;
  rulesZh?: string[];
  rulesEn?: string[];
  rewardZh?: string;
  rewardEn?: string;
  body: string;
}

export interface CategoryMeta {
  id: CardCategory;
  code: string;
  labelZh: string;
  labelEn: string;
  emoji: string;
  accentHex: string;
  pillClass: string;
  badgeClass: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "real-lab",
    code: "Real Lab",
    labelZh: "现实实验室",
    labelEn: "Real Lab",
    emoji: "🧪",
    accentHex: "#00E5FF",
    pillClass: "border-cyan-400/40 bg-cyan-400/15 text-cyan-200",
    badgeClass: "bg-cyan-400/20 text-cyan-200 border-cyan-300/40",
  },
  {
    id: "maker-chess",
    code: "Maker & Chess",
    labelZh: "创造与棋局",
    labelEn: "Maker & Chess",
    emoji: "🎮",
    accentHex: "#FF6B00",
    pillClass: "border-orange-400/40 bg-orange-500/15 text-orange-200",
    badgeClass: "bg-orange-500/25 text-orange-200 border-orange-400/45",
  },
  {
    id: "tactics-lore",
    code: "Tactics & Lore",
    labelZh: "战术与神话",
    labelEn: "Tactics & Lore",
    emoji: "⚔️",
    accentHex: "#F59E0B",
    pillClass: "border-amber-400/40 bg-amber-500/15 text-amber-200",
    badgeClass: "bg-amber-500/25 text-amber-200 border-amber-400/45",
  },
  {
    id: "step-out",
    code: "Step Out",
    labelZh: "行动召集令",
    labelEn: "Step Out",
    emoji: "🏃",
    accentHex: "#34D399",
    pillClass: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
    badgeClass: "bg-emerald-500/25 text-emerald-200 border-emerald-400/45",
  },
];

export const CATEGORY_MAP: Record<CardCategory, CategoryMeta> = {
  "real-lab": CATEGORIES[0],
  "maker-chess": CATEGORIES[1],
  "tactics-lore": CATEGORIES[2],
  "step-out": CATEGORIES[3],
};
