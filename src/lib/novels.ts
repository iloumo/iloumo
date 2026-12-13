import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const NOVELS_DIR = path.join(process.cwd(), "content", "novels");

export interface NovelSection {
  id: string;
  title: string;
}

export interface NovelEpisodeSummary {
  slug: string;
  seriesSlug: string;
  arcSlug: string;
  episodeNumber: number;
  episodeLabel: string;
  paddedNumber: string;
  title: string;
  updatedAt: string;
  charCount: number;
  readingMinutes: number;
  sections: NovelSection[];
}

export interface NovelEpisode extends NovelEpisodeSummary {
  body: string;
}

export interface NovelArc {
  slug: string;
  seriesSlug: string;
  order: number;
  title: string;
  subtitle?: string;
  status: string;
  tagline: string;
  updatedAt: string;
  body: string;
  episodes: NovelEpisodeSummary[];
  totalChars: number;
}

export interface NovelSeries {
  slug: string;
  order: number;
  title: string;
  subtitle?: string;
  tagline: string;
  author: string;
  status: string;
  genre: string[];
  updatedAt: string;
  body: string;
  arcs: NovelArc[];
  totalEpisodes: number;
  totalChars: number;
}

function countChars(markdown: string): number {
  return markdown.replace(/\s+/g, "").length;
}

function estimateMinutes(charCount: number): number {
  return Math.max(1, Math.round(charCount / 450));
}

export function extractEpisodeSections(markdown: string): NovelSection[] {
  const sections: NovelSection[] = [];
  const lines = markdown.split(/\r?\n/);
  let index = 0;

  for (const line of lines) {
    const match = line.match(/^###\s+(.+)$/);
    if (match) {
      index += 1;
      sections.push({
        id: `section-${index}`,
        title: match[1].trim(),
      });
    }
  }

  return sections;
}

function readDirectoryNames(dirPath: string): string[] {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function loadEpisodesForArc(seriesSlug: string, arcSlug: string): NovelEpisode[] {
  const episodesDir = path.join(NOVELS_DIR, seriesSlug, "arcs", arcSlug, "episodes");
  if (!fs.existsSync(episodesDir)) return [];

  const fileNames = fs
    .readdirSync(episodesDir)
    .filter((name) => name.endsWith(".md"))
    .sort();

  const episodes: NovelEpisode[] = fileNames.map((fileName, idx) => {
    const fallbackSlug = fileName.replace(/\.md$/, "");
    const fullPath = path.join(episodesDir, fileName);
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);

    const body = content.trim();
    const episodeNumber = Number(data.episodeNumber ?? idx + 1);
    const charCount = countChars(body);

    return {
      slug: String(data.slug ?? fallbackSlug),
      seriesSlug,
      arcSlug,
      episodeNumber,
      episodeLabel: String(data.episodeLabel ?? `第${episodeNumber}集`),
      paddedNumber: String(episodeNumber).padStart(2, "0"),
      title: String(data.title ?? fallbackSlug),
      updatedAt: String(data.updatedAt ?? ""),
      charCount,
      readingMinutes: estimateMinutes(charCount),
      sections: extractEpisodeSections(body),
      body,
    };
  });

  return episodes.sort((a, b) => a.episodeNumber - b.episodeNumber);
}

function toEpisodeSummary(ep: NovelEpisode): NovelEpisodeSummary {
  return {
    slug: ep.slug,
    seriesSlug: ep.seriesSlug,
    arcSlug: ep.arcSlug,
    episodeNumber: ep.episodeNumber,
    episodeLabel: ep.episodeLabel,
    paddedNumber: ep.paddedNumber,
    title: ep.title,
    updatedAt: ep.updatedAt,
    charCount: ep.charCount,
    readingMinutes: ep.readingMinutes,
    sections: ep.sections,
  };
}

function loadArcsForSeries(seriesSlug: string): NovelArc[] {
  const arcsDir = path.join(NOVELS_DIR, seriesSlug, "arcs");
  const arcSlugs = readDirectoryNames(arcsDir);

  const arcs: NovelArc[] = [];
  for (const arcSlug of arcSlugs) {
    const arcFile = path.join(arcsDir, arcSlug, "arc.md");
    if (!fs.existsSync(arcFile)) continue;

    const raw = fs.readFileSync(arcFile, "utf8");
    const { data, content } = matter(raw);
    const fullEpisodes = loadEpisodesForArc(seriesSlug, arcSlug);
    const episodes = fullEpisodes.map(toEpisodeSummary);
    const totalChars = episodes.reduce((sum, ep) => sum + ep.charCount, 0);

    arcs.push({
      slug: String(data.slug ?? arcSlug),
      seriesSlug,
      order: Number(data.order ?? 999),
      title: String(data.title ?? arcSlug),
      subtitle: data.subtitle ? String(data.subtitle) : undefined,
      status: String(data.status ?? "连载中"),
      tagline: String(data.tagline ?? ""),
      updatedAt: String(data.updatedAt ?? ""),
      body: content.trim(),
      episodes,
      totalChars,
    });
  }

  return arcs.sort((a, b) => a.order - b.order);
}

export function getAllNovelSeries(): NovelSeries[] {
  const seriesSlugs = readDirectoryNames(NOVELS_DIR);
  const seriesList: NovelSeries[] = [];

  for (const seriesSlug of seriesSlugs) {
    const seriesFile = path.join(NOVELS_DIR, seriesSlug, "series.md");
    if (!fs.existsSync(seriesFile)) continue;

    const raw = fs.readFileSync(seriesFile, "utf8");
    const { data, content } = matter(raw);
    const arcs = loadArcsForSeries(seriesSlug);
    const totalEpisodes = arcs.reduce((sum, arc) => sum + arc.episodes.length, 0);
    const totalChars = arcs.reduce((sum, arc) => sum + arc.totalChars, 0);
    const genre = Array.isArray(data.genre)
      ? data.genre.map((item) => String(item))
      : [];

    seriesList.push({
      slug: String(data.slug ?? seriesSlug),
      order: Number(data.order ?? 999),
      title: String(data.title ?? seriesSlug),
      subtitle: data.subtitle ? String(data.subtitle) : undefined,
      tagline: String(data.tagline ?? ""),
      author: String(data.author ?? "0 号基地指挥官"),
      status: String(data.status ?? "连载中"),
      genre,
      updatedAt: String(data.updatedAt ?? ""),
      body: content.trim(),
      arcs,
      totalEpisodes,
      totalChars,
    });
  }

  return seriesList.sort((a, b) => a.order - b.order);
}

export function getNovelSeries(seriesSlug: string): NovelSeries | null {
  return getAllNovelSeries().find((series) => series.slug === seriesSlug) ?? null;
}

export function getNovelArc(
  seriesSlug: string,
  arcSlug: string,
): { series: NovelSeries; arc: NovelArc } | null {
  const series = getNovelSeries(seriesSlug);
  if (!series) return null;
  const arc = series.arcs.find((item) => item.slug === arcSlug);
  if (!arc) return null;
  return { series, arc };
}

export function getNovelEpisode(
  seriesSlug: string,
  arcSlug: string,
  episodeSlug: string,
): {
  series: NovelSeries;
  arc: NovelArc;
  episode: NovelEpisode;
  prevEpisode: NovelEpisodeSummary | null;
  nextEpisode: NovelEpisodeSummary | null;
} | null {
  const foundArc = getNovelArc(seriesSlug, arcSlug);
  if (!foundArc) return null;

  const fullEpisodes = loadEpisodesForArc(seriesSlug, arcSlug);
  const currentIndex = fullEpisodes.findIndex((ep) => ep.slug === episodeSlug);
  if (currentIndex === -1) return null;

  const episode = fullEpisodes[currentIndex];
  const prevEpisode =
    currentIndex > 0 ? toEpisodeSummary(fullEpisodes[currentIndex - 1]) : null;
  const nextEpisode =
    currentIndex < fullEpisodes.length - 1
      ? toEpisodeSummary(fullEpisodes[currentIndex + 1])
      : null;

  return {
    series: foundArc.series,
    arc: foundArc.arc,
    episode,
    prevEpisode,
    nextEpisode,
  };
}

export function getAllSeriesParams(): Array<{ seriesSlug: string }> {
  return getAllNovelSeries().map((series) => ({ seriesSlug: series.slug }));
}

export function getAllArcParams(): Array<{ seriesSlug: string; arcSlug: string }> {
  const params: Array<{ seriesSlug: string; arcSlug: string }> = [];
  for (const series of getAllNovelSeries()) {
    for (const arc of series.arcs) {
      params.push({ seriesSlug: series.slug, arcSlug: arc.slug });
    }
  }
  return params;
}

export function getAllEpisodeParams(): Array<{
  seriesSlug: string;
  arcSlug: string;
  episodeSlug: string;
}> {
  const params: Array<{
    seriesSlug: string;
    arcSlug: string;
    episodeSlug: string;
  }> = [];
  for (const series of getAllNovelSeries()) {
    for (const arc of series.arcs) {
      for (const ep of arc.episodes) {
        params.push({
          seriesSlug: series.slug,
          arcSlug: arc.slug,
          episodeSlug: ep.slug,
        });
      }
    }
  }
  return params;
}

export function formatCharCount(chars: number): string {
  if (chars >= 10000) {
    return `${(chars / 10000).toFixed(1)} 万字`;
  }
  return `${chars.toLocaleString("zh-CN")} 字`;
}
