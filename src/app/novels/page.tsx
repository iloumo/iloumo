import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Layers, Sparkles } from "lucide-react";
import { NovelShell } from "@/components/NovelShell";
import { formatCharCount, getAllNovelSeries } from "@/lib/novels";

export const metadata: Metadata = {
  title: "小说作品架 · 0 号基地 BaseZero",
  description:
    "0 号基地原创与共创长篇小说专区，按作品、篇章、分集独立归档，不与实验和棋局短卡片混杂。",
};

export default function NovelsShelfPage() {
  const seriesList = getAllNovelSeries();

  return (
    <NovelShell
      breadcrumbs={[
        { label: "0 号基地", href: "/" },
        { label: "小说作品架" },
      ]}
    >
      {/* Shelf Header */}
      <section className="relative mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/75 p-6 shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-56 rounded-full bg-[#00E5FF]/10 blur-3xl" />

        <div className="relative max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-amber-200">
            <BookOpen className="h-3.5 w-3.5" />
            <span>FICTION SHELF // 独立长篇作品区</span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            小说作品架
          </h1>

          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            这里专门收录长篇原创与 AI 共创小说，和首页的实验、棋局、行动任务卡片分开存放。每部作品都按照
            <span className="font-semibold text-cyan-200">
              {" "}作品 → 篇章 → 分集 → 集内小节{" "}
            </span>
            的层级整理，方便从头连读或随时续更。
          </p>
        </div>
      </section>

      {/* Series Grid */}
      {seriesList.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-10 text-center text-sm text-slate-400">
          作品架目前还没有收录小说。
        </div>
      ) : (
        <section aria-label="作品列表" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {seriesList.map((series) => {
            const firstArc = series.arcs[0];
            const firstEpisode = firstArc?.episodes[0];

            return (
              <div
                key={series.slug}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900/80 p-6 shadow-lg transition hover:border-cyan-400/60"
              >
                <div className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-[#FF6B00]/10 blur-3xl transition group-hover:bg-[#00E5FF]/15" />

                <div className="relative space-y-4">
                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
                      <Sparkles className="h-3 w-3" />
                      {series.status}
                    </span>
                    {series.genre.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-700 bg-slate-950/70 px-2.5 py-0.5 text-[11px] font-medium text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <div>
                    <Link
                      href={`/novels/${series.slug}`}
                      className="inline-block text-xl font-extrabold tracking-tight text-white transition hover:text-cyan-300 sm:text-2xl"
                    >
                      《{series.title}》
                    </Link>
                    {series.subtitle && (
                      <p className="mt-0.5 font-mono text-xs text-slate-400">
                        {series.subtitle} · {series.author}
                      </p>
                    )}
                  </div>

                  {/* Tagline */}
                  <p className="text-sm leading-relaxed text-slate-300">
                    {series.tagline}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-center">
                      <div className="font-mono text-base font-extrabold text-white">
                        {series.arcs.length}
                      </div>
                      <div className="text-[11px] text-slate-400">收录篇章</div>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-center">
                      <div className="font-mono text-base font-extrabold text-[#FF6B00]">
                        {series.totalEpisodes} 集
                      </div>
                      <div className="text-[11px] text-slate-400">分集数量</div>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-center">
                      <div className="font-mono text-base font-extrabold text-[#00E5FF]">
                        {formatCharCount(series.totalChars)}
                      </div>
                      <div className="text-[11px] text-slate-400">总字数</div>
                    </div>
                  </div>

                  {/* Arc Preview Pills */}
                  {series.arcs.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <Layers className="h-3.5 w-3.5 text-cyan-300" />
                        <span>当前篇章：</span>
                      </span>
                      {series.arcs.map((arc) => (
                        <Link
                          key={arc.slug}
                          href={`/novels/${series.slug}/${arc.slug}`}
                          className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
                        >
                          {arc.title}（全 {arc.episodes.length} 集）
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="relative mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-4">
                  <Link
                    href={`/novels/${series.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF6B00] px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-orange-400"
                  >
                    <span>进入作品页</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  {firstArc && firstEpisode && (
                    <Link
                      href={`/novels/${series.slug}/${firstArc.slug}/${firstEpisode.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-400/15 px-4 py-2 text-xs font-bold text-cyan-200 transition hover:bg-cyan-400/25"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>从第 1 集开始读</span>
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </section>
      )}
    </NovelShell>
  );
}
