"use client";

import { useState, type CSSProperties } from "react";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Cpu,
  KeyRound,
  Lightbulb,
  Menu,
  Sparkles,
  X,
} from "lucide-react";

export interface AuroraHeroProps {
  accentColor?: string;
  brandName?: string;
  badgeText?: string;
  headlineTop?: string;
  headlineBottom?: string;
  subtitle?: string;
  ctaLabel?: string;
  trustedLabel?: string;
}

const NAV_LINKS = ["Home", "About", "Features", "Pricing", "Blog", "Pages"];

const FEATURE_PILLS_ROW_1 = [
  { label: "Actionable Tips", icon: Lightbulb },
  { label: "Secure Data", icon: KeyRound },
  { label: "AI Suggestions", icon: Sparkles },
];

const FEATURE_PILLS_ROW_2 = [
  { label: "Time Analysis", icon: Clock },
  { label: "Deep Learning", icon: Cpu },
];

const LEFT_CARD_ROWS = [
  { amount: "$640.00", status: "In Progress", color: "#38bdf8" },
  { amount: "$781.00", status: "Complete", color: "#4ade80" },
  { amount: "$609.00", status: "Pending", color: "#fbbf24" },
  { amount: "$453.00", status: "Approved", color: "#34d399" },
  { amount: "$707.00", status: "Rejected", color: "#f87171" },
];

const RIGHT_CARD_ROWS = [
  { name: "Alexis Cooper", ref: "458796", tone: "#f59e0b" },
  { name: "Ava Robinson", ref: "5647854", tone: "#38bdf8" },
  { name: "Taylor Wong", ref: "254789451", tone: "#a78bfa" },
  { name: "Liam Brooks", ref: "55178944", tone: "#34d399" },
  { name: "Maya Chen", ref: "654789445", tone: "#f472b6" },
];

export function AuroraHero({
  accentColor = "#42b84a",
  brandName = "SynthChat",
  badgeText = "Intelligent AI Tools",
  headlineTop = "Powerful Features",
  headlineBottom = "Built for Modern Teams",
  subtitle = "Experience advanced AI capabilities designed to streamline tasks, boost productivity, and deliver smarter user interactions instantly.",
  ctaLabel = "Get Started",
  trustedLabel = "Trusted by 90M+ Users",
}: AuroraHeroProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const themeVars = {
    "--hero-accent": accentColor,
  } as CSSProperties;

  return (
    <section
      style={themeVars}
      className="@container relative w-full overflow-hidden bg-[#060807] text-white"
    >
      {/* Vertical fluted aurora light curtain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[72%]"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 72% 68% at 50% 0%, color-mix(in srgb, var(--hero-accent) 72%, transparent) 0%, color-mix(in srgb, var(--hero-accent) 26%, transparent) 48%, transparent 78%),
            repeating-linear-gradient(
              90deg,
              color-mix(in srgb, var(--hero-accent) 28%, transparent) 0px,
              color-mix(in srgb, var(--hero-accent) 8%, transparent) 38px,
              rgba(0, 0, 0, 0.42) 74px,
              color-mix(in srgb, var(--hero-accent) 22%, transparent) 110px
            )
          `,
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Top Navigation */}
      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 @2xl:px-8 pt-5 @2xl:pt-6 pb-4">
        <a href="#top" className="inline-flex items-center gap-2 shrink-0">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg shadow-lg"
            style={{
              background:
                "linear-gradient(145deg, color-mix(in srgb, var(--hero-accent) 95%, white), color-mix(in srgb, var(--hero-accent) 65%, black))",
              boxShadow:
                "0 0 22px color-mix(in srgb, var(--hero-accent) 45%, transparent)",
            }}
          >
            <svg className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 2.5L16.5 9L10 15.5L3.5 9L10 2.5Z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M10 6L13 9L10 12L7 9L10 6Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className="text-base font-semibold tracking-tight text-white">
            {brandName}
          </span>
        </a>

        <nav className="hidden @3xl:flex items-center gap-7 text-sm text-white/80">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="inline-flex items-center gap-1 transition hover:text-white"
            >
              <span>{link}</span>
              {link === "Pages" && <ChevronDown className="h-3.5 w-3.5 opacity-75" />}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#start"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 @2xl:px-5 py-2 @2xl:py-2.5 text-xs @2xl:text-sm font-medium text-white transition hover:brightness-110"
            style={{
              background:
                "linear-gradient(180deg, color-mix(in srgb, var(--hero-accent) 88%, white 18%) 0%, color-mix(in srgb, var(--hero-accent) 82%, black 22%) 100%)",
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.45), 0 8px 24px -6px color-mix(in srgb, var(--hero-accent) 65%, transparent)",
            }}
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="inline-flex @3xl:hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-sm cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="relative z-20 mx-4 mb-4 rounded-2xl border border-white/15 bg-black/85 p-4 backdrop-blur-md @3xl:hidden">
          <nav className="flex flex-col gap-3 text-sm text-white/85">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1"
              >
                {link}
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* Main Hero Copy & Feature Pills */}
      <div className="relative z-10 mx-auto max-w-4xl px-5 @2xl:px-8 pt-10 @2xl:pt-16 pb-14 @2xl:pb-24 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-black/55 px-4 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md">
          <Sparkles
            className="h-3.5 w-3.5"
            style={{ color: "var(--hero-accent)" }}
          />
          <span>{badgeText}</span>
        </div>

        <h1 className="mt-6 text-3xl @2xl:text-5xl @5xl:text-[3.5rem] font-semibold tracking-[-0.035em] leading-[1.08] text-white">
          <span className="block">{headlineTop}</span>
          <span className="block">{headlineBottom}</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm @2xl:text-base text-white/65 leading-relaxed">
          {subtitle}
        </p>

        {/* Staggered 2-row feature pills */}
        <div className="mt-9 @2xl:mt-12 flex flex-col items-center gap-2.5 @2xl:gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2 @2xl:gap-3">
            {FEATURE_PILLS_ROW_1.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3.5 @2xl:px-4 py-2 text-xs @2xl:text-sm text-white/90 backdrop-blur-md transition hover:border-white/20 hover:bg-white/[0.1]"
              >
                <Icon
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--hero-accent)" }}
                />
                <span>{label}</span>
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 @2xl:gap-3">
            {FEATURE_PILLS_ROW_2.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3.5 @2xl:px-4 py-2 text-xs @2xl:text-sm text-white/90 backdrop-blur-md transition hover:border-white/20 hover:bg-white/[0.1]"
              >
                <Icon
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--hero-accent)" }}
                />
                <span>{label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Tilted Edge Cards (Desktop containers >= 1024px) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden @5xl:block absolute -left-10 bottom-20 w-56 -rotate-[18deg] rounded-2xl border bg-[#0e110f]/90 p-4 shadow-2xl backdrop-blur-md"
        style={{
          borderColor: "color-mix(in srgb, var(--hero-accent) 45%, transparent)",
        }}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[10px] text-white/45">
          <span>Amount</span>
          <span>Status</span>
        </div>
        <div className="mt-2.5 space-y-2 text-[11px]">
          {LEFT_CARD_ROWS.map((row) => (
            <div key={row.amount} className="flex items-center justify-between">
              <span className="font-mono text-white/80">{row.amount}</span>
              <span
                className="inline-flex items-center gap-1.5 text-[10px]"
                style={{ color: row.color }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: row.color }}
                />
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none hidden @5xl:block absolute -right-10 bottom-20 w-60 rotate-[18deg] rounded-2xl border bg-[#0e110f]/90 p-4 shadow-2xl backdrop-blur-md"
        style={{
          borderColor: "color-mix(in srgb, var(--hero-accent) 45%, transparent)",
        }}
      >
        <p className="border-b border-white/10 pb-2 text-[11px] font-medium text-white/80">
          Transactions History
        </p>
        <div className="mt-2.5 space-y-2 text-[11px]">
          {RIGHT_CARD_ROWS.map((row) => (
            <div key={row.ref} className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-white/80">
                <span
                  className="h-4 w-4 rounded-full text-[9px] font-semibold text-black flex items-center justify-center"
                  style={{ backgroundColor: row.tone }}
                >
                  {row.name[0]}
                </span>
                <span className="truncate max-w-[96px]">{row.name}</span>
              </span>
              <span className="font-mono text-[10px] text-white/45">{row.ref}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Trusted By & Logo Strip */}
      <div className="relative z-10 mx-auto max-w-5xl px-5 @2xl:px-8 pb-12">
        <div className="flex items-center justify-center gap-4 text-xs text-white/75">
          <span className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent to-white/25" />
          <span className="h-1 w-1 rounded-full bg-white/70" />
          <span className="whitespace-nowrap">{trustedLabel}</span>
          <span className="h-1 w-1 rounded-full bg-white/70" />
          <span className="h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent to-white/25" />
        </div>

        <div className="mt-7 grid grid-cols-2 @2xl:grid-cols-3 @3xl:grid-cols-5 items-center justify-items-center gap-6 text-white/60">
          {[
            { id: "logo-1", shape: "circle" },
            { id: "logo-2", shape: "diamond" },
            { id: "logo-3", shape: "burst" },
            { id: "logo-4", shape: "gear" },
            { id: "logo-5", shape: "rays" },
          ].map((logo) => (
            <div
              key={logo.id}
              className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight opacity-75 transition hover:opacity-100"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                {logo.shape === "circle" && (
                  <path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9Zm2.2 12.2a3.8 3.8 0 1 1 0-6.4 3.8 3.8 0 0 1 0 6.4Z" />
                )}
                {logo.shape === "diamond" && (
                  <path d="M12 2 22 12 12 22 2 12 12 2Zm0 4.2L6.2 12 12 17.8 17.8 12 12 6.2Z" />
                )}
                {logo.shape === "burst" && (
                  <path d="M11 2h2v7h-2V2Zm0 13h2v7h-2v-7ZM2 11h7v2H2v-2Zm13 0h7v2h-7v-2ZM4.9 6.3l1.4-1.4 4.9 4.9-1.4 1.4-4.9-4.9Zm7.9 7.9 1.4-1.4 4.9 4.9-1.4 1.4-4.9-4.9Zm4.9-9.3 1.4 1.4-4.9 4.9-1.4-1.4 4.9-4.9ZM9.8 12.8l1.4 1.4-4.9 4.9-1.4-1.4 4.9-4.9Z" />
                )}
                {logo.shape === "gear" && (
                  <path d="M12 4a8 8 0 1 0 8 8 8 8 0 0 0-8-8Zm0 4.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2Z" />
                )}
                {logo.shape === "rays" && (
                  <path d="M12 2a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1Zm0 13a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0v-5a1 1 0 0 1 1-1ZM3 11h5a1 1 0 1 1 0 2H3a1 1 0 1 1 0-2Zm13 0h5a1 1 0 1 1 0 2h-5a1 1 0 1 1 0-2Z" />
                )}
              </svg>
              <span>Logoipsum</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
