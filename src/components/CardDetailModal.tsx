"use client";

import { useEffect, useId, useRef } from "react";
import { Award, CheckCircle2, Languages, Sparkles, X } from "lucide-react";
import { CATEGORY_MAP, type BaseCard } from "@/lib/types";
import { CardArtwork } from "./CardArtwork";
import { ChessEndgameWidget } from "./ChessEndgameWidget";
import { ReactionSpeedWidget } from "./ReactionSpeedWidget";

interface CardDetailModalProps {
  card: BaseCard | null;
  lang: "zh" | "en";
  onClose: () => void;
}

export function CardDetailModal({ card, lang, onClose }: CardDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (card) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [card]);

  // Safari fallback for browsers without native `closedby="any"` support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const cat = card ? CATEGORY_MAP[card.category] : null;
  const sections = card ? (lang === "zh" ? card.sectionsZh : card.sectionsEn) : [];
  const rules = card ? (lang === "zh" ? card.rulesZh : card.rulesEn) : undefined;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      className="base-dialog w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0F172A] shadow-2xl"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      {card && cat && (
        <div className="flex max-h-[calc(100dvh-2rem)] flex-col">
          {/* Header visual banner */}
          <div className="relative h-48 shrink-0 overflow-hidden sm:h-56">
            <CardArtwork artwork={card.artwork} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/45 to-slate-950/20" />

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={lang === "zh" ? "关闭弹窗" : "Close modal"}
              className="absolute top-3 right-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-slate-950/75 text-slate-100 backdrop-blur transition hover:border-[#FF6B00] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="absolute inset-x-5 bottom-4 flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${cat.badgeClass}`}
                >
                  <span>{cat.emoji}</span>
                  <span>{lang === "zh" ? card.badgeZh : card.badgeEn}</span>
                </span>
                {card.questCode && (
                  <span className="rounded-full border border-orange-400/50 bg-[#FF6B00] px-2.5 py-0.5 font-mono text-xs font-bold text-slate-950">
                    {card.questCode}
                  </span>
                )}
                <span className="font-mono text-xs text-slate-300">{card.date}</span>
              </div>

              <h1 id={titleId} className="text-lg font-extrabold leading-snug text-white sm:text-2xl">
                {lang === "zh" ? card.titleZh : card.titleEn}
              </h1>
            </div>
          </div>

          {/* Scrollable structured content */}
          <div className="space-y-4 overflow-y-auto p-5 sm:p-6">
            <p className="rounded-xl border border-slate-800 bg-slate-900/75 px-4 py-3 text-sm font-medium leading-relaxed text-cyan-200">
              {lang === "zh" ? card.hookZh : card.hookEn}
            </p>

            {/* Template C: Bilingual Myth / Tactics Spark */}
            {card.template === "C" && card.englishSpark && card.coolTranslation && (
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-cyan-400/25 bg-slate-900/80 p-3.5">
                  <div className="mb-1.5 flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    <Languages className="h-3.5 w-3.5" />
                    <span>English Spark</span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-100">{card.englishSpark}</p>
                </div>
                <div className="rounded-xl border border-orange-400/25 bg-slate-900/80 p-3.5">
                  <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-orange-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{lang === "zh" ? "我的酷炫翻译" : "Chinese Rendition"}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-100">{card.coolTranslation}</p>
                </div>
              </div>
            )}

            {/* Template D: Step Out Quest Rules & Reward */}
            {card.template === "D" && rules && rules.length > 0 && (
              <div className="space-y-3">
                <div className="rounded-xl border border-emerald-400/25 bg-slate-900/80 p-4">
                  <h2 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
                    {lang === "zh" ? "行动任务规则（3 条以内）" : "Mission Rules"}
                  </h2>
                  <ul className="space-y-2">
                    {rules.map((rule, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {(card.rewardZh || card.rewardEn) && (
                  <div className="flex items-center gap-2.5 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm font-medium text-amber-200">
                    <Award className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>{lang === "zh" ? card.rewardZh : card.rewardEn}</span>
                  </div>
                )}
              </div>
            )}

            {/* Structured 3-sentence summary blocks */}
            {sections.length > 0 && (
              <div className="grid gap-3">
                {sections.map((section, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-slate-800 bg-slate-900/65 p-3.5"
                  >
                    <h2 className="text-xs font-bold tracking-wide text-[#FF6B00]">
                      {section.label}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-slate-200">{section.text}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Embedded interactive widgets */}
            {card.widget === "reaction-game" && <ReactionSpeedWidget lang={lang} />}
            {card.widget === "chess-endgame" && <ChessEndgameWidget lang={lang} />}

            {card.body && (
              <p className="border-t border-slate-800 pt-3 text-xs leading-relaxed text-slate-400">
                {card.body}
              </p>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
