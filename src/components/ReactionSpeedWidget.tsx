"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { RotateCcw, Trophy, Zap } from "lucide-react";

type Lang = "zh" | "en";
type GamePhase = "idle" | "waiting" | "ready" | "result" | "false-start";

const STORAGE_KEY = "basezero_reaction_best_ms";
const STORAGE_EVENT = "basezero-reaction-best-change";

function subscribeBestScore(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getBestScoreSnapshot(): number | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  } catch {
    return null;
  }
}

function getServerSnapshot(): number | null {
  return null;
}

function getRank(ms: number, lang: Lang): string {
  if (ms <= 200) return lang === "zh" ? "王牌飞行员级 ⚡" : "Ace Pilot Reflex ⚡";
  if (ms <= 250) return lang === "zh" ? "一线侦察兵级 🎯" : "Elite Scout Reflex 🎯";
  if (ms <= 320) return lang === "zh" ? "基地指挥官级 🛡️" : "Base Commander Reflex 🛡️";
  return lang === "zh" ? "热身探索者，再来一次！" : "Warm-up Explorer—go again!";
}

export function ReactionSpeedWidget({ lang }: { lang: Lang }) {
  const [phase, setPhase] = useState<GamePhase>("idle");
  const [lastMs, setLastMs] = useState<number | null>(null);
  const bestMs = useSyncExternalStore(
    subscribeBestScore,
    getBestScoreSnapshot,
    getServerSnapshot,
  );

  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const startRound = () => {
    clearTimer();
    setPhase("waiting");
    const delay = 1400 + Math.floor(Math.random() * 2200);
    timerRef.current = window.setTimeout(() => {
      startTimeRef.current = performance.now();
      setPhase("ready");
    }, delay);
  };

  const handlePadClick = () => {
    if (phase === "idle" || phase === "result" || phase === "false-start") {
      startRound();
      return;
    }

    if (phase === "waiting") {
      clearTimer();
      setPhase("false-start");
      return;
    }

    if (phase === "ready") {
      const elapsed = Math.max(1, Math.round(performance.now() - startTimeRef.current));
      setLastMs(elapsed);
      setPhase("result");

      if (bestMs === null || elapsed < bestMs) {
        try {
          window.localStorage.setItem(STORAGE_KEY, String(elapsed));
          window.dispatchEvent(new Event(STORAGE_EVENT));
        } catch {
          // Ignore storage quota / private mode errors
        }
      }
    }
  };

  const padStyles: Record<GamePhase, string> = {
    idle: "border-cyan-400/40 bg-slate-900/90 hover:border-cyan-300",
    waiting: "border-orange-500/60 bg-orange-950/50",
    ready: "border-emerald-400 bg-emerald-500 text-slate-950",
    result: "border-cyan-400/50 bg-slate-900/90 hover:border-cyan-300",
    "false-start": "border-rose-400/70 bg-rose-950/60",
  };

  return (
    <div className="rounded-2xl border border-cyan-400/25 bg-slate-950/80 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
          <Zap className="h-4 w-4 text-[#FF6B00]" />
          <span>
            {lang === "zh" ? "交互试玩：反应速度雷达" : "Interactive Tool: Reaction Radar"}
          </span>
        </div>
        {bestMs !== null && (
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 font-mono text-xs text-amber-200">
            <Trophy className="h-3.5 w-3.5" />
            <span>
              {lang === "zh" ? `最佳 ${bestMs} ms` : `Best ${bestMs} ms`}
            </span>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={handlePadClick}
        className={`flex min-h-[144px] w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 px-4 py-6 text-center transition-colors ${padStyles[phase]}`}
      >
        {phase === "idle" && (
          <>
            <span className="text-base font-bold text-white">
              {lang === "zh" ? "点击雷达面板开始测试" : "Click Radar Pad to Start"}
            </span>
            <span className="mt-1 text-xs text-slate-300">
              {lang === "zh"
                ? "变成绿色信号的瞬间立刻点击！"
                : "Click as soon as the signal turns bright green!"}
            </span>
          </>
        )}

        {phase === "waiting" && (
          <>
            <span className="font-mono text-sm font-bold tracking-wider text-orange-300">
              {lang === "zh" ? "雷达扫描中……别抢跑！" : "SCANNING... HOLD FIRE!"}
            </span>
            <span className="mt-1 text-xs text-orange-200/80">
              {lang === "zh" ? "等待绿色信号出现" : "Wait for green signal"}
            </span>
          </>
        )}

        {phase === "ready" && (
          <>
            <span className="text-2xl font-extrabold tracking-wide text-slate-950">
              {lang === "zh" ? "就是现在！点击！" : "STRIKE NOW!"}
            </span>
            <span className="mt-1 font-mono text-xs font-semibold text-slate-900">
              SIGNAL LOCKED
            </span>
          </>
        )}

        {phase === "false-start" && (
          <>
            <span className="text-base font-bold text-rose-200">
              {lang === "zh" ? "抢跑啦！雷达还没变绿" : "False Start! Too early"}
            </span>
            <span className="mt-1 text-xs text-rose-300">
              {lang === "zh" ? "点击再试一次" : "Click to retry"}
            </span>
          </>
        )}

        {phase === "result" && lastMs !== null && (
          <>
            <span className="font-mono text-3xl font-extrabold text-[#00E5FF]">
              {lastMs} ms
            </span>
            <span className="mt-1 text-sm font-semibold text-amber-200">
              {getRank(lastMs, lang)}
            </span>
            <span className="mt-2 inline-flex items-center gap-1 text-xs text-slate-300">
              <RotateCcw className="h-3 w-3" />
              {lang === "zh" ? "点击面板再测一轮" : "Click pad to test again"}
            </span>
          </>
        )}
      </button>
    </div>
  );
}
