"use client";

import { ArrowUpRight } from "lucide-react";

export interface SupportStat {
  value: string;
  unit: string;
  labelLine1: string;
  labelLine2: string;
}

export interface SupportAlwaysOnCtaProps {
  headingLine1?: string;
  headingLine2?: string;
  description?: string;
  languagesLabel?: string;
  moreLabel?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  imageSrc?: string;
  imageAlt?: string;
  stats?: [SupportStat, SupportStat];
}

const DEFAULT_STATS: [SupportStat, SupportStat] = [
  {
    value: "95",
    unit: "%",
    labelLine1: "CUSTOMER",
    labelLine2: "SATISFACTION SCORE",
  },
  {
    value: "60",
    unit: "sec",
    labelLine1: "AVG.",
    labelLine2: "RESPONSE TIME",
  },
];

function LanguageFlagBadges({ moreLabel }: { moreLabel: string }) {
  const flags = [
    {
      code: "UK",
      svg: (
        <svg viewBox="0 0 32 32" className="h-full w-full">
          <rect width="32" height="32" fill="#012169" />
          <path d="M0 0L32 32M32 0L0 32" stroke="#fff" strokeWidth="6" />
          <path d="M0 0L32 32M32 0L0 32" stroke="#C8102E" strokeWidth="2.5" />
          <path d="M16 0V32M0 16H32" stroke="#fff" strokeWidth="9" />
          <path d="M16 0V32M0 16H32" stroke="#C8102E" strokeWidth="5" />
        </svg>
      ),
    },
    {
      code: "ES",
      svg: (
        <svg viewBox="0 0 32 32" className="h-full w-full">
          <rect width="32" height="32" fill="#AA151B" />
          <rect y="8" width="32" height="16" fill="#F1BF00" />
        </svg>
      ),
    },
    {
      code: "JP",
      svg: (
        <svg viewBox="0 0 32 32" className="h-full w-full">
          <rect width="32" height="32" fill="#FFFFFF" />
          <circle cx="16" cy="16" r="7.5" fill="#BC002D" />
        </svg>
      ),
    },
    {
      code: "CN",
      svg: (
        <svg viewBox="0 0 32 32" className="h-full w-full">
          <rect width="32" height="32" fill="#DE2910" />
          <circle cx="10.5" cy="11" r="3.2" fill="#FFDE00" />
          <circle cx="16.5" cy="7.5" r="1.1" fill="#FFDE00" />
          <circle cx="18.5" cy="10.5" r="1.1" fill="#FFDE00" />
          <circle cx="18.5" cy="14" r="1.1" fill="#FFDE00" />
          <circle cx="16.5" cy="16.8" r="1.1" fill="#FFDE00" />
        </svg>
      ),
    },
    {
      code: "SA",
      svg: (
        <svg viewBox="0 0 32 32" className="h-full w-full">
          <rect width="32" height="32" fill="#006C35" />
          <rect x="7" y="13" width="18" height="2.4" rx="1.2" fill="#fff" />
          <rect x="9" y="18" width="14" height="1.8" rx="0.9" fill="#fff" />
        </svg>
      ),
    },
    {
      code: "FR",
      svg: (
        <svg viewBox="0 0 32 32" className="h-full w-full">
          <rect width="10.7" height="32" fill="#002395" />
          <rect x="10.7" width="10.6" height="32" fill="#FFFFFF" />
          <rect x="21.3" width="10.7" height="32" fill="#ED2939" />
        </svg>
      ),
    },
    {
      code: "NL",
      svg: (
        <svg viewBox="0 0 32 32" className="h-full w-full">
          <rect width="32" height="10.7" fill="#AE1C28" />
          <rect y="10.7" width="32" height="10.6" fill="#FFFFFF" />
          <rect y="21.3" width="32" height="10.7" fill="#21468B" />
        </svg>
      ),
    },
    {
      code: "PT",
      svg: (
        <svg viewBox="0 0 32 32" className="h-full w-full">
          <rect width="13" height="32" fill="#006600" />
          <rect x="13" width="19" height="32" fill="#FF0000" />
          <circle cx="13" cy="16" r="4.2" fill="#FFCC00" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-wrap items-center">
      <div className="flex items-center -space-x-2">
        {flags.map((flag) => (
          <span
            key={flag.code}
            title={flag.code}
            aria-label={flag.code}
            className="inline-flex h-8 w-8 overflow-hidden rounded-full ring-2 ring-[#f5f2eb] dark:ring-black shadow-sm"
          >
            {flag.svg}
          </span>
        ))}
      </div>
      <span className="ml-2 inline-flex h-8 items-center rounded-full border border-neutral-900/15 dark:border-white/15 bg-neutral-900/5 dark:bg-[#141418] px-3 text-xs font-medium text-neutral-700 dark:text-neutral-200">
        {moreLabel}
      </span>
    </div>
  );
}

export function SupportAlwaysOnCta({
  headingLine1 = "Support that never",
  headingLine2 = "clocks out",
  description = "120+ support specialists operate from five global hubs, 24 hours a day, 7 days a week. Day or night, the first response to your question arrives in under 25 seconds.",
  languagesLabel = "Languages spoken",
  moreLabel = "+ more",
  primaryCtaLabel = "Get Support",
  primaryCtaHref = "#support",
  secondaryCtaLabel = "Read FAQs",
  secondaryCtaHref = "#faq",
  imageSrc = "/images/support-hub-stock.jpg",
  imageAlt = "Customer support specialist wearing a headset at a global support desk",
  stats = DEFAULT_STATS,
}: SupportAlwaysOnCtaProps) {
  return (
    <section className="@container w-full bg-[#f5f2eb] dark:bg-black text-neutral-950 dark:text-white px-5 @2xl:px-8 py-16 @3xl:py-24">
      <div className="mx-auto max-w-6xl grid grid-cols-1 @4xl:grid-cols-12 items-center gap-10 @4xl:gap-14">
        {/* Left Column: Copy, Language Flags & Dual CTAs */}
        <div className="@4xl:col-span-6 space-y-7">
          <div className="space-y-4">
            <h2 className="text-4xl @2xl:text-5xl @5xl:text-[3.35rem] font-bold tracking-[-0.035em] leading-[1.06] text-neutral-950 dark:text-white">
              {headingLine1}
              <br />
              {headingLine2}
            </h2>
            <p className="max-w-lg text-sm @2xl:text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              {description}
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-tight text-neutral-900 dark:text-white">
              {languagesLabel}
            </p>
            <LanguageFlagBadges moreLabel={moreLabel} />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={primaryCtaHref}
              className="inline-flex h-13 @2xl:h-14 items-center justify-center gap-2 rounded-xl bg-[#635bff] px-7 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(99,91,255,0.55)] transition hover:bg-[#5249ee]"
            >
              <span>{primaryCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={secondaryCtaHref}
              className="inline-flex h-13 @2xl:h-14 items-center justify-center gap-2 rounded-xl border border-neutral-900/15 dark:border-white/14 bg-white dark:bg-[#121216] px-7 text-sm font-semibold text-neutral-900 dark:text-white transition hover:bg-neutral-100 dark:hover:bg-[#1b1b22]"
            >
              <span>{secondaryCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4 opacity-80" />
            </a>
          </div>
        </div>

        {/* Right Column: Moody Photo Card + Indigo Scrim + KPI Stats Overlay */}
        <div className="@4xl:col-span-6">
          <div className="relative h-[380px] @2xl:h-[430px] @4xl:h-[460px] w-full overflow-hidden rounded-2xl border border-neutral-900/10 dark:border-white/12 bg-[#0c0d14] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.65)]">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="h-full w-full object-cover object-center brightness-[0.82] contrast-[1.08] saturate-[0.85]"
            />

            {/* Bottom-up Deep Indigo-Violet Atmospheric Scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(10, 12, 26, 0.14) 0%, rgba(28, 22, 118, 0.45) 52%, rgba(67, 56, 222, 0.92) 100%)",
              }}
            />

            {/* Overlaid Bottom KPI Stats */}
            <div className="absolute inset-x-0 bottom-0 z-10 grid grid-cols-2 gap-6 p-6 @2xl:p-8 text-white">
              {stats.map((stat) => (
                <div key={stat.labelLine2} className="space-y-1.5">
                  <div className="flex items-start gap-1 leading-none">
                    <span className="text-4xl @2xl:text-5xl @5xl:text-[3.4rem] font-bold tracking-[-0.04em] tabular-nums">
                      {stat.value}
                    </span>
                    <span className="mt-1 text-lg @2xl:text-xl font-semibold text-white/95">
                      {stat.unit}
                    </span>
                  </div>
                  <p className="text-[10px] @2xl:text-[11px] font-bold uppercase tracking-[0.09em] leading-snug text-white/90">
                    {stat.labelLine1}
                    <br />
                    {stat.labelLine2}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
