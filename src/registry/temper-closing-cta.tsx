"use client";

import Link from "next/link";

export interface FeaturedToken {
  ticker: string;
  iconSrc: string;
}

export interface TemperClosingCtaProps {
  sourceTokens?: readonly FeaturedToken[];
  settlementTokens?: readonly FeaturedToken[];
  headlineTop?: string;
  headlineBottom?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

const DEFAULT_SOURCE_TOKENS: readonly FeaturedToken[] = [
  { ticker: "NVDAx", iconSrc: "/equities/NVDAx.png" },
  { ticker: "TSLAx", iconSrc: "/equities/TSLAx.png" },
  { ticker: "AAPLx", iconSrc: "/equities/AAPLx.png" },
  { ticker: "METAx", iconSrc: "/equities/METAx.png" },
  { ticker: "GOOGLx", iconSrc: "/equities/GOOGLx.png" },
  { ticker: "AMZNx", iconSrc: "/equities/AMZNx.png" },
  { ticker: "COINx", iconSrc: "/equities/COINx.png" },
];

const DEFAULT_SETTLEMENT_TOKENS: readonly FeaturedToken[] = [
  { ticker: "USDC", iconSrc: "/icons/usdc.svg" },
  { ticker: "SOL", iconSrc: "/icons/solana.svg" },
];

function TemperLogoMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-[#2563eb] dark:bg-[#1d6bff] text-white shadow-sm ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="size-6" fill="none" aria-hidden="true" focusable="false">
        <rect x="30" y="10" width="4" height="7" rx="1.5" fill="currentColor" opacity="0.72" />
        <path d="M12 16H41L36 25H16L12 16Z" fill="currentColor" />
        <path d="M44 16H52L48 25H39L44 16Z" fill="currentColor" />
        <rect x="27" y="28" width="10" height="19" rx="2.5" fill="currentColor" />
        <rect x="30" y="49" width="4" height="6" rx="1.5" fill="currentColor" opacity="0.72" />
      </svg>
    </span>
  );
}

export function TemperClosingCta({
  sourceTokens = DEFAULT_SOURCE_TOKENS,
  settlementTokens = DEFAULT_SETTLEMENT_TOKENS,
  headlineTop = "Ship your first gated",
  headlineBottom = "equity strategy.",
  description = "Upload any TradingView Pine Script, pass the 7-point unseen holdout gate, and automate two-way swaps behind a non-custodial Solana Risk Firewall. Zero protocol fees.",
  primaryCtaLabel = "Open the terminal",
  primaryCtaHref = "#terminal",
  secondaryCtaLabel = "Try Interactive Demo",
  secondaryCtaHref = "#demo",
}: TemperClosingCtaProps) {
  return (
    <section className="@container bg-[#f1f4f9] dark:bg-black py-12 @2xl:py-20">
      <div className="mx-auto max-w-6xl px-4 @2xl:px-6">
        <div className="relative overflow-hidden rounded-[26px] border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] px-6 py-14 text-center text-slate-900 dark:text-[#f5f5f7] shadow-[0_1px_3px_rgba(15,23,42,0.08),0_4px_16px_rgba(15,23,42,0.06)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.48)] @2xl:px-12 @2xl:py-24">
          {/* Subtle Electric Blue atmospheric bottom glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-64 opacity-40 dark:opacity-75"
            style={{
              background:
                "radial-gradient(ellipse 68% 72% at 50% 106%, rgba(29, 107, 255, 0.28) 0%, rgba(29, 107, 255, 0.08) 44%, transparent 76%)",
            }}
          />

          {/* Centered icon flow strip */}
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center -space-x-2">
              {sourceTokens.map((token) => (
                <div
                  key={token.ticker}
                  className="rounded-full ring-2 ring-white dark:ring-[#121215]"
                >
                  <span className="relative inline-flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-[#1a1a1f]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={token.iconSrc}
                      alt={`${token.ticker} icon`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </span>
                </div>
              ))}
            </div>

            <span
              aria-hidden="true"
              className="h-px w-5 bg-gradient-to-r from-slate-200 via-[#2563eb] to-slate-200 dark:from-white/15 dark:via-[#1d6bff] dark:to-white/15"
            />

            <TemperLogoMark className="size-8 rounded-lg shadow-[0_6px_20px_rgba(29,107,255,0.3)]" />

            <span
              aria-hidden="true"
              className="h-px w-5 bg-gradient-to-r from-slate-200 via-emerald-500 to-slate-200 dark:from-white/15 dark:via-[#16c784] dark:to-white/15"
            />

            <div className="flex items-center -space-x-2">
              {settlementTokens.map((token) => (
                <div
                  key={token.ticker}
                  className="rounded-full ring-2 ring-white dark:ring-[#121215]"
                >
                  <span className="relative inline-flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-[#1a1a1f]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={token.iconSrc}
                      alt={`${token.ticker} icon`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>

          <h2 className="relative z-10 mx-auto mt-7 max-w-2xl text-3xl font-medium tracking-[-0.03em] text-slate-900 dark:text-[#f5f5f7] @2xl:text-[46px] @2xl:leading-[1.08]">
            {headlineTop}
            <br />
            {headlineBottom}
          </h2>

          <p className="relative z-10 mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-[#9898a0] @2xl:text-base">
            {description}
          </p>

          <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={primaryCtaHref}
              className="inline-flex h-11 items-center rounded-lg bg-[#2563eb] dark:bg-[#1d6bff] px-6 text-sm font-medium text-white transition-colors hover:bg-[#1d4ed8] dark:hover:bg-[#1558d6]"
            >
              {primaryCtaLabel}
            </Link>
            <Link
              href={secondaryCtaHref}
              className="inline-flex h-11 items-center rounded-lg border border-slate-200 dark:border-white/15 bg-[#e4e9f2] dark:bg-[#1a1a1f] px-6 text-sm font-medium text-slate-900 dark:text-[#f5f5f7] transition-colors hover:bg-slate-200/80 dark:hover:bg-[#222229]"
            >
              {secondaryCtaLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
