import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  FileText,
  ListOrdered,
} from "lucide-react";
import { EpisodeReaderClient } from "@/components/EpisodeReaderClient";
import { NovelMarkdown } from "@/components/NovelMarkdown";
import { NovelShell } from "@/components/NovelShell";
import {
  formatCharCount,
  getAllEpisodeParams,
  getNovelEpisode,
  type NovelEpisodeSummary,
} from "@/lib/novels";

export function generateStaticParams() {
  return getAllEpisodeParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    seriesSlug: string;
    arcSlug: string;
    episodeSlug: string;
  }>;
}): Promise<Metadata> {
  const { seriesSlug, arcSlug, episodeSlug } = await params;
  const result = getNovelEpisode(seriesSlug, arcSlug, episodeSlug);
  if (!result) {
    return { title: "未找到分集 · 0 号基地" };
  }
  const { series, arc, episode } = result;
  return {
    title: `${episode.episodeLabel}：${episode.title} · ${arc.title} · 《${series.title}》`,
    description: `《${series.title}》${arc.title} ${episode.episodeLabel}：${episode.title}（约 ${episode.charCount} 字）`,
  };
}

function EpisodeNavBar({
  seriesSlug,
  arcSlug,
  prevEpisode,
  nextEpisode,
}: {
  seriesSlug: string;
  arcSlug: string;
  prevEpisode: NovelEpisodeSummary | null;
  nextEpisode: NovelEpisodeSummary | null;
}) {
  const arcHref = `/novels/${seriesSlug}/${arcSlug}`;

  return (
    <nav
      aria-label="分集切换导航"
      className="grid grid-cols-1 gap-3 sm:grid-cols-3"
    >
      {/* Previous Episode */}
      {prevEpisode ? (
        <Link
          href={`${arcHref}/${prevEpisode.slug}`}
          className="group flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-left transition hover:border-cyan-400/60 hover:bg-slate-900"
        >
          <ArrowLeft className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:-translate-x-0.5 group-hover:text-cyan-300" />
          <div className="min-w-0">
            <div className="font-mono text-[11px] text-slate-400">上一集</div>
            <div className="truncate text-xs font-bold text-slate-100 group-hover:text-cyan-200 sm:text-sm">
              {prevEpisode.episodeLabel}：{prevEpisode.title}
            </div>
          </div>
        </Link>
      ) : (
        <div className="flex items-center gap-2.5 rounded-xl border border-slate-800/60 bg-slate-950/40 px-4 py-3 text-slate-600">
          <ArrowLeft className="h-4 w-4 shrink-0" />
          <div className="text-xs font-medium">已是本篇第 1 集</div>
        </div>
      )}

      {/* Back to Arc TOC */}
      <Link
        href={arcHref}
        className="flex items-center justify-center gap-2 rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-xs font-bold text-amber-200 transition hover:bg-amber-500/20 sm:text-sm"
      >
        <ListOrdered className="h-4 w-4" />
        <span>回目录</span>
      </Link>

      {/* Next Episode */}
      {nextEpisode ? (
        <Link
          href={`${arcHref}/${nextEpisode.slug}`}
          className="group flex items-center justify-end gap-2.5 rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-right transition hover:border-[#FF6B00]/65 hover:bg-slate-900"
        >
          <div className="min-w-0">
            <div className="font-mono text-[11px] text-slate-400">下一集</div>
            <div className="truncate text-xs font-bold text-slate-100 group-hover:text-orange-200 sm:text-sm">
              {nextEpisode.episodeLabel}：{nextEpisode.title}
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#FF6B00]" />
        </Link>
      ) : (
        <div className="flex items-center justify-end gap-2.5 rounded-xl border border-slate-800/60 bg-slate-950/40 px-4 py-3 text-slate-600">
          <div className="text-xs font-medium">已是本篇最终集</div>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </div>
      )}
    </nav>
  );
}

export default async function NovelEpisodePage({
  params,
}: {
  params: Promise<{
    seriesSlug: string;
    arcSlug: string;
    episodeSlug: string;
  }>;
}) {
  const { seriesSlug, arcSlug, episodeSlug } = await params;
  const result = getNovelEpisode(seriesSlug, arcSlug, episodeSlug);

  if (!result) {
    notFound();
  }

  const { series, arc, episode, prevEpisode, nextEpisode } = result;

  return (
    <NovelShell
      breadcrumbs={[
        { label: "0 号基地", href: "/" },
        { label: "小说作品架", href: "/novels" },
        { label: series.title, href: `/novels/${series.slug}` },
        { label: arc.title, href: `/novels/${series.slug}/${arc.slug}` },
        { label: `${episode.episodeLabel}：${episode.title}` },
      ]}
    >
      <div className="mx-auto max-w-3xl">
        {/* Episode Header */}
        <header className="mb-6 space-y-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#FF6B00]/20 px-2 py-0.5 font-mono text-xs font-bold text-[#FF6B00]">
              EP {episode.paddedNumber} / {String(arc.episodes.length).padStart(2, "0")}
            </span>
            <Link
              href={`/novels/${series.slug}/${arc.slug}`}
              className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
            >
              《{series.title}》· {arc.title}
            </Link>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {episode.episodeLabel}：{episode.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-[#00E5FF]" />
              {formatCharCount(episode.charCount)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-emerald-400" />
              预计阅读 {episode.readingMinutes} 分钟
            </span>
            <span>共 {episode.sections.length} 个小节</span>
          </div>
        </header>

        {/* Top Episode Navigation */}
        <div className="mb-6">
          <EpisodeNavBar
            seriesSlug={series.slug}
            arcSlug={arc.slug}
            prevEpisode={prevEpisode}
            nextEpisode={nextEpisode}
          />
        </div>

        {/* Reading Surface with Font Size & Scene Outline Controls */}
        <EpisodeReaderClient sections={episode.sections}>
          <NovelMarkdown content={episode.body} variant="prose" />
        </EpisodeReaderClient>

        {/* Bottom Episode Navigation */}
        <div className="mt-8">
          <EpisodeNavBar
            seriesSlug={series.slug}
            arcSlug={arc.slug}
            prevEpisode={prevEpisode}
            nextEpisode={nextEpisode}
          />
        </div>
      </div>
    </NovelShell>
  );
}
