"use client";

import { ArrowUpRight, Check } from "lucide-react";

export interface HeroSplitProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  highlights?: string[];
}

export function HeroSplit({
  eyebrow = "Launch Ready — Built for Speed",
  headline = "Ship your hackathon demo before the clock runs out.",
  description = "Drop in clean, responsive sections and full-stack Next.js blocks without wiring layout boilerplate from scratch.",
  primaryCtaLabel = "Get started",
  primaryCtaHref = "#start",
  secondaryCtaLabel = "Read documentation",
  secondaryCtaHref = "#docs",
  highlights = [
    "Zero external UI lock-in",
    "TypeScript & Tailwind v4 ready",
    "Works with Vercel SSR & API routes",
  ],
}: HeroSplitProps) {
  return (
    <section className="w-full bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100 border-b border-stone-200 dark:border-stone-800">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-orange-700 dark:text-orange-400">
            {eyebrow}
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] leading-[1.02] text-balance">
            {headline}
          </h1>
          <p className="max-w-xl text-base sm:text-lg text-stone-600 dark:text-stone-400 leading-relaxed">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={primaryCtaHref}
              className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-5 py-3 text-sm font-medium text-stone-50 transition hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-white"
            >
              <span>{primaryCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={secondaryCtaHref}
              className="inline-flex items-center gap-2 rounded-lg border border-stone-300 px-5 py-3 text-sm font-medium text-stone-800 transition hover:bg-stone-100 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-900"
            >
              {secondaryCtaLabel}
            </a>
          </div>

          <ul className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-stone-200 dark:border-stone-800">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-xs text-stone-600 dark:text-stone-400"
              >
                <Check className="h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900">
            <div className="flex items-center justify-between border-b border-stone-200 pb-4 dark:border-stone-800">
              <span className="font-mono text-xs text-stone-500">
                DEPLOYMENT // LIVE
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-700 dark:text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                99.98% uptime
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-stone-500">
                  Avg. Build Time
                </span>
                <span className="text-2xl font-semibold tracking-tight tabular-nums">
                  14.2s
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
                <div className="h-full w-4/5 rounded-full bg-orange-600 dark:bg-orange-400" />
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-lg bg-stone-50 p-3 dark:bg-stone-950 border border-stone-200/70 dark:border-stone-800">
                  <p className="font-mono text-[11px] text-stone-500">EDGE REGIONS</p>
                  <p className="mt-1 text-lg font-semibold tabular-nums">38</p>
                </div>
                <div className="rounded-lg bg-stone-50 p-3 dark:bg-stone-950 border border-stone-200/70 dark:border-stone-800">
                  <p className="font-mono text-[11px] text-stone-500">COLD START</p>
                  <p className="mt-1 text-lg font-semibold tabular-nums">42ms</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
