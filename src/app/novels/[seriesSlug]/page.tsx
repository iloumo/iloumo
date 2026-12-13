import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Layers, Sparkles } from "lucide-react";
import { NovelMarkdown } from "@/components/NovelMarkdown";
import { NovelShell } from "@/components/NovelShell";
import {
  formatCharCount,
  getAllSeriesParams,
  getNovelSeries,
} from "@/lib/novels";

export function generateStaticParams() {
  return getAllSeriesParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ seriesSlug: string }>;
}): Promise<Metadata> {
  const { seriesSlug } = await params;
  const series = getNovelSeries(seriesSlug);
  if (!series) {
    return { title: "未找到作品 · 0 号基地" };
  }
  return {
    title: `《${series.title}》 · 小说作品页 · 0 号基地`,
    description: series.tagline,
  };
}

export default async function NovelSeriesPage({
  params,
}: {
  params: Promise<{ seriesSlug: string }>;
}) {
  const { seriesSlug } = await params;
  const series = getNovelSeries(seriesSlug);

  if (!series) {
    notFound();
  }

  const firstArc = series.arcs[0];
  const firstEpisode = firstArc?.episodes[0];

  return (
    <NovelShell
      breadcrumbs={[
        { label: "0 号基地", href: "/" },
        { label: "小说作品架", href: "/novels" },
        { label: series.title },
      ]}
    >
      {/* Series Hero */}
      <section className="relative mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl sm:p-8">
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#FF6B00]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-[#00E5FF]/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-200">
                <Sparkles className="h-3.5 w-3.5" />
                {series.status}
              </span>
              {series.genre.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-700 bg-slate-950/75 px-2.5 py-0.5 text-xs font-medium text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                《{series.title}》
              </h1>
              <p className="mt-1 font-mono text-xs text-slate-400 sm:text-sm">
                {series.subtitle ? `${series.subtitle} · ` : ""}
                {series.author}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              {series.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {firstArc && firstEpisode && (
                <Link
                  href={`/novels/${series.slug}/${firstArc.slug}/${firstEpisode.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF6B00] px-4 py-2.5 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-orange-400 sm:text-sm"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>开始阅读 · 第 1 集</span>
                </Link>
              )}

              {firstArc && (
                <Link
                  href={`/novels/${series.slug}/${firstArc.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-400/15 px-4 py-2.5 text-xs font-bold text-cyan-200 transition hover:bg-cyan-400/25 sm:text-sm"
                >
                  <Layers className="h-4 w-4" />
                  <span>查看《{firstArc.title}》目录</span>
                </Link>
              )}
            </div>
          </div>

          {/* Stats Box */}
          <div className="grid grid-cols-3 gap-2.5 lg:min-w-[290px]">
            <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 text-center">
              <div className="font-mono text-xl font-extrabold text-white">
                {series.arcs.length}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-400">篇章</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 text-center">
              <div className="font-mono text-xl font-extrabold text-[#FF6B00]">
                {series.totalEpisodes}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-400">总集数</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 text-center">
              <div className="font-mono text-lg font-extrabold text-[#00E5FF]">
                {formatCharCount(series.totalChars)}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-400">总字数</div>
            </div>
          </div>
        </div>
      </section>

      {/* Series Intro & Settings */}
      <section className="mb-8 rounded-2xl border border-slate-800/90 bg-slate-900/65 p-6 sm:p-7">
        <div className="mb-4 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-cyan-300">
          <span>SERIES OVERVIEW // 作品简介与设定</span>
        </div>
        <NovelMarkdown content={series.body} variant="summary" />
      </section>

      {/* Arcs List */}
      <section aria-label="篇章列表" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-white sm:text-xl">
            <Layers className="h-5 w-5 text-[#FF6B00]" />
            <span>篇章列表</span>
          </h2>
          <span className="font-mono text-xs text-slate-400">
            共 {series.arcs.length} 篇
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {series.arcs.map((arc) => {
            const firstEp = arc.episodes[0];
            return (
              <div
                key={arc.slug}
                className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-700/80 bg-slate-900/80 p-6 shadow-md transition hover:border-cyan-400/55 sm:flex-row sm:items-center"
              >
                <div className="max-w-3xl space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-[#FF6B00]/20 px-2 py-0.5 font-mono text-[11px] font-bold text-[#FF6B00]">
                      ARC {String(arc.order).padStart(2, "0")}
                    </span>
                    <span className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200">
                      {arc.status}
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      全 {arc.episodes.length} 集 · {formatCharCount(arc.totalChars)}
                    </span>
                  </div>

                  <Link
                    href={`/novels/${series.slug}/${arc.slug}`}
                    className="inline-block text-xl font-extrabold text-white transition hover:text-cyan-300"
                  >
                    {arc.title}
                    {arc.subtitle ? (
                      <span className="ml-2 font-mono text-xs font-normal text-slate-400">
                        {arc.subtitle}
                      </span>
                    ) : null}
                  </Link>

                  <p className="text-sm leading-relaxed text-slate-300">
                    {arc.tagline}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:flex-col sm:items-stretch">
                  <Link
                    href={`/novels/${series.slug}/${arc.slug}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FF6B00] px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-orange-400"
                  >
                    <span>打开篇章目录</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  {firstEp && (
                    <Link
                      href={`/novels/${series.slug}/${arc.slug}/${firstEp.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-200"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>直达第 1 集</span>
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </NovelShell>
  );
}
