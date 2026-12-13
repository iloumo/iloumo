"use client";

import { useState, type ReactNode } from "react";
import { List, Type } from "lucide-react";
import type { NovelSection } from "@/lib/novels";

interface EpisodeReaderClientProps {
  sections: NovelSection[];
  children: ReactNode;
}

type FontSizeKey = "sm" | "md" | "lg";

const FONT_SIZE_CLASSES: Record<FontSizeKey, string> = {
  sm: "text-[15px]",
  md: "text-[17px]",
  lg: "text-[19px]",
};

export function EpisodeReaderClient({
  sections,
  children,
}: EpisodeReaderClientProps) {
  const [fontSize, setFontSize] = useState<FontSizeKey>("md");
  const [showOutline, setShowOutline] = useState(false);

  return (
    <div>
      {/* Compact Reading Controls */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/75 px-4 py-2.5">
        <button
          type="button"
          onClick={() => setShowOutline((prev) => !prev)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-950/70 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-200"
        >
          <List className="h-3.5 w-3.5 text-[#00E5FF]" />
          <span>
            本集小节（{sections.length}）{showOutline ? " ▲" : " ▼"}
          </span>
        </button>

        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-xs text-slate-400">
            <Type className="h-3.5 w-3.5" />
            <span>字号</span>
          </span>
          {(
            [
              { key: "sm", label: "小" },
              { key: "md", label: "中" },
              { key: "lg", label: "大" },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setFontSize(item.key)}
              className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold transition ${
                fontSize === item.key
                  ? "border-[#00E5FF] bg-[#00E5FF]/20 text-white"
                  : "border-slate-700/80 bg-slate-950/70 text-slate-300 hover:border-slate-500"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Collapsible Scene Outline */}
      {showOutline && sections.length > 0 && (
        <nav
          aria-label="本集小节目录"
          className="mb-6 rounded-xl border border-cyan-400/25 bg-slate-950/75 p-4"
        >
          <div className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
            集内场景小节跳转
          </div>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={() => setShowOutline(false)}
                className="rounded-lg border border-slate-800/90 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
              >
                {sec.title}
              </a>
            ))}
          </div>
        </nav>
      )}

      {/* Episode Prose Container */}
      <article
        className={`rounded-2xl border border-slate-800/90 bg-slate-900/75 px-5 py-7 shadow-xl sm:px-9 sm:py-10 ${FONT_SIZE_CLASSES[fontSize]}`}
      >
        {children}
      </article>
    </div>
  );
}
