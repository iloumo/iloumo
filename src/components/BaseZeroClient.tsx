"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BookOpen, Compass, Gamepad2, Globe, Radio, Sparkles, UserCheck } from "lucide-react";
import { CATEGORIES, CATEGORY_MAP, type BaseCard, type CardCategory } from "@/lib/types";
import { AboutCommanderModal } from "./AboutCommanderModal";
import { BaseLogo } from "./BaseLogo";
import { CardArtwork } from "./CardArtwork";
import { CardDetailModal } from "./CardDetailModal";

interface BaseZeroClientProps {
  cards: BaseCard[];
}

type FilterOption = "all" | CardCategory;

const SIZE_CLASSES: Record<BaseCard["size"], string> = {
  "2x2": "col-span-2 row-span-2",
  "2x1": "col-span-2 row-span-1",
  "1x1": "col-span-1 row-span-1",
};

export function BaseZeroClient({ cards }: BaseZeroClientProps) {
  const [lang, setLang] = useState<"zh" | "en">("zh");
  const [filter, setFilter] = useState<FilterOption>("all");
  const [activeCard, setActiveCard] = useState<BaseCard | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);

  const visibleCards = useMemo(() => {
    if (filter === "all") return cards;
    return cards.filter((card) => card.category === filter);
  }, [cards, filter]);

  const questCard = useMemo(
    () => cards.find((c) => c.questCode === "QUEST #01") ?? cards[0],
    [cards],
  );
  const reactionCard = useMemo(
    () => cards.find((c) => c.widget === "reaction-game"),
    [cards],
  );

  const questCount = useMemo(
    () => cards.filter((c) => c.category === "step-out" || c.category === "real-lab").length,
    [cards],
  );
  const interactiveCount = useMemo(
    () => cards.filter((c) => Boolean(c.widget)).length,
    [cards],
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Command Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#0F172A]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Left: Brand Identity */}
          <button
            type="button"
            onClick={() => setFilter("all")}
            className="flex cursor-pointer items-center gap-2.5 text-left"
          >
            <BaseLogo className="h-9 w-9 shrink-0" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                  0 号基地
                </span>
                <span className="rounded bg-[#FF6B00]/20 px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#FF6B00]">
                  BaseZero
                </span>
              </div>
              <p className="hidden font-mono text-[11px] text-slate-400 sm:block">
                {lang === "zh" ? "现实探索者号召站" : "Real-World Explorer HQ"}
              </p>
            </div>
          </button>

          {/* Center: Category Pills */}
          <nav
            aria-label={lang === "zh" ? "板块筛选" : "Zone Filter"}
            className="order-3 flex w-full items-center gap-1.5 overflow-x-auto pb-1 lg:order-2 lg:w-auto lg:pb-0"
          >
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`shrink-0 cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                filter === "all"
                  ? "border-[#00E5FF] bg-[#00E5FF]/20 text-white"
                  : "border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-500"
              }`}
            >
              {lang === "zh" ? "全部 All" : "All Zones"}
            </button>
            {CATEGORIES.map((cat) => {
              const active = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilter(cat.id)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? cat.pillClass
                      : "border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  <span>{cat.emoji}</span>
                  <span>{lang === "zh" ? cat.labelZh : cat.labelEn}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Novels Link, About & Language Toggle */}
          <div className="order-2 flex items-center gap-2 lg:order-3">
            <Link
              href="/novels"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/45 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/25 hover:text-white"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>{lang === "zh" ? "小说" : "Novels"}</span>
            </Link>

            <button
              type="button"
              onClick={() => setAboutOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-[#FF6B00] hover:text-white"
            >
              <UserCheck className="h-3.5 w-3.5 text-[#FF6B00]" />
              <span>{lang === "zh" ? "关于指挥官" : "About"}</span>
            </button>

            <button
              type="button"
              onClick={() => setLang((prev) => (prev === "zh" ? "en" : "zh"))}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1.5 font-mono text-xs font-bold text-cyan-200 transition hover:bg-cyan-400/20"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{lang === "zh" ? "中 / EN" : "EN / 中"}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6">
        {/* Compact Hero Declaration Banner */}
        <section className="relative mb-5 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/75 p-5 shadow-lg sm:p-6">
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#FF6B00]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-[#00E5FF]/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="max-w-3xl space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-slate-950/80 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-300">
                <span className="radar-ping inline-block h-2 w-2 rounded-full bg-[#00E5FF]" />
                <span>BASEZERO // ONLINE · 5TH GRADE EXPLORER HQ</span>
              </div>

              <h1 className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">
                {lang === "zh"
                  ? "“别只做虚拟世界的玩家，来做现实世界的创造者。”"
                  : '"Don\'t just play in the virtual world — build and explore the real one."'}
              </h1>

              <p className="text-sm leading-relaxed text-slate-300">
                {lang === "zh"
                  ? "Don't just play in the virtual world — build and explore the real one. 点开任意方块，看我的实验、棋局、军事双语笔记和无屏幕行动召集令！"
                  : "欢迎来到 0 号基地（BaseZero）！点击任意战术方块，立即查看我的现实实验、棋局推演、双语神话笔记和可交互小工具。"}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {questCard && (
                  <button
                    type="button"
                    onClick={() => setActiveCard(questCard)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#FF6B00] px-3.5 py-2 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-orange-400"
                  >
                    <Compass className="h-4 w-4" />
                    <span>{lang === "zh" ? "接受 QUEST #01 挑战" : "Launch QUEST #01"}</span>
                  </button>
                )}

                {reactionCard && (
                  <button
                    type="button"
                    onClick={() => setActiveCard(reactionCard)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-400/15 px-3.5 py-2 text-xs font-bold text-cyan-200 transition hover:bg-cyan-400/25"
                  >
                    <Gamepad2 className="h-4 w-4" />
                    <span>{lang === "zh" ? "试玩反应速度雷达" : "Play Reaction Radar"}</span>
                  </button>
                )}

                <Link
                  href="/novels"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-500/15 px-3.5 py-2 text-xs font-bold text-amber-200 transition hover:bg-amber-500/25"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>{lang === "zh" ? "小说作品架 · 超能装甲兵团" : "Novels Shelf"}</span>
                </Link>
              </div>
            </div>

            {/* Base Live Telemetry Stats */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:min-w-[300px]">
              <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3 text-center">
                <div className="font-mono text-xl font-extrabold text-white sm:text-2xl">
                  {cards.length}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-400">
                  {lang === "zh" ? "基地档案" : "Total Tiles"}
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3 text-center">
                <div className="font-mono text-xl font-extrabold text-[#FF6B00] sm:text-2xl">
                  {questCount}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-400">
                  {lang === "zh" ? "实验与挑战" : "Labs & Quests"}
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3 text-center">
                <div className="font-mono text-xl font-extrabold text-[#00E5FF] sm:text-2xl">
                  {interactiveCount}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-400">
                  {lang === "zh" ? "可玩小工具" : "Playable"}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Poki-Style Bento Grid */}
        <section aria-label={lang === "zh" ? "基地项目拼图网格" : "BaseZero Bento Grid"}>
          <div className="grid auto-rows-[165px] grid-cols-2 grid-flow-dense gap-3 sm:auto-rows-[190px] md:grid-cols-3 lg:auto-rows-[210px] lg:grid-cols-4">
            {visibleCards.map((card) => {
              const cat = CATEGORY_MAP[card.category];
              const isLarge = card.size === "2x2";

              return (
                <button
                  key={card.slug}
                  type="button"
                  onClick={() => setActiveCard(card)}
                  className={`group relative flex cursor-pointer flex-col justify-end overflow-hidden rounded-2xl border border-slate-700/75 bg-slate-900 text-left shadow-lg transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF] motion-safe:hover:scale-[1.03] hover:z-10 hover:border-[#00E5FF]/70 ${SIZE_CLASSES[card.size]}`}
                >
                  {/* Full-bleed cover artwork */}
                  <div className="absolute inset-0">
                    <CardArtwork artwork={card.artwork} />
                  </div>

                  {/* Legibility gradient scrim */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-slate-950/10" />

                  {/* Corner status pill (PLAY / QUEST) */}
                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                    {card.questCode && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FF6B00] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-slate-950 shadow">
                        <Radio className="h-3 w-3" />
                        {card.questCode}
                      </span>
                    )}
                    {card.widget && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-cyan-300/60 bg-slate-950/80 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#00E5FF] backdrop-blur">
                        <Sparkles className="h-3 w-3" />
                        PLAY
                      </span>
                    )}
                  </div>

                  {/* Hover 1-sentence hook overlay */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-950/75 p-4 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <div className="max-w-sm space-y-1.5 text-center">
                      <span className="inline-block rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-200">
                        {lang === "zh" ? "点击查看详情" : "Click to Open"}
                      </span>
                      <p className="text-xs font-medium leading-relaxed text-slate-100 sm:text-sm">
                        {lang === "zh" ? card.hookZh : card.hookEn}
                      </p>
                    </div>
                  </div>

                  {/* Bottom-left title & category badge */}
                  <div className="relative z-10 p-3 sm:p-4">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold backdrop-blur-sm ${cat.badgeClass}`}
                    >
                      <span>{cat.emoji}</span>
                      <span>{lang === "zh" ? card.badgeZh : card.badgeEn}</span>
                    </span>

                    <h2
                      className={`mt-1.5 line-clamp-2 font-extrabold leading-snug text-white drop-shadow ${
                        isLarge ? "text-base sm:text-xl" : "text-xs sm:text-sm"
                      }`}
                    >
                      {lang === "zh" ? card.titleZh : card.titleEn}
                    </h2>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      {/* Compact Tactical Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950/60 py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 text-xs text-slate-400 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-200">0 号基地 · BaseZero</span>
            <span className="text-slate-600">|</span>
            <span className="font-mono text-[#00E5FF]">iloumo.com</span>
          </div>
          <span>
            {lang === "zh"
              ? "走出屏幕，去探索更酷的真实世界"
              : "Step out of the screen and explore the real world"}
          </span>
        </div>
      </footer>

      {/* Native <dialog> Modals */}
      <CardDetailModal
        card={activeCard}
        lang={lang}
        onClose={() => setActiveCard(null)}
      />
      <AboutCommanderModal
        open={aboutOpen}
        lang={lang}
        onClose={() => setAboutOpen(false)}
      />
    </div>
  );
}
