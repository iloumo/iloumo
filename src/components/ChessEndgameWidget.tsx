"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw, Swords } from "lucide-react";

type Lang = "zh" | "en";

interface Piece {
  id: string;
  label: string;
  side: "red" | "black";
  x: number; // 0..4
  y: number; // 0..4
}

interface EndgameStep {
  titleZh: string;
  titleEn: string;
  noteZh: string;
  noteEn: string;
  arrow?: { from: [number, number]; to: [number, number] };
  pieces: Piece[];
}

const STEPS: EndgameStep[] = [
  {
    titleZh: "初始局面：黑方多子占优",
    titleEn: "Start: Black Is Up a Rook",
    noteZh: "红方少一个大车，如果按常规防守很快会被耗死，必须找直接威胁黑将的通道。",
    noteEn: "Red is down material. Slow defense loses—Red must open a direct file against the Black King.",
    pieces: [
      { id: "bk", label: "将", side: "black", x: 2, y: 0 },
      { id: "bg1", label: "士", side: "black", x: 1, y: 0 },
      { id: "bp", label: "卒", side: "black", x: 2, y: 1 },
      { id: "br", label: "车", side: "black", x: 4, y: 2 },
      { id: "rp", label: "兵", side: "red", x: 2, y: 2 },
      { id: "rn", label: "马", side: "red", x: 1, y: 3 },
      { id: "rr", label: "车", side: "red", x: 3, y: 4 },
    ],
  },
  {
    titleZh: "第 1 步：兵三平四，弃兵凿开中路",
    titleEn: "Move 1: Sacrifice Pawn to Open the File",
    noteZh: "红兵冲进九宫撕开保护网，黑方“将”被迫吃掉红兵，暴露出竖向直线！",
    noteEn: "The pawn plunges forward, forcing the Black King onto an exposed central file.",
    arrow: { from: [2, 2], to: [2, 1] },
    pieces: [
      { id: "bk", label: "将", side: "black", x: 2, y: 1 },
      { id: "bg1", label: "士", side: "black", x: 1, y: 0 },
      { id: "br", label: "车", side: "black", x: 4, y: 2 },
      { id: "rn", label: "马", side: "red", x: 1, y: 3 },
      { id: "rr", label: "车", side: "red", x: 3, y: 4 },
    ],
  },
  {
    titleZh: "第 2 步：跃马卧槽，先手将军封退路",
    titleEn: "Move 2: Knight Leap Check",
    noteZh: "红马跳到关键卡位将军，顺便锁死黑将向右躲避的格子，黑将只能退回底线。",
    noteEn: "The knight jumps in with check, cutting off escape squares and pushing the king back.",
    arrow: { from: [1, 3], to: [3, 2] },
    pieces: [
      { id: "bk", label: "将", side: "black", x: 2, y: 0 },
      { id: "bg1", label: "士", side: "black", x: 1, y: 0 },
      { id: "br", label: "车", side: "black", x: 4, y: 2 },
      { id: "rn", label: "马", side: "red", x: 3, y: 2 },
      { id: "rr", label: "车", side: "red", x: 3, y: 4 },
    ],
  },
  {
    titleZh: "第 3 步：大车直刺底线，三步绝杀！",
    titleEn: "Move 3: Rook Charges to Back Rank — Checkmate!",
    noteZh: "红车顺着刚才清空的直线一冲到底，马锁侧翼、士堵左路，黑将无路可逃！",
    noteEn: "The rook slams down the cleared file while the knight guards the escape—Checkmate!",
    arrow: { from: [3, 4], to: [3, 0] },
    pieces: [
      { id: "bk", label: "将", side: "black", x: 2, y: 0 },
      { id: "bg1", label: "士", side: "black", x: 1, y: 0 },
      { id: "br", label: "车", side: "black", x: 4, y: 2 },
      { id: "rn", label: "马", side: "red", x: 3, y: 2 },
      { id: "rr", label: "车", side: "red", x: 3, y: 0 },
    ],
  },
];

export function ChessEndgameWidget({ lang }: { lang: Lang }) {
  const [stepIdx, setStepIdx] = useState(0);
  const current = STEPS[stepIdx];

  return (
    <div className="rounded-2xl border border-orange-400/25 bg-slate-950/80 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-orange-300">
          <Swords className="h-4 w-4 text-[#FF6B00]" />
          <span>
            {lang === "zh" ? "交互棋盘：3 步残局推演" : "Interactive Board: 3-Move Replay"}
          </span>
        </div>
        <span className="rounded-full bg-slate-800 px-2.5 py-0.5 font-mono text-xs text-cyan-300">
          {stepIdx} / {STEPS.length - 1}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-[200px_1fr] sm:items-center">
        {/* 5x5 Tactical Mini Board */}
        <div className="relative mx-auto aspect-square w-full max-w-[200px] overflow-hidden rounded-xl border border-slate-700 bg-slate-900 p-2">
          <div className="grid h-full w-full grid-cols-5 grid-rows-5 gap-1">
            {Array.from({ length: 25 }).map((_, idx) => {
              const x = idx % 5;
              const y = Math.floor(idx / 5);
              const isPalace = x >= 1 && x <= 3 && y <= 1;
              const piece = current.pieces.find((p) => p.x === x && p.y === y);

              return (
                <div
                  key={`${x}-${y}`}
                  className={`relative flex items-center justify-center rounded-md border text-xs font-bold ${
                    isPalace
                      ? "border-amber-500/30 bg-amber-500/10"
                      : "border-slate-800 bg-slate-800/50"
                  }`}
                >
                  {piece && (
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full border-2 text-xs shadow-sm ${
                        piece.side === "red"
                          ? "border-[#FF6B00] bg-orange-950 text-orange-200"
                          : "border-cyan-400 bg-slate-950 text-cyan-200"
                      }`}
                    >
                      {piece.label}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {current.arrow && (
            <svg
              viewBox="0 0 100 100"
              className="pointer-events-none absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)]"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="chess-arrow-head"
                  markerWidth="6"
                  markerHeight="6"
                  refX="4"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 6 3, 0 6" fill="#00E5FF" />
                </marker>
              </defs>
              <line
                x1={current.arrow.from[0] * 20 + 10}
                y1={current.arrow.from[1] * 20 + 10}
                x2={current.arrow.to[0] * 20 + 10}
                y2={current.arrow.to[1] * 20 + 10}
                stroke="#00E5FF"
                strokeWidth="2.8"
                strokeDasharray="4 2"
                markerEnd="url(#chess-arrow-head)"
              />
            </svg>
          )}
        </div>

        {/* Step Controls & Commentary */}
        <div className="flex flex-col justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-white">
              {lang === "zh" ? current.titleZh : current.titleEn}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              {lang === "zh" ? current.noteZh : current.noteEn}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              disabled={stepIdx === 0}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              {lang === "zh" ? "上一步" : "Prev"}
            </button>
            <button
              type="button"
              onClick={() => setStepIdx((i) => Math.min(STEPS.length - 1, i + 1))}
              disabled={stepIdx === STEPS.length - 1}
              className="inline-flex items-center gap-1 rounded-lg bg-[#FF6B00] px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {lang === "zh" ? "下一步妙手" : "Next Move"}
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setStepIdx(0)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-200"
            >
              <RotateCcw className="h-3 w-3" />
              {lang === "zh" ? "重置" : "Reset"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
