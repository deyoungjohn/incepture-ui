"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Coins,
  CreditCard,
  FileText,
  Globe,
  Layers,
  LayoutDashboard,
  Lock,
  MessageSquare,
  Rocket,
  Shield,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { BtcCoin3D } from "./btc-coin-3d";

export interface ObsidianCryptoLandingProps {
  basePath?: string;
}

const PARTNER_LOGOS = [
  { name: "NodeGrid", icon: Layers },
  { name: "ChainOps", icon: Globe },
  { name: "Blockline", icon: Shield },
  { name: "MeshCore", icon: BarChart3 },
  { name: "RelayHub", icon: Zap },
];

const JOURNEY_TABS = [
  {
    id: "dashboard",
    label: "Dashboard Overview",
    icon: LayoutDashboard,
    heading: "Experience Crypto\nmade easy",
    copy: "Monitor real-time liquidity, multi-chain balances, and execution analytics inside one distraction-free terminal.",
    balance: "$159,461.50",
    bars: [28, 42, 34, 58, 46, 72, 61, 86, 54, 78, 66, 92, 49, 70, 84, 62],
  },
  {
    id: "invoices",
    label: "Invoice Management",
    icon: FileText,
    heading: "Global Crypto\nInvoicing",
    copy: "Issue multi-currency settlement requests with automatic conversion tracking and instant receipt verification.",
    balance: "$84,210.00",
    bars: [36, 48, 52, 40, 66, 58, 74, 62, 80, 70, 56, 84, 68, 76, 64, 88],
  },
  {
    id: "card",
    label: "Debit Card Integration",
    icon: CreditCard,
    heading: "Spend Anywhere\nWith Zero Friction",
    copy: "Issue virtual and physical cards backed directly by your treasury balance with per-card spending controls.",
    balance: "$42,905.80",
    bars: [22, 34, 48, 44, 56, 62, 50, 74, 68, 60, 82, 72, 64, 78, 70, 80],
  },
  {
    id: "trade",
    label: "Trade Options",
    icon: TrendingUp,
    heading: "Institutional\nOrder Routing",
    copy: "Execute spot swaps, limit orders, and automated recurring strategies with deterministic fee transparency.",
    balance: "$218,740.25",
    bars: [44, 38, 64, 52, 78, 68, 84, 72, 90, 62, 86, 74, 94, 78, 88, 96],
  },
] as const;

const UNIVERSE_TOKENS = [
  "BTC", "ETH", "SOL", "ADA", "DOT", "AVAX", "LINK", "ATOM",
  "ARB", "OP", "MATIC", "NEAR", "SUI", "APT", "UNI", "AAVE",
];

function VaultLogoMark() {
  return (
    <span className="inline-flex items-center gap-2 font-semibold tracking-[-0.025em] text-neutral-950 dark:text-white">
      <svg viewBox="0 0 28 20" className="h-4.5 w-6" aria-hidden="true">
        <circle cx="9.5" cy="10" r="6.5" fill="currentColor" />
        <circle cx="18.5" cy="10" r="6.5" fill="currentColor" fillOpacity="0.6" />
      </svg>
      <span className="text-sm">Vault</span>
    </span>
  );
}

export function ObsidianCryptoLanding({
  basePath = "/templates/obsidian-crypto/preview",
}: ObsidianCryptoLandingProps) {
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const activeTab = JOURNEY_TABS[activeTabIdx];

  const linkTo = (sub: string) =>
    basePath ? `${basePath}${sub ? `/${sub}` : ""}` : `/${sub}`;

  return (
    <div
      style={{ ["--accent" as string]: "#ff5a1f" }}
      className="@container w-full bg-[#f8f7f5] dark:bg-black text-neutral-950 dark:text-white selection:bg-[#ff5a1f] selection:text-white [&_*::selection]:bg-[#ff5a1f] [&_*::selection]:text-white transition-colors"
    >
      {/* =====================================================================
          SECTION 1: TOP NAVIGATION + PURE BLACK HERO (ZERO ORANGE GRADIENT)
         ===================================================================== */}
      <section className="relative overflow-hidden border-b border-neutral-200 dark:border-white/10 pb-16 @3xl:pb-24">
        {/* Navbar */}
        <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 @2xl:px-8 py-5">
          <Link href={linkTo("")}>
            <VaultLogoMark />
          </Link>

          <nav
            aria-label="Template navigation"
            className="hidden @3xl:flex items-center gap-7 text-xs font-medium text-neutral-600 dark:text-neutral-400"
          >
            <a href="#security" className="transition hover:text-neutral-950 dark:hover:text-white">
              Security
            </a>
            <Link href={linkTo("how-it-works")} className="transition hover:text-neutral-950 dark:hover:text-white">
              Support
            </Link>
            <Link href={linkTo("docs")} className="transition hover:text-neutral-950 dark:hover:text-white">
              Resources
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle
              start="bottom-up"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 dark:border-white/12 bg-white dark:bg-[#0d0d10] text-neutral-600 dark:text-neutral-300 transition hover:text-neutral-950 dark:hover:text-white cursor-pointer"
            />
            <Link
              href={linkTo("demo")}
              className="hidden @xl:inline-flex items-center gap-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-300 transition hover:text-neutral-950 dark:hover:text-white px-2"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Join Community</span>
            </Link>
            <Link
              href={linkTo("app")}
              className="inline-flex items-center rounded-lg bg-[#ff5a1f] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#e84e15]"
            >
              Download
            </Link>
          </div>
        </header>

        {/* Hero Copy */}
        <div className="mx-auto max-w-5xl px-5 @2xl:px-8 pt-10 @3xl:pt-14 text-center">
          <Link
            href={linkTo("docs")}
            className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 dark:border-white/12 bg-white dark:bg-[#0d0d10] px-4 py-1.5 text-[11px] font-medium text-neutral-700 dark:text-neutral-200 transition hover:border-[#ff5a1f]/50"
          >
            <span>We just raised a $3M seed round</span>
            <ArrowRight className="h-3 w-3 text-[#ff5a1f]" />
          </Link>

          <h1 className="mt-6 text-4xl @2xl:text-5xl @4xl:text-[3.75rem] font-medium tracking-[-0.035em] leading-[1.06] text-neutral-950 dark:text-white">
            <span className="text-neutral-500 dark:text-neutral-400">Step</span> Into The Futur
            <span className="text-neutral-500 dark:text-neutral-400">e</span>
            <br />
            Of Crypto Tradin
            <span className="text-neutral-500 dark:text-neutral-400">g</span>
          </h1>

          <p className="mt-4 max-w-md mx-auto text-xs @2xl:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Move your crypto assets between blockchains in minutes, not hours.
          </p>

          <div className="mt-7">
            <Link
              href={linkTo("app")}
              className="inline-flex items-center gap-2 rounded-xl bg-[#ff5a1f] px-6 py-3 text-xs @2xl:text-sm font-semibold text-white transition hover:bg-[#e84e15]"
            >
              <span>Download App</span>
            </Link>
          </div>
        </div>

        {/* 3-Panel Floating Crypto Trading UI Showcase */}
        <div className="mx-auto max-w-5xl px-5 @2xl:px-8 mt-12">
          <div className="grid grid-cols-1 @3xl:grid-cols-12 items-start gap-4">
            {/* Left Floating Card: Markets */}
            <div className="@3xl:col-span-3 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0b0b0e] p-4 space-y-3.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-neutral-900 dark:text-white">Markets</span>
                <Link href={linkTo("app/markets")} className="text-[#ff5a1f] font-medium">
                  See All
                </Link>
              </div>

              {[
                { sym: "BTC", delta: "+1.8%", price: "$68,850.15", sub: "2.12 BTC", color: "#ff5a1f", pts: "0,18 14,14 26,16 38,8 52,11 64,4" },
                { sym: "ETH", delta: "-0.02%", price: "$3,561.44", sub: "14.5 ETH", color: "#6366f1", pts: "0,10 14,14 26,11 38,16 52,13 64,15" },
              ].map((m) => (
                <div
                  key={m.sym}
                  className="flex items-center justify-between gap-2 rounded-xl border border-neutral-100 dark:border-white/[0.06] bg-neutral-50 dark:bg-[#111115] p-2.5"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      style={{ backgroundColor: `${m.color}22`, color: m.color }}
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold"
                    >
                      {m.sym[0]}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold">{m.sym}</p>
                      <p className="font-mono text-[10px] text-neutral-500">{m.delta}</p>
                    </div>
                  </div>
                  <svg viewBox="0 0 64 22" className="h-5 w-12 shrink-0" fill="none">
                    <polyline points={m.pts} stroke={m.color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="text-right shrink-0">
                    <p className="font-mono text-[11px] font-medium tabular-nums">{m.price}</p>
                    <p className="font-mono text-[9px] text-neutral-500">{m.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Center Main Card: Portfolio Currency Chart */}
            <div className="@3xl:col-span-5 rounded-2xl border border-[#ff5a1f]/40 bg-white dark:bg-[#0b0b0e] p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400">Currency</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                    <span className="text-[#ff5a1f] mr-1">₿</span>$189,460.50
                  </p>
                </div>
                <span className="rounded-lg border border-neutral-200 dark:border-white/12 bg-neutral-50 dark:bg-[#141418] px-2.5 py-1 font-mono text-[10px] text-neutral-600 dark:text-neutral-300">
                  Live Feed
                </span>
              </div>

              {/* Dual-Line SVG Chart */}
              <div className="relative pt-2">
                <svg viewBox="0 0 320 120" className="w-full h-32" fill="none">
                  <path
                    d="M0 95 Q40 82 70 86 T140 66 T210 74 T270 34 T320 48"
                    stroke="#ff5a1f"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M0 104 Q45 94 85 96 T165 78 T235 84 T290 60 T320 66"
                    stroke="currentColor"
                    strokeOpacity="0.25"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <circle cx="270" cy="34" r="4" fill="#ff5a1f" />
                </svg>

                {/* Floating Price Tooltip */}
                <div className="absolute right-8 top-1 rounded-lg border border-neutral-200 dark:border-white/12 bg-white dark:bg-[#141418] px-2.5 py-1 font-mono text-[10px]">
                  <span className="text-[#ff5a1f] font-semibold">BTC</span>{" "}
                  <span className="text-neutral-500">+4.2%</span>
                </div>

                <div className="mt-1 flex justify-between font-mono text-[9px] text-neutral-500">
                  {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"].map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Stacked Cards: Top Gainer + Top Volume */}
            <div className="@3xl:col-span-4 space-y-4">
              {[
                { label: "Top gainer (24h)", value: "USD 104,144.57", pct: "+12.7%", asset: "Bitcoin" },
                { label: "Top volume (24h)", value: "USD 104,144.57", pct: "+8.4%", asset: "Bitcoin" },
              ].map((card) => (
                <div
                  key={card.label}
                  className="rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0b0b0e] p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between text-[10px] text-neutral-500">
                    <span>{card.label}</span>
                    <span className="rounded-full bg-[#ff5a1f]/15 px-2 py-0.5 font-mono text-[10px] font-medium text-[#ff5a1f]">
                      {card.pct}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#ff5a1f] text-[10px] font-bold text-white">
                        ₿
                      </span>
                      <div>
                        <p className="font-mono text-xs font-semibold tabular-nums">{card.value}</p>
                        <p className="text-[10px] text-neutral-500">{card.asset}</p>
                      </div>
                    </div>
                    <svg viewBox="0 0 72 26" className="h-6 w-16 shrink-0" fill="none">
                      <polyline
                        points="0,20 14,16 26,18 40,10 54,14 72,5"
                        stroke="#ff5a1f"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: TRUSTED BUSINESS LOGO STRIP
         ===================================================================== */}
      <section className="mx-auto max-w-5xl px-5 @2xl:px-8 py-12 text-center">
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          Trusted by 40,000+ businesses to scale global treasury
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-neutral-500">
          {PARTNER_LOGOS.map(({ name, icon: Icon }) => (
            <div key={name} className="inline-flex items-center gap-2 text-xs font-semibold">
              <Icon className="h-4 w-4 opacity-70" />
              <span>{name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: INTERACTIVE TABBED JOURNEY ("YOUR JOURNEY TO CRYPTO")
         ===================================================================== */}
      <section className="mx-auto max-w-5xl px-5 @2xl:px-8 py-16 @3xl:py-20">
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-flex rounded-full border border-neutral-200 dark:border-white/12 bg-white dark:bg-[#0d0d10] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#ff5a1f]">
            How it works
          </span>
          <h2 className="mt-3 text-3xl @3xl:text-4xl font-semibold tracking-[-0.03em] leading-[1.12]">
            Your Journey To Crypto
            <br />
            Starts Here
          </h2>
          <p className="mt-3 text-xs @2xl:text-sm text-neutral-600 dark:text-neutral-400">
            Manage portfolios, automate settlements, and issue cards from one unified workspace.
          </p>
        </div>

        {/* 4-Tab Pill Bar */}
        <div className="mt-9 flex flex-nowrap items-center justify-start @3xl:grid @3xl:grid-cols-4 gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0d0d10] p-1.5">
          {JOURNEY_TABS.map((tab, idx) => {
            const Icon = tab.icon;
            const isActive = idx === activeTabIdx;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabIdx(idx)}
                className={`shrink-0 whitespace-nowrap flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition cursor-pointer ${
                  isActive
                    ? "bg-neutral-100 dark:bg-black text-neutral-950 dark:text-white border border-neutral-200 dark:border-white/10"
                    : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
                }`}
              >
                <span
                  className={`inline-flex h-4 w-4 items-center justify-center rounded ${
                    isActive ? "bg-[#ff5a1f]/20 text-[#ff5a1f]" : ""
                  }`}
                >
                  <Icon className="h-3 w-3" />
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Open Canvas + Tablet Candlestick Bezel (matching ref 1:1) */}
        <div className="mt-10 grid grid-cols-1 @3xl:grid-cols-12 items-center gap-8 @3xl:gap-10">
          <div className="@3xl:col-span-5 space-y-5">
            <h3 className="text-3xl @3xl:text-[2.15rem] font-semibold tracking-[-0.03em] leading-[1.12] whitespace-pre-line">
              {activeTab.heading}
            </h3>
            <p className="text-xs @2xl:text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 max-w-sm">
              {activeTab.copy}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href={linkTo("app")}
                className="inline-flex items-center rounded-lg bg-[#ff5a1f] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#e84e15]"
              >
                Sign up
              </Link>
              <Link
                href={linkTo("demo")}
                className="inline-flex items-center rounded-lg border border-neutral-200 dark:border-white/12 bg-white dark:bg-[#0d0d10] px-5 py-2.5 text-xs font-medium text-neutral-900 dark:text-white transition hover:bg-neutral-100 dark:hover:bg-[#17171c]"
              >
                Get Started
              </Link>
            </div>
          </div>

          {/* Dark Tablet Bezel Frame with Candlestick + Volume Histogram */}
          <div className="@3xl:col-span-7 rounded-2xl border border-neutral-200 dark:border-white/10 bg-neutral-100 dark:bg-[#141418] p-2.5 @2xl:p-3">
            <div className="rounded-xl border border-neutral-200 dark:border-white/[0.08] bg-white dark:bg-[#070709] p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] text-neutral-500">Overview</p>
                  <p className="mt-1 flex items-center gap-2 font-mono text-2xl font-semibold tracking-tight tabular-nums">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#ff5a1f] text-[10px] font-bold text-white">
                      ₿
                    </span>
                    <span>{activeTab.balance}</span>
                  </p>
                </div>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#ff5a1f]/15 text-[#ff5a1f] font-mono text-[10px] font-bold">
                  ↗
                </span>
              </div>

              {/* Multi-Series Candlestick + Volume Chart */}
              <div className="mt-5 flex gap-3">
                <div className="hidden @xl:flex flex-col justify-between py-1 font-mono text-[9px] text-neutral-500 tabular-nums">
                  <span>120k</span>
                  <span>80k</span>
                  <span>40k</span>
                  <span>20k</span>
                  <span>0</span>
                </div>

                <div className="flex-1">
                  <svg viewBox="0 0 360 150" className="w-full h-40" fill="none">
                    {/* Subtle horizontal grid */}
                    {[25, 55, 85, 115].map((y) => (
                      <line
                        key={y}
                        x1="0"
                        y1={y}
                        x2="360"
                        y2={y}
                        stroke="currentColor"
                        strokeOpacity="0.06"
                        strokeDasharray="2 3"
                      />
                    ))}

                    {/* Candlesticks + bottom volume histogram */}
                    {activeTab.bars.map((val, i) => {
                      const x = 10 + i * 22;
                      const isOrange = i % 2 === 0;
                      const bodyHeight = Math.max(12, Math.round(val * 0.42));
                      const bodyTop = Math.max(12, 112 - val);
                      const wickTop = Math.max(6, bodyTop - 11);
                      const wickBottom = Math.min(122, bodyTop + bodyHeight + 10);
                      const volH = Math.max(6, Math.round(val * 0.22));
                      return (
                        <g key={i}>
                          {/* Bottom volume bar */}
                          <rect
                            x={x - 3}
                            y={148 - volH}
                            width="6"
                            height={volH}
                            rx="1"
                            fill="currentColor"
                            fillOpacity="0.16"
                          />
                          {/* Candlestick wick */}
                          <line
                            x1={x}
                            y1={wickTop}
                            x2={x}
                            y2={wickBottom}
                            stroke={isOrange ? "#ff5a1f" : "#d4d4d8"}
                            strokeOpacity={isOrange ? "0.75" : "0.55"}
                            strokeWidth="1.2"
                          />
                          {/* Candlestick body */}
                          <rect
                            x={x - 3.5}
                            y={bodyTop}
                            width="7"
                            height={bodyHeight}
                            rx="1.5"
                            fill={isOrange ? "#ff5a1f" : "#e5e5e7"}
                          />
                        </g>
                      );
                    })}
                  </svg>

                  <div className="mt-1 flex justify-between font-mono text-[9px] text-neutral-500">
                    {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"].map((m) => (
                      <span key={m}>{m}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: ASYMMETRIC 4-CARD BENTO ("SETTING A NEW STANDARD")
                     ZERO ORANGE BACKDROP GRADIENT
         ===================================================================== */}
      <section id="security" className="mx-auto max-w-5xl px-5 @2xl:px-8 py-16 @3xl:py-20">
        <div className="text-center max-w-xl mx-auto">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#ff5a1f]">
            How it works
          </span>
          <h2 className="mt-2.5 text-3xl @3xl:text-4xl font-semibold tracking-[-0.03em] leading-[1.12]">
            Setting A New Standard
            <br />
            In Digital Trading
          </h2>
          <p className="mt-3 text-xs @2xl:text-sm text-neutral-600 dark:text-neutral-400">
            Engineered for speed, transparent fees, multi-chain liquidity, and institutional security.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 @3xl:grid-cols-3 gap-4 items-stretch">
          {/* Left Tall Card: Lightning Fast (Dot-grid matrix + crisp 6-sided SVG Hexagon + Orange Rocket) */}
          <div className="relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0b0b0e] p-6 flex flex-col justify-between min-h-[360px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-35 dark:opacity-25"
              style={{
                backgroundImage:
                  "radial-gradient(circle, currentColor 1px, transparent 1px)",
                backgroundSize: "14px 14px",
                maskImage: "radial-gradient(circle at 50% 42%, black 18%, transparent 68%)",
              }}
            />
            <div className="relative flex-1 flex items-center justify-center py-6">
              <div className="relative flex h-32 w-28 items-center justify-center">
                <svg viewBox="0 0 112 128" className="absolute inset-0 h-full w-full" fill="none">
                  <polygon
                    points="56,3 108,33 108,95 56,125 4,95 4,33"
                    className="fill-neutral-100 dark:fill-[#111115] stroke-neutral-300 dark:stroke-white/18"
                    strokeWidth="1.5"
                  />
                </svg>
                <Rocket className="relative z-10 h-9 w-9 text-[#ff5a1f]" />
              </div>
            </div>
            <div className="relative z-10">
              <h3 className="text-sm font-semibold">Lightning Fast</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                Bypass waiting hours for verification. Complete transfers in minutes.
              </p>
            </div>
          </div>

          {/* Center Stacked 2 Cards: Low Fees + Multi-Chain Support */}
          <div className="flex flex-col gap-4">
            <div className="flex-1 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0b0b0e] p-6 flex flex-col justify-between">
              <div className="flex items-center justify-center gap-6 py-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#ff5a1f]/80">
                  <Coins className="h-4.5 w-4.5" />
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#ff5a1f] text-white">
                  <Zap className="h-4 w-4" />
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#ff5a1f]/80">
                  <Wallet className="h-4.5 w-4.5" />
                </span>
              </div>
              <div>
                <h3 className="text-sm font-semibold">Low Fees</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                  Enjoy competitive fees that don&apos;t eat into your profits.
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden flex-1 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0b0b0e] p-6 flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, currentColor 1px, transparent 1px)",
                  backgroundSize: "12px 12px",
                  maskImage: "radial-gradient(circle at 50% 35%, black 15%, transparent 65%)",
                }}
              />
              <div className="relative flex items-center justify-center py-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ff5a1f] text-white border border-white/20">
                  <Layers className="h-5 w-5" />
                </span>
              </div>
              <div className="relative z-10">
                <h3 className="text-sm font-semibold">Multi-Chain Support</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                  Transfer across major blockchains seamlessly from one unified balance.
                </p>
              </div>
            </div>
          </div>

          {/* Right Tall Card: Secure Transactions (Layered 3D stacked dark glass vault cards + outline Shield/Lock) */}
          <div className="relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0b0b0e] p-6 flex flex-col justify-between min-h-[360px]">
            <div className="relative flex-1 flex items-center justify-center py-6">
              <div className="relative w-48 h-40">
                {/* Back stacked card 2 */}
                <div className="absolute -top-3 inset-x-4 h-full rounded-2xl border border-neutral-200 dark:border-white/[0.06] bg-neutral-100/60 dark:bg-white/[0.02]" />
                {/* Back stacked card 1 */}
                <div className="absolute -top-1.5 inset-x-2 h-full rounded-2xl border border-neutral-200 dark:border-white/[0.08] bg-neutral-100/80 dark:bg-white/[0.03]" />
                {/* Front vault sheet with large outline Shield + Lock */}
                <div className="relative flex h-full w-full items-center justify-center rounded-2xl border border-neutral-200 dark:border-white/12 bg-gradient-to-b from-neutral-50 to-white dark:from-[#17171c] dark:to-[#0d0d10]">
                  <div className="relative flex items-center justify-center">
                    <Shield className="h-20 w-20 stroke-[1.1] text-neutral-300 dark:text-white/22" />
                    <Lock className="absolute h-7 w-7 stroke-[1.5] text-neutral-500 dark:text-white/45" />
                  </div>
                </div>
              </div>
            </div>
            <div className="relative z-10">
              <h3 className="text-sm font-semibold">Secure Transactions</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                End-to-end encryption with decentralized validation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: ENTIRE CRYPTO UNIVERSE (TOKEN MATRIX + GOLD COIN CENTER)
         ===================================================================== */}
      <section className="mx-auto max-w-5xl px-5 @2xl:px-8 py-16 @3xl:py-20 text-center">
        <span className="inline-flex rounded-full border border-neutral-200 dark:border-white/12 bg-white dark:bg-[#0d0d10] px-3 py-1 font-mono text-[10px] text-neutral-600 dark:text-neutral-300">
          250+ Digital Assets
        </span>
        <h2 className="mt-3 text-3xl @3xl:text-4xl font-semibold tracking-[-0.03em]">
          Entire Crypto Universe
        </h2>

        {/* Circular Token Matrix flanking Three.js 3D Sculpted Gold Coin */}
        <div className="relative mt-10 flex items-center justify-center overflow-hidden py-6">
          <div
            className="grid grid-cols-4 @2xl:grid-cols-8 gap-3.5 max-w-4xl w-full"
            style={{
              maskImage:
                "linear-gradient(90deg, transparent 0%, black 16%, black 84%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent 0%, black 16%, black 84%, transparent 100%)",
            }}
          >
            {UNIVERSE_TOKENS.map((sym) => (
              <div key={sym} className="flex items-center justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0e0e12] font-mono text-[10px] font-semibold text-neutral-600 dark:text-neutral-400">
                  {sym}
                </div>
              </div>
            ))}
          </div>

          {/* Center Three.js 3D Sculpted Metallic Gold Coin */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <BtcCoin3D size={172} />
          </div>
        </div>

        <p className="mt-6 max-w-lg mx-auto text-xs @2xl:text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          Access deep cross-chain liquidity across 250+ tokens with real-time price routing and
          zero manual bridging steps.
        </p>
      </section>

      {/* =====================================================================
          SECTION 6: WEB3 WALLET ENCRYPTION SPLIT (MATCHING REF 1:1)
         ===================================================================== */}
      <section className="mx-auto max-w-5xl px-5 @2xl:px-8 py-16 @3xl:py-20">
        <div className="grid grid-cols-1 @3xl:grid-cols-12 items-center gap-10">
          <div className="@3xl:col-span-5 space-y-5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 dark:border-white/15 bg-neutral-100 dark:bg-[#141418] text-[#ff5a1f]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <h2 className="text-3xl @3xl:text-[2.45rem] font-semibold tracking-[-0.03em] leading-[1.08]">
              Encryption built
              <br />
              on Web3 wallet for
              <br />
              crypto
            </h2>
            <p className="text-xs @2xl:text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 max-w-sm">
              Transfer across major blockchains seamlessly with local hardware-grade signing and
              zero custodial exposure.
            </p>
            <Link
              href={linkTo("app/wallet")}
              className="inline-flex items-center gap-2 rounded-lg bg-[#ff5a1f] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#e84e15]"
            >
              <span>Launch Web3 Wallet</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Right 2-Tier Dark Terminal Stack */}
          <div className="@3xl:col-span-7 space-y-3.5">
            {/* Top Full-Width Balance + Dual-Wave Chart Card */}
            <div className="rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0b0b0e] p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] text-neutral-500">Balance</p>
                  <p className="mt-1 flex items-center gap-1.5 font-mono text-lg font-semibold tabular-nums">
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-500 text-[9px] font-bold">
                      $
                    </span>
                    <span>$159,461.50</span>
                  </p>
                </div>
                <div className="flex items-center gap-1 font-mono text-[9px]">
                  {["1D", "1W", "1M", "1Y"].map((tf, i) => (
                    <span
                      key={tf}
                      className={`rounded px-2 py-0.5 ${
                        i === 2
                          ? "bg-neutral-200 dark:bg-white/12 text-neutral-900 dark:text-white"
                          : "text-neutral-500"
                      }`}
                    >
                      {tf}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative mt-3">
                <svg viewBox="0 0 360 95" className="w-full h-24" fill="none">
                  <path
                    d="M0 78 Q38 64 72 70 T148 44 T218 58 T288 30 T360 44"
                    stroke="#ff5a1f"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M0 84 Q42 74 86 76 T166 56 T244 64 T312 46 T360 52"
                    stroke="currentColor"
                    strokeOpacity="0.25"
                    strokeWidth="1.3"
                  />
                  <circle cx="148" cy="44" r="3.5" fill="#ff5a1f" />
                </svg>
                <div className="absolute left-[38%] top-1 rounded-md border border-neutral-200 dark:border-white/12 bg-white dark:bg-[#141418] px-2 py-0.5 font-mono text-[9px]">
                  <span className="text-[#ff5a1f] font-semibold">BTC</span> +4.2%
                </div>
              </div>
            </div>

            {/* Bottom 2-Column Split: Your Balance Action Card + Asset Allocation Card */}
            <div className="grid grid-cols-1 @xl:grid-cols-2 gap-3.5">
              {/* Bottom-Left: Balance + Full Orange Segmented Bar + BTC Row */}
              <div className="rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0b0b0e] p-4 space-y-3.5">
                <div>
                  <p className="text-[10px] text-neutral-500">Your balance</p>
                  <p className="mt-1 font-mono text-xl font-semibold tabular-nums">
                    $18,599.50
                  </p>
                </div>

                {/* Orange Segmented Action Pill */}
                <div className="grid grid-cols-3 divide-x divide-white/25 rounded-lg bg-[#ff5a1f] py-1.5 text-center text-[10px] font-semibold text-white">
                  <span>Deposit</span>
                  <span>Withdraw</span>
                  <span>Swap</span>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-neutral-100 dark:border-white/[0.06] text-[10px]">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-500/20 text-amber-500 font-bold">
                      ₿
                    </span>
                    <span className="font-mono font-medium">BTC</span>
                  </div>
                  <svg viewBox="0 0 56 18" className="h-4 w-12" fill="none">
                    <polyline
                      points="0,14 14,10 28,12 42,5 56,8"
                      stroke="#ff5a1f"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="font-mono tabular-nums text-neutral-600 dark:text-neutral-300">
                    $68,850
                  </span>
                </div>
              </div>

              {/* Bottom-Right: Dual Asset Allocation Card */}
              <div className="rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0b0b0e] p-4 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="flex items-center gap-1.5 font-mono text-xs font-semibold tabular-nums">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5a1f]" />
                      <span>89,804.2</span>
                    </p>
                    <p className="mt-0.5 text-[10px] text-neutral-500">Spot Liquidity</p>
                  </div>
                  <svg viewBox="0 0 52 20" className="h-5 w-12" fill="none">
                    <polyline
                      points="0,16 12,12 24,14 38,6 52,9"
                      stroke="#6366f1"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {/* Segmented Orange Progress Bar */}
                <div className="flex gap-1 h-2">
                  {[1, 1, 1, 1, 1, 0.5, 0.25, 0.25].map((op, i) => (
                    <span
                      key={i}
                      style={{ opacity: op }}
                      className="flex-1 rounded-sm bg-[#ff5a1f]"
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-neutral-100 dark:border-white/[0.06]">
                  <p className="flex items-center gap-1.5 font-mono text-xs font-semibold tabular-nums">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span>25,804.2</span>
                  </p>
                  <span className="font-mono text-[10px] text-[#ff5a1f]">+6.4%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: MINIMAL FOOTER
         ===================================================================== */}
      <footer className="border-t border-neutral-200 dark:border-white/10 py-10">
        <div className="mx-auto max-w-5xl px-5 @2xl:px-8 flex flex-col @2xl:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <VaultLogoMark />
          <div className="flex flex-wrap items-center gap-6">
            <Link href={linkTo("app")} className="hover:text-[#ff5a1f]">
              Terminal
            </Link>
            <Link href={linkTo("how-it-works")} className="hover:text-[#ff5a1f]">
              How It Works
            </Link>
            <Link href={linkTo("demo")} className="hover:text-[#ff5a1f]">
              Demo
            </Link>
            <Link href={linkTo("docs")} className="hover:text-[#ff5a1f]">
              Docs
            </Link>
          </div>
          <p className="font-mono text-[11px]">© 2026 Vault.</p>
        </div>
      </footer>
    </div>
  );
}
