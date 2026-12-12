import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type {
  BaseCard,
  CardArtworkKey,
  CardCategory,
  CardSection,
  CardSize,
  CardTemplate,
  CardWidgetKey,
} from "./types";

const CARDS_DIR = path.join(process.cwd(), "content", "cards");

function normalizeSections(value: unknown): CardSection[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (item): item is { label?: unknown; text?: unknown } =>
        typeof item === "object" && item !== null,
    )
    .map((item) => ({
      label: String(item.label ?? ""),
      text: String(item.text ?? ""),
    }));
}

function normalizeStringList(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  return value.map((item) => String(item));
}

export function getAllCards(): BaseCard[] {
  if (!fs.existsSync(CARDS_DIR)) return [];

  const fileNames = fs
    .readdirSync(CARDS_DIR)
    .filter((name) => name.endsWith(".md"))
    .sort();

  const cards: BaseCard[] = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, "");
    const fullPath = path.join(CARDS_DIR, fileName);
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);

    return {
      slug,
      order: Number(data.order ?? 999),
      size: (data.size as CardSize) ?? "1x1",
      category: (data.category as CardCategory) ?? "real-lab",
      template: (data.template as CardTemplate) ?? "A",
      artwork: (data.artwork as CardArtworkKey) ?? "recon-map",
      widget: data.widget ? (data.widget as CardWidgetKey) : undefined,
      questCode: data.questCode ? String(data.questCode) : undefined,
      date: String(data.date ?? "2026-12-01"),
      badgeZh: String(data.badgeZh ?? ""),
      badgeEn: String(data.badgeEn ?? ""),
      titleZh: String(data.titleZh ?? slug),
      titleEn: String(data.titleEn ?? slug),
      hookZh: String(data.hookZh ?? ""),
      hookEn: String(data.hookEn ?? ""),
      sectionsZh: normalizeSections(data.sectionsZh),
      sectionsEn: normalizeSections(data.sectionsEn),
      englishSpark: data.englishSpark ? String(data.englishSpark) : undefined,
      coolTranslation: data.coolTranslation
        ? String(data.coolTranslation)
        : undefined,
      rulesZh: normalizeStringList(data.rulesZh),
      rulesEn: normalizeStringList(data.rulesEn),
      rewardZh: data.rewardZh ? String(data.rewardZh) : undefined,
      rewardEn: data.rewardEn ? String(data.rewardEn) : undefined,
      body: content.trim(),
    };
  });

  return cards.sort((a, b) => a.order - b.order);
}
