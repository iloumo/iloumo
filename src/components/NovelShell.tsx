import Link from "next/link";
import type { ReactNode } from "react";
import { BookOpen, ChevronRight, Home } from "lucide-react";
import { BaseLogo } from "./BaseLogo";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface NovelShellProps {
  breadcrumbs: BreadcrumbItem[];
  children: ReactNode;
}

export function NovelShell({ breadcrumbs, children }: NovelShellProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Command Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#0F172A]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5 text-left">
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
                小说作品架 · Fiction Library
              </p>
            </div>
          </Link>

          <nav aria-label="站点导航" className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-slate-500 hover:text-white"
            >
              <Home className="h-3.5 w-3.5 text-[#00E5FF]" />
              <span>基地首页</span>
            </Link>
            <Link
              href="/novels"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/45 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/25"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>小说作品架</span>
            </Link>
          </nav>
        </div>
      </header>

      {/* Breadcrumbs */}
      <div className="border-b border-slate-800/60 bg-slate-950/40">
        <nav
          aria-label="面包屑导航"
          className="mx-auto flex max-w-6xl flex-wrap items-center gap-1.5 px-4 py-2.5 text-xs text-slate-400 sm:px-6"
        >
          {breadcrumbs.map((item, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-600" />}
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="transition hover:text-cyan-300"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className={isLast ? "font-semibold text-slate-200" : ""}>
                    {item.label}
                  </span>
                )}
              </span>
            );
          })}
        </nav>
      </div>

      {/* Page Body */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950/60 py-4">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 text-xs text-slate-400 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-200">0 号基地 · BaseZero</span>
            <span className="text-slate-600">|</span>
            <span className="font-mono text-[#00E5FF]">iloumo.com</span>
          </div>
          <span>原创共创小说专区 · 作品 → 篇章 → 分集</span>
        </div>
      </footer>
    </div>
  );
}
