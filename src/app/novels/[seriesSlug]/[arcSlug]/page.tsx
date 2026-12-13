import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Clock, FileText, Layers } from "lucide-react";
import { NovelMarkdown } from "@/components/NovelMarkdown";
import { NovelShell } from "@/components/NovelShell";
import {
  formatCharCount,
  getAllArcParams,
  getNovelArc,
} from "@/lib/novels";

export function generateStaticParams() {
  return getAllArcParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ seriesSlug: string; arcSlug: string }>;
}): Promise<Metadata> {
  const { seriesSlug, arcSlug } = await params;
  const result = getNovelArc(seriesSlug, arcSlug);
  if (!result) {
    return { title: "未找到篇章 · 0 号基地" };
  }
  return {
    title: `${result.arc.title} · 《${result.series.title}》 · 0 号基地`,
    description: result.arc.tagline,
  };
}

export default async function NovelArcPage({
  params,
}: {
  params: Promise<{ seriesSlug: string; arcSlug: string }>;
}) {
  const { seriesSlug, arcSlug } = await params;
  const result = getNovelArc(seriesSlug, arcSlug);

  if (!result) {
    notFound();
  }

  const { series, arc } = result;
  const firstEpisode = arc.episodes[0];
  const totalMinutes = arc.episodes.reduce(
    (sum, ep) => sum + ep.readingMinutes,
    0,
  );

  return (
    <NovelShell
      breadcrumbs={[
        { label: "0 号基地", href: "/" },
        { label: "小说作品架", href: "/novels" },
        { label: series.title, href: `/novels/${series.slug}` },
        { label: arc.title },
      ]}
    >
      {/* Arc Header */}
      <section className="relative mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl sm:p-8">
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#00E5FF]/12 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-56 rounded-full bg-[#FF6B00]/12 blur-3xl" />

        <div className="relative space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#FF6B00]/20 px-2 py-0.5 font-mono text-[11px] font-bold text-[#FF6B00]">
              ARC {String(arc.order).padStart(2, "0")}
            </span>
            <span className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-0.5 text-xs font-semibold text-cyan-200">
              {arc.status}
            </span>
            <span className="font-mono text-xs text-slate-400">
              《{series.title}》
            </span>
          </div>

          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              {arc.title}
            </h1>
            {arc.subtitle && (
              <p className="mt-1 font-mono text-xs text-slate-400 sm:text-sm">
                {arc.subtitle}
              </p>
            )}
          </div>

          <div className="max-w-3xl">
            <NovelMarkdown content={arc.body} variant="summary" />
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950/75 px-3 py-1.5 font-mono">
              <Layers className="h-3.5 w-3.5 text-[#FF6B00]" />
              全 {arc.episodes.length} 集
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950/75 px-3 py-1.5 font-mono">
              <FileText className="h-3.5 w-3.5 text-[#00E5FF]" />
              {formatCharCount(arc.totalChars)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950/75 px-3 py-1.5 font-mono">
              <Clock className="h-3.5 w-3.5 text-emerald-400" />
              全篇约 {totalMinutes} 分钟
            </span>
          </div>

          {firstEpisode && (
            <div className="pt-1">
              <Link
                href={`/novels/${series.slug}/${arc.slug}/${firstEpisode.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B00] px-4 py-2.5 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-orange-400 sm:text-sm"
              >
                <BookOpen className="h-4 w-4" />
                <span>
                  从第 1 集开始阅读：{firstEpisode.title}
                </span>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Ordered 15-Episode Directory */}
      <section aria-label="分集目录" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-white sm:text-xl">
            分集目录（01 — {String(arc.episodes.length).padStart(2, "0")}）
          </h2>
          <Link
            href={`/novels/${series.slug}`}
            className="text-xs font-semibold text-cyan-300 transition hover:text-cyan-200"
          >
            ← 返回作品页
          </Link>
        </div>

        <ol className="grid grid-cols-1 gap-3">
          {arc.episodes.map((ep) => (
            <li key={ep.slug}>
              <Link
                href={`/novels/${series.slug}/${arc.slug}/${ep.slug}`}
                className="group flex flex-col justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/75 p-4 transition hover:border-cyan-400/60 hover:bg-slate-900 sm:flex-row sm:items-center sm:p-5"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-950 font-mono text-sm font-extrabold text-[#00E5FF] transition group-hover:border-[#FF6B00]/60 group-hover:text-[#FF6B00]">
                    {ep.paddedNumber}
                  </span>

                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-slate-400">
                        {ep.episodeLabel}
                      </span>
                      <h3 className="text-base font-extrabold text-white transition group-hover:text-cyan-200 sm:text-lg">
                        {ep.title}
                      </h3>
                    </div>

                    {ep.sections.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {ep.sections.slice(0, 5).map((sec) => (
                          <span
                            key={sec.id}
                            className="rounded-md border border-slate-800 bg-slate-950/70 px-2 py-0.5 text-[11px] text-slate-400"
                          >
                            {sec.title}
                          </span>
                        ))}
                        {ep.sections.length > 5 && (
                          <span className="rounded-md border border-slate-800 bg-slate-950/70 px-2 py-0.5 font-mono text-[11px] text-slate-500">
                            +{ep.sections.length - 5} 节
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-4 pl-13 sm:justify-end sm:pl-0">
                  <div className="text-right font-mono text-xs text-slate-400">
                    <div>{formatCharCount(ep.charCount)}</div>
                    <div className="text-[11px] text-slate-500">
                      约 {ep.readingMinutes} 分钟 · {ep.sections.length} 小节
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </NovelShell>
  );
}
