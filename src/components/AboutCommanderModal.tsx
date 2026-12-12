"use client";

import { useEffect, useId, useRef } from "react";
import { Compass, Cpu, Dumbbell, Globe, Shield, Swords, X } from "lucide-react";
import { BaseLogo } from "./BaseLogo";

interface AboutCommanderModalProps {
  open: boolean;
  lang: "zh" | "en";
  onClose: () => void;
}

const INTERESTS_ZH = [
  { label: "军事策略", icon: Swords },
  { label: "棋盘对决", icon: Cpu },
  { label: "动手创造", icon: Compass },
  { label: "户外运动", icon: Dumbbell },
  { label: "英语西方神话", icon: Globe },
];

const INTERESTS_EN = [
  { label: "Military Tactics", icon: Swords },
  { label: "Chess & Strategy", icon: Cpu },
  { label: "Hands-on Making", icon: Compass },
  { label: "Outdoor Sports", icon: Dumbbell },
  { label: "Western Myths (EN)", icon: Globe },
];

export function AboutCommanderModal({
  open,
  lang,
  onClose,
}: AboutCommanderModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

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

  const interests = lang === "zh" ? INTERESTS_ZH : INTERESTS_EN;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      className="base-dialog w-full max-w-xl overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0F172A] shadow-2xl"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div className="flex max-h-[calc(100dvh-2rem)] flex-col overflow-y-auto p-6">
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <BaseLogo className="h-11 w-11 shrink-0" />
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#00E5FF]">
                <Shield className="h-3.5 w-3.5 text-[#FF6B00]" />
                <span>COMMANDER PROFILE</span>
              </div>
              <h1 id={titleId} className="text-xl font-extrabold text-white">
                {lang === "zh" ? "关于 0 号基地指挥官" : "About the BaseZero Commander"}
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={lang === "zh" ? "关闭弹窗" : "Close modal"}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-200 transition hover:border-[#FF6B00] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-200">
          {lang === "zh" ? (
            <>
              <p>
                你好！我是 <strong className="text-white">0 号基地（BaseZero）</strong> 的指挥官，一名小学五年级的<strong className="text-[#00E5FF]">现实探索者</strong>。
              </p>
              <p>
                我痴迷于<strong className="text-orange-300">军事策略、棋盘对决、动手创造、户外运动</strong>，也喜欢用英语讲古老的<strong className="text-orange-300">西方神话与冒险故事</strong>。
              </p>
              <p>
                在大家容易沉迷虚拟屏幕的 AI 时代，我建了这座“秘密基地”，记录我的每一次实验与挑战——<strong className="text-white">欢迎你和我一起走出来，去探索更酷的真实世界！</strong>
              </p>
            </>
          ) : (
            <>
              <p>
                Hi! I&apos;m the Commander of <strong className="text-white">BaseZero</strong>, a 5th-grade <strong className="text-[#00E5FF]">Real-World Explorer</strong>.
              </p>
              <p>
                I&apos;m passionate about <strong className="text-orange-300">military tactics, chess, hands-on making, sports</strong>, and retelling <strong className="text-orange-300">Western myths and folk tales</strong> in English.
              </p>
              <p>
                While everyone gets lost in virtual screens, I built this base to share my experiments and quests — <strong className="text-white">step out with me and explore the real world!</strong>
              </p>
            </>
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {interests.map(({ label, icon: Icon }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/90 px-3 py-1 text-xs font-medium text-slate-200"
            >
              <Icon className="h-3.5 w-3.5 text-[#00E5FF]" />
              {label}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-xs text-slate-400">
          <span>
            {lang === "zh"
              ? "基地坐标：iloumo.com · 每周更新实验与挑战"
              : "Base Coordinates: iloumo.com · New labs & quests weekly"}
          </span>
          <span className="font-mono text-[#FF6B00]">BASEZERO // ONLINE</span>
        </div>
      </div>
    </dialog>
  );
}
