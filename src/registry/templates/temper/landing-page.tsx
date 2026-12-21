"use client";

import "./tokens.css";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  Activity,
  BarChart3,
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  LayoutGrid,
  Lock,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ThemeToggle } from "@/components/theme-toggle";
import { TemperTrustShowcase } from "@/registry/temper-trust-showcase";
import { TemperClosingCta } from "@/registry/temper-closing-cta";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

function TemperLogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-[10px] bg-[var(--tp-accent)] text-[var(--tp-accent-ink)] shadow-sm ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="size-6" fill="none" aria-hidden="true">
        <rect x="30" y="10" width="4" height="7" rx="1.5" fill="currentColor" opacity="0.72" />
        <path d="M12 16H41L36 25H16L12 16Z" fill="currentColor" />
        <path d="M44 16H52L48 25H39L44 16Z" fill="currentColor" />
        <rect x="27" y="28" width="10" height="19" rx="2.5" fill="currentColor" />
        <rect x="30" y="49" width="4" height="6" rx="1.5" fill="currentColor" opacity="0.72" />
      </svg>
    </span>
  );
}

const HERO_MOCK_ROWS = [
  {
    type: "Firewall Blocked",
    blocked: true,
    route: "GOOGLx to USDC · Daily spend cap ($6.00) reached.",
    notional: "$1.00",
    status: "Blocked",
    tone: "danger" as const,
    tx: "Offchain",
  },
  {
    type: "Live Swap",
    blocked: false,
    route: "Atomic GOOGLx → USDC sell verified onchain",
    notional: "$0.97",
    status: "Confirmed",
    tone: "success" as const,
    tx: "3mUr…nnvg",
  },
  {
    type: "Live Swap",
    blocked: false,
    route: "Atomic USDC → METAx buy verified onchain",
    notional: "$1.00",
    status: "Confirmed",
    tone: "success" as const,
    tx: "2n2n…1FBu",
  },
  {
    type: "Policy Setup",
    blocked: false,
    route: "Onchain Risk Firewall Policy PDA initialized",
    notional: "$6.00",
    status: "Initialized",
    tone: "info" as const,
    tx: "5vB2…4pMj",
  },
];

function HeroOverviewMock() {
  return (
    <div
      aria-label="Temper Overview workspace preview"
      className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[16px] border border-[var(--tp-border)] bg-[var(--tp-bg)] text-left shadow-[0_24px_60px_rgba(0,0,0,0.14)] dark:shadow-[0_28px_70px_rgba(0,0,0,0.55)]"
    >
      <div className="flex min-h-[380px]">
        {/* Left App Sidebar */}
        <div className="hidden w-44 shrink-0 flex-col justify-between border-r border-[var(--tp-border)] bg-[var(--tp-surface)] p-3 md:flex">
          <div className="space-y-3">
            <div className="flex items-center gap-2 px-1">
              <TemperLogoMark className="size-6" />
              <span className="text-[13px] font-semibold tracking-[-0.02em]">Temper</span>
            </div>

            <div className="flex items-center gap-1.5 rounded-[8px] border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] px-2.5 py-1.5 text-[11px] text-[var(--tp-muted)]">
              <Search className="size-3 shrink-0" />
              <span>Search</span>
            </div>

            <div className="space-y-1 text-[11.5px]">
              <div className="flex items-center gap-2 rounded-[8px] bg-[var(--tp-accent)]/15 px-2.5 py-1.5 font-semibold text-[var(--tp-accent-text)]">
                <LayoutGrid className="size-3.5 shrink-0" />
                <span>Overview</span>
              </div>
              <div className="flex items-center gap-2 rounded-[8px] px-2.5 py-1.5 text-[var(--tp-muted)]">
                <Activity className="size-3.5 shrink-0" />
                <span>Terminal</span>
              </div>
              <div className="flex items-center gap-2 rounded-[8px] px-2.5 py-1.5 text-[var(--tp-muted)]">
                <Code2 className="size-3.5 shrink-0" />
                <span>Backtester</span>
              </div>
            </div>
          </div>

          <div className="rounded-[10px] border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] px-2.5 py-2">
            <p className="text-[10.5px] font-semibold tabular-nums">BKWz…k36d</p>
            <p className="text-[9.5px] text-[var(--tp-muted)]">Jupiter · Mainnet</p>
          </div>
        </div>

        {/* Main Overview Canvas */}
        <div className="min-w-0 flex-1 space-y-3.5 bg-[var(--tp-bg)] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[var(--tp-border)] bg-[var(--tp-surface)] px-4 py-3">
            <div>
              <p className="text-base font-semibold tracking-[-0.02em]">Overview</p>
              <p className="text-[11px] text-[var(--tp-muted)]">
                Backtest Pine Script strategies against Solana tokenized equities, enforce onchain
                risk policies, and execute automated Jupiter swaps.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] px-2.5 py-1 text-[10.5px] font-medium">
              <span className="size-1.5 rounded-full bg-[var(--tp-success)]" />
              Live Solana Telemetry
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[12px] border border-[var(--tp-border)] bg-[var(--tp-surface)] p-3.5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-semibold">
                  <Activity className="size-3.5 text-[var(--tp-muted)]" />
                  Terminal
                </span>
                <span className="text-[10.5px] font-medium text-[var(--tp-muted)]">6 Active</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 rounded-[8px] border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] px-3 py-2 text-[10.5px]">
                <div>
                  <p className="text-[var(--tp-muted)]">Active Bots</p>
                  <p className="mt-0.5 text-xs font-semibold tabular-nums">6</p>
                </div>
                <div>
                  <p className="text-[var(--tp-muted)]">Equities</p>
                  <p className="mt-0.5 text-xs font-semibold tabular-nums">41</p>
                </div>
                <div>
                  <p className="text-[var(--tp-muted)]">Basis Cap</p>
                  <p className="mt-0.5 text-xs font-semibold tabular-nums">±75 bps</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5 text-[10.5px]">
                <span className="rounded-[7px] bg-[var(--tp-accent)] px-2.5 py-1 font-medium text-[var(--tp-accent-ink)]">
                  Open Terminal
                </span>
                <span className="rounded-[7px] border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] px-2.5 py-1 font-medium">
                  Risk Firewall
                </span>
                <span className="rounded-[7px] border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] px-2.5 py-1 font-medium">
                  Markets
                </span>
              </div>
            </div>

            <div className="rounded-[12px] border border-[var(--tp-border)] bg-[var(--tp-surface)] p-3.5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-semibold">
                  <Code2 className="size-3.5 text-[var(--tp-muted)]" />
                  Backtester
                </span>
                <span className="text-[10.5px] font-medium text-[var(--tp-muted)]">10 Presets</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 rounded-[8px] border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] px-3 py-2 text-[10.5px]">
                <div>
                  <p className="text-[var(--tp-muted)]">Presets</p>
                  <p className="mt-0.5 text-xs font-semibold tabular-nums">10</p>
                </div>
                <div>
                  <p className="text-[var(--tp-muted)]">Max Candles</p>
                  <p className="mt-0.5 text-xs font-semibold tabular-nums">1,000</p>
                </div>
                <div>
                  <p className="text-[var(--tp-muted)]">Holdout Split</p>
                  <p className="mt-0.5 text-xs font-semibold tabular-nums">70 / 30</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5 text-[10.5px]">
                <span className="rounded-[7px] border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] px-2.5 py-1 font-medium">
                  Open Backtester
                </span>
                <span className="rounded-[7px] border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] px-2.5 py-1 font-medium">
                  Strategies
                </span>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[12px] border border-[var(--tp-border)] bg-[var(--tp-surface)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tp-border)] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold">Executed Transactions</span>
                <span className="rounded-full bg-[var(--tp-bg-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--tp-muted)] tabular-nums">
                  131
                </span>
              </div>
              <div className="flex items-center gap-1 text-[10px]">
                <span className="rounded-full bg-[var(--tp-accent)] px-2.5 py-0.5 font-medium text-[var(--tp-accent-ink)]">
                  All
                </span>
                <span className="rounded-full px-2 py-0.5 text-[var(--tp-muted)]">Swaps</span>
                <span className="rounded-full px-2 py-0.5 text-[var(--tp-muted)]">Policies</span>
                <span className="rounded-full px-2 py-0.5 text-[var(--tp-muted)]">Blocked</span>
              </div>
            </div>

            <div className="divide-y divide-[var(--tp-border)] text-[11px]">
              {HERO_MOCK_ROWS.map((row, idx) => (
                <div key={idx} className="grid grid-cols-12 items-center gap-2 px-4 py-2">
                  <div className="col-span-4 flex items-center gap-1.5 truncate sm:col-span-3">
                    {row.blocked ? (
                      <ShieldAlert className="size-3.5 shrink-0 text-[var(--tp-danger)]" />
                    ) : (
                      <CheckCircle2 className="size-3.5 shrink-0 text-[var(--tp-success)]" />
                    )}
                    <span className="truncate font-medium">{row.type}</span>
                  </div>
                  <div className="col-span-4 hidden truncate text-[var(--tp-muted)] sm:block">
                    {row.route}
                  </div>
                  <div className="col-span-3 text-right font-medium tabular-nums sm:col-span-1">
                    {row.notional}
                  </div>
                  <div className="col-span-3 flex justify-end sm:col-span-2">
                    <span
                      className={
                        row.tone === "danger"
                          ? "rounded-full bg-[var(--tp-danger-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--tp-danger)]"
                          : row.tone === "info"
                          ? "rounded-full bg-[var(--tp-accent)]/15 px-2 py-0.5 text-[10px] font-semibold text-[var(--tp-accent-text)]"
                          : "rounded-full bg-[var(--tp-success-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--tp-success)]"
                      }
                    >
                      {row.status}
                    </span>
                  </div>
                  <div className="col-span-2 text-right tabular-nums">
                    <span
                      className={
                        row.tx === "Offchain"
                          ? "text-[var(--tp-muted)]"
                          : "font-medium text-[var(--tp-accent-text)]"
                      }
                    >
                      {row.tx}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const STATEMENT =
  "Most Pine strategies look profitable on 24/7 charts. Tokenized equities on Solana trade through weekend liquidity cliffs, wide off-hours spreads, and silent repainting. Temper is the gate between them.";
const STATEMENT_WORDS = STATEMENT.split(" ");

function RevealWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = Math.min(1, start + 1.8 / total);
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {word}
    </motion.span>
  );
}

function ScrollEditorialStatement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.84", "end 0.44"],
  });

  return (
    <section
      ref={containerRef}
      className="border-b border-[var(--tp-border)] bg-[var(--tp-bg)] py-24 sm:py-32"
      aria-label="Why Temper exists"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <p className="text-[28px] font-medium leading-[1.22] tracking-[-0.03em] sm:text-[40px] lg:text-[46px] lg:leading-[1.16]">
          {prefersReduced
            ? STATEMENT
            : STATEMENT_WORDS.map((word, idx) => (
                <RevealWord
                  key={`${word}-${idx}`}
                  word={word}
                  index={idx}
                  total={STATEMENT_WORDS.length}
                  progress={scrollYProgress}
                />
              ))}
        </p>
      </div>
    </section>
  );
}

const LEFT_FLOW_NODES = [
  { id: "pine", label: "Pine Script", sub: "v1–v6 .pine", y: 95, icon: Code2, delay: "0s" },
  { id: "cg", label: "CoinGecko", sub: "1,000 OHLCV & Basis", y: 185, icon: Database, delay: "0.8s" },
  { id: "jup", label: "Jupiter V1", sub: "CLMM Depth & Swaps", y: 275, icon: BarChart3, delay: "1.6s" },
] as const;

const RIGHT_FLOW_NODES = [
  { id: "txns", label: "Verifiable Txns", sub: "Live Solscan Ledger", y: 95, icon: CheckCircle2, delay: "0.4s" },
  { id: "pda", label: "Policy PDA", sub: "Onchain Spend & Basis Caps", y: 185, icon: ShieldCheck, delay: "1.2s" },
  { id: "bot", label: "Executor Bot", sub: "24/7 Automated Swaps", y: 275, icon: Bot, delay: "2.0s" },
] as const;

function TemperFlowDiagram() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="border-b border-[var(--tp-border)] bg-[var(--tp-bg)] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[28px] border border-[var(--tp-border)] bg-[var(--tp-surface)] px-5 py-14 shadow-sm sm:px-10 sm:py-16">
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--tp-muted)]">
              / Three Inputs, One Onchain Firewall
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.03em] sm:text-5xl">
              From any Pine Script,
              <br />
              to guarded Solana equities.
            </h2>
          </div>

          <div className="relative z-10 mx-auto mt-10 hidden max-w-4xl md:block">
            <div className="relative h-[370px] w-full">
              <svg
                viewBox="0 0 900 370"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="tp-beam-left" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1d6bff" stopOpacity="0" />
                    <stop offset="65%" stopColor="#2962ff" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#5b9cf6" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="tp-beam-right" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#2962ff" stopOpacity="1" />
                    <stop offset="50%" stopColor="#5b9cf6" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#16c784" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {LEFT_FLOW_NODES.map((node) => {
                  const d = `M 215 ${node.y} C 315 ${node.y}, 355 185, 422 185`;
                  const isActive = hovered === node.id;
                  return (
                    <g key={node.id}>
                      <path
                        d={d}
                        stroke={isActive ? "var(--tp-accent)" : "var(--tp-border)"}
                        strokeWidth={isActive ? 2 : 1.35}
                      />
                      <path
                        d={d}
                        stroke="url(#tp-beam-left)"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        pathLength={100}
                        strokeDasharray="18 82"
                        style={{ animation: `temper-beam-slide 2.8s linear ${node.delay} infinite` }}
                      />
                    </g>
                  );
                })}

                {RIGHT_FLOW_NODES.map((node) => {
                  const d = `M 478 185 C 545 185, 585 ${node.y}, 668 ${node.y}`;
                  const isActive = hovered === node.id;
                  return (
                    <g key={node.id}>
                      <path
                        d={d}
                        stroke={isActive ? "var(--tp-success)" : "var(--tp-border)"}
                        strokeWidth={isActive ? 2 : 1.35}
                      />
                      <path
                        d={d}
                        stroke="url(#tp-beam-right)"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        pathLength={100}
                        strokeDasharray="18 82"
                        style={{ animation: `temper-beam-slide 2.8s linear ${node.delay} infinite` }}
                      />
                    </g>
                  );
                })}
              </svg>

              {LEFT_FLOW_NODES.map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.id}
                    onMouseEnter={() => setHovered(node.id)}
                    onMouseLeave={() => setHovered(null)}
                    style={{ top: `${(node.y / 370) * 100}%` }}
                    className="absolute left-0 flex w-[215px] -translate-y-1/2 items-center justify-end gap-3 pr-2"
                  >
                    <div className="text-right">
                      <p className="text-xs font-semibold">{node.label}</p>
                      <p className="text-[10.5px] text-[var(--tp-muted)]">{node.sub}</p>
                    </div>
                    <div className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] text-[var(--tp-accent-text)] shadow-sm">
                      <Icon className="size-4" />
                    </div>
                  </div>
                );
              })}

              <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                <div className="relative grid size-16 place-items-center rounded-[18px] border border-[var(--tp-accent)]/50 bg-[var(--tp-accent)] shadow-[0_10px_30px_rgba(29,107,255,0.35)]">
                  <ShieldCheck className="size-7 text-white" />
                </div>
                <span className="mt-2.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[var(--tp-muted)]">
                  Temper
                </span>
              </div>

              {RIGHT_FLOW_NODES.map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.id}
                    onMouseEnter={() => setHovered(node.id)}
                    onMouseLeave={() => setHovered(null)}
                    style={{ top: `${(node.y / 370) * 100}%` }}
                    className="absolute right-0 flex w-[230px] -translate-y-1/2 items-center gap-3 pl-2"
                  >
                    <div className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] text-[var(--tp-success)] shadow-sm">
                      <Icon className="size-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold">{node.label}</p>
                      <p className="text-[10.5px] text-[var(--tp-muted)]">{node.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 md:hidden">
            {[...LEFT_FLOW_NODES, ...RIGHT_FLOW_NODES].map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.id}
                  className="flex items-center gap-3 rounded-xl border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] p-3"
                >
                  <Icon className="size-4 text-[var(--tp-accent-text)]" />
                  <div>
                    <p className="text-xs font-semibold">{node.label}</p>
                    <p className="text-[11px] text-[var(--tp-muted)]">{node.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const CURATED_EQUITIES = [
  { ticker: "NVDAx", pair: "NVDAx / USDC", issuer: "xStocks", depth: "$2.84M" },
  { ticker: "TSLAx", pair: "TSLAx / USDC", issuer: "xStocks", depth: "$1.92M" },
  { ticker: "AAPLx", pair: "AAPLx / USDC", issuer: "xStocks", depth: "$1.64M" },
  { ticker: "SPYx", pair: "SPYx / USDC", issuer: "xStocks", depth: "$4.10M" },
  { ticker: "QQQx", pair: "QQQx / USDC", issuer: "xStocks", depth: "$3.25M" },
  { ticker: "METAx", pair: "METAx / USDC", issuer: "xStocks", depth: "$1.18M" },
  { ticker: "AMZNx", pair: "AMZNx / USDC", issuer: "xStocks", depth: "$1.45M" },
  { ticker: "COINx", pair: "COINx / USDC", issuer: "xStocks", depth: "$980K" },
  { ticker: "MSFTx", pair: "MSFTx / USDC", issuer: "Backpack", depth: "$1.32M" },
  { ticker: "GOOGLx", pair: "GOOGLx / USDC", issuer: "PreStocks", depth: "$1.09M" },
];

const BENTO_CAPABILITIES = [
  {
    titleLines: ["Execution that", "prevents mistakes"],
    body: "Onchain basis spread caps, daily spend limits, allowlisted equity mints, and Jupiter V1 slippage floors enforced atomically before Solana capital moves.",
    glowStyle:
      "radial-gradient(ellipse 68% 72% at 6% 4%, rgba(29, 107, 255, 0.26) 0%, rgba(91, 156, 246, 0.10) 40%, transparent 74%)",
    fullWidth: false,
  },
  {
    titleLines: ["Autonomous bots", "with zero custody"],
    body: "Run two-way BUY and SELL bots from Pine Script or simple timed intervals in seconds, minutes, or hours. Funds stay in your wallet ATA with a bounded allowance and 1-click revoke.",
    glowStyle:
      "radial-gradient(ellipse 68% 72% at 94% 6%, rgba(29, 107, 255, 0.26) 0%, rgba(91, 156, 246, 0.10) 40%, transparent 74%)",
    fullWidth: false,
  },
  {
    titleLines: ["One terminal from idea to mainnet"],
    body: "Backtest against live Solana CLMM liquidity, pass the 7-point unseen holdout gate, anchor a Strategy Passport, and deploy live on NVDAx, TSLAx, SPYx, QQQx, and PreStocks.",
    glowStyle:
      "radial-gradient(ellipse 46% 88% at 6% 96%, rgba(29, 107, 255, 0.28) 0%, rgba(91, 156, 246, 0.09) 44%, transparent 74%), radial-gradient(ellipse 46% 88% at 96% 8%, rgba(41, 98, 255, 0.24) 0%, rgba(91, 156, 246, 0.09) 42%, transparent 74%)",
    fullWidth: true,
  },
];

const WHY_FEATURES = [
  {
    icon: FileCode2,
    title: "Static Pine Forensics",
    description:
      "Detects lookahead bias, non-standard repainting charts, future bar references, and missing session guards before a single trade is simulated.",
    featured: false,
  },
  {
    icon: Cpu,
    title: "Off-Thread Worker Replay",
    description:
      "Runs OpenPineScript inside a dedicated Web Worker with deterministic bar-by-bar execution, keeping the terminal responsive at 60fps.",
    featured: false,
  },
  {
    icon: ShieldCheck,
    title: "7-Point Preflight Gate",
    description:
      "Splits live OHLCV into 70% training and 30% unseen holdout. Any script that fails holdout drawdown, slippage, or trade count stays blocked.",
    featured: true,
  },
  {
    icon: Activity,
    title: "Basis & CLMM Depth Guard",
    description:
      "Continuously measures on-chain pool mid-price against global reference prices and models concentrated liquidity slippage before routing.",
    featured: false,
  },
  {
    icon: Lock,
    title: "Deterministic Risk Firewall",
    description:
      "Enforces mint allowlists, notional caps, daily kill-switches, and slippage limits on every Jupiter Swap V1 quote with zero custodial custody.",
    featured: false,
  },
  {
    icon: GitBranch,
    title: "SPL Memo v2 Audit Trail",
    description:
      "Every live order attaches a compact JSON memo binding the exact strategy SHA-256 hash, gate verdict, and basis snapshot on-chain.",
    featured: false,
  },
];

const FAQS = [
  {
    q: "Why do standard Nasdaq Pine Scripts fail on Solana xStocks?",
    a: "Traditional equities close nights and weekends, while Solana Raydium CLMM pools trade 24/7. During weekend and thin overnight hours, AMM depth drops and basis spreads widen past ±75 bps — turning profitable TradingView backtests into slippage losses.",
  },
  {
    q: "Does Temper ever take custody of my funds or charge protocol fees?",
    a: "No. Temper is 100% non-custodial and charges 0% protocol fees. Your funds stay in your own Solana wallet ATAs; our onchain Anchor Risk Firewall only authorizes a bounded SPL Token delegation via a user-owned Policy PDA with strict per-order, 24h spend, and basis caps that you can revoke onchain in one click.",
  },
  {
    q: "How does the 70/30 Dual-Window Preflight Gate prevent curve-fitting?",
    a: "Every strategy is evaluated across a deterministic 70% Development window and a 30% Unseen Holdout window under an immutable SHA-256 thresholds fingerprint. Passing mints a 24-hour Gate Pass bound to your exact Pine script fingerprint — editing even one character invalidates it.",
  },
  {
    q: "Can I test Temper without connecting a wallet or API key?",
    a: "Yes. Visit the Interactive Demo (/demo) or Launch App (/app) to lint, replay, and run the 7-criteria Preflight Gate on real Pine Scripts immediately in your browser Web Worker.",
  },
  {
    q: "What happens if basis spread spikes while a strategy is running 24/7?",
    a: "The Pre-Trade Risk Firewall checks live pool liquidity, cross-venue basis spread (±75 bps default), daily loss kill-switch, allowlisted xStocks mints, and Auto-TWAP sizing before any swap is built. Breaches are blocked and logged with exact saved basis metrics.",
  },
];

export function TemperMarketingNav({
  basePath = "/templates/temper/preview",
  activeTab = "home",
}: {
  basePath?: string;
  activeTab?: "home" | "stats" | "demo" | "for-traders" | "docs";
}) {
  const tabs = [
    { id: "home" as const, label: "Home", href: basePath },
    { id: "stats" as const, label: "Stats", href: `${basePath}/stats` },
    { id: "demo" as const, label: "Demo", href: `${basePath}/demo` },
    { id: "for-traders" as const, label: "For Traders", href: `${basePath}/for-traders` },
    { id: "docs" as const, label: "Docs", href: `${basePath}/docs` },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--tp-border)] bg-[var(--tp-bg)]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href={basePath} className="flex items-center gap-2.5">
          <TemperLogoMark />
          <span className="text-[15px] font-semibold tracking-[-0.02em]">Temper</span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-[var(--tp-border)] bg-[var(--tp-surface)] p-1 md:flex"
        >
          {tabs.map((tab) => (
            <Link
              key={tab.id}
              href={tab.href}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                tab.id === activeTab
                  ? "bg-[var(--tp-accent)] text-[var(--tp-accent-ink)]"
                  : "text-[var(--tp-muted)] hover:text-[var(--tp-text)]"
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Link
            href={`${basePath}/app`}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--tp-accent)] px-4 text-xs font-semibold text-[var(--tp-accent-ink)] transition-colors hover:bg-[var(--tp-accent-hover)]"
          >
            Launch App
          </Link>
        </div>
      </div>

      <div className="flex justify-center border-t border-[var(--tp-border)]/60 px-4 py-2 md:hidden">
        <div className="flex items-center gap-1 rounded-full border border-[var(--tp-border)] bg-[var(--tp-surface)] p-1">
          {tabs.map((tab) => (
            <Link
              key={tab.id}
              href={tab.href}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                tab.id === activeTab
                  ? "bg-[var(--tp-accent)] text-[var(--tp-accent-ink)]"
                  : "text-[var(--tp-muted)]"
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

export function TemperMarketingFooter({
  basePath = "/templates/temper/preview",
}: {
  basePath?: string;
}) {
  return (
    <footer className="border-t border-[var(--tp-border)] bg-[var(--tp-bg)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-2">
            <Link href={basePath} className="flex items-center gap-2.5">
              <TemperLogoMark />
              <span className="text-[15px] font-semibold tracking-[-0.02em]">Temper</span>
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[var(--tp-muted)]">
              Solana Tokenized Equities Pine Script Engine &amp; Risk Terminal. Stress-test
              strategies on real CLMM liquidity before risking a single USDC.
            </p>
            <p className="mt-4 text-[11px] text-[var(--tp-muted)]">
              Market data powered by CoinGecko API · Execution: Jupiter Swap V1 + Solana Anchor
              Firewall + SPL Memo v2
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium">Product</h3>
            <ul className="mt-3 space-y-1 text-xs text-[var(--tp-muted)]">
              <li><Link href={`${basePath}/app`} className="inline-flex min-h-6 items-center hover:text-[var(--tp-text)]">Terminal</Link></li>
              <li><Link href={`${basePath}/demo`} className="inline-flex min-h-6 items-center hover:text-[var(--tp-text)]">Interactive Demo</Link></li>
              <li><Link href={`${basePath}/stats`} className="inline-flex min-h-6 items-center hover:text-[var(--tp-text)]">Live Stats</Link></li>
              <li><Link href={`${basePath}/app/markets`} className="inline-flex min-h-6 items-center hover:text-[var(--tp-text)]">Equity Markets</Link></li>
              <li><Link href={`${basePath}/app/firewall`} className="inline-flex min-h-6 items-center hover:text-[var(--tp-text)]">Risk Firewall</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium">Traders</h3>
            <ul className="mt-3 space-y-1 text-xs text-[var(--tp-muted)]">
              <li><Link href={`${basePath}/for-traders`} className="inline-flex min-h-6 items-center hover:text-[var(--tp-text)]">Why Temper</Link></li>
              <li><Link href={`${basePath}/app/strategies`} className="inline-flex min-h-6 items-center hover:text-[var(--tp-text)]">Pine Presets</Link></li>
              <li><Link href={`${basePath}/app/passports`} className="inline-flex min-h-6 items-center hover:text-[var(--tp-text)]">Strategy Passports</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium">Learn</h3>
            <ul className="mt-3 space-y-1 text-xs text-[var(--tp-muted)]">
              <li><Link href={`${basePath}/docs`} className="inline-flex min-h-6 items-center hover:text-[var(--tp-text)]">Docs</Link></li>
              <li><Link href={`${basePath}/passport`} className="inline-flex min-h-6 items-center hover:text-[var(--tp-text)]">Sample Passport</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tp-border)] pt-6 text-[11px] text-[var(--tp-muted)]">
          <span>
            © 2026 Temper. Non-custodial Solana tokenized equities risk infrastructure.
          </span>
          <span>Non-custodial Anchor Risk Firewall · 0% protocol fees</span>
        </div>
      </div>
    </footer>
  );
}

export function TemperLanding({
  basePath = "/templates/temper/preview",
  heroOnly = false,
}: {
  basePath?: string;
  heroOnly?: boolean;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const reduced = Boolean(useReducedMotion());
  const marqueeLoop = [...CURATED_EQUITIES, ...CURATED_EQUITIES];

  return (
    <div className="tp-root min-h-screen bg-[var(--tp-bg)] text-[var(--tp-text)] antialiased">
      {/* 1. Sticky Navbar */}
      <TemperMarketingNav basePath={basePath} activeTab="home" />

      {/* 2. Hero + Theme-Aware Overview Workspace Preview */}
      <section className="relative border-b border-[var(--tp-border)] bg-[var(--tp-bg)] pb-20 pt-16 sm:pt-20">
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
          <p className="inline-flex items-center gap-2 text-xs font-medium text-[var(--tp-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--tp-success)]" aria-hidden="true" />
            Solana DEX &amp; xStocks · Pine Script forensics and risk terminal
          </p>

          <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-medium tracking-[-0.03em] sm:text-[60px] sm:leading-[1.04]">
            Stress-test Pine Script
            <br />
            <span className="text-[var(--tp-accent)]">before Solana capital moves</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--tp-muted)] sm:text-[17px]">
            Test TradingView Pine scripts against real Solana liquidity, weekend gaps, and live
            Jupiter quotes—then lock passing strategies behind an on-chain Risk Firewall.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`${basePath}/demo`}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--tp-accent)] px-5 text-sm font-medium text-[var(--tp-accent-ink)] transition-colors hover:bg-[var(--tp-accent-hover)]"
            >
              Try Interactive Demo
            </Link>
            <Link
              href={`${basePath}/app`}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--tp-border)] bg-[var(--tp-surface)] px-5 text-sm font-medium transition-colors hover:bg-[var(--tp-surface-2)]"
            >
              <Terminal className="h-4 w-4 text-[var(--tp-muted)]" aria-hidden="true" />
              Open Terminal
            </Link>
          </div>

          <HeroOverviewMock />
        </div>
      </section>

      {!heroOnly && (
        <>
          {/* 3. Scroll-Driven Word-by-Word Editorial Statement */}
          <ScrollEditorialStatement />

          {/* 4. Live Solana Mainnet Onchain Stats (Mocked Snapshot) */}
          <section id="stats" className="border-b border-[var(--tp-border)] bg-[var(--tp-bg)] py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-5xl">
                  <span className="block">Real Trades,</span>
                  <span className="block text-[var(--tp-muted)]">Guarded On Solana.</span>
                </h2>
                <Link
                  href={`${basePath}/passport`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--tp-accent-text)] transition-colors hover:underline"
                >
                  Every transaction
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-2 divide-y divide-[var(--tp-border)] border-y border-[var(--tp-border)] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
                {[
                  { value: "91", label: "CONFIRMED MAINNET TXS" },
                  { value: "70", label: "GUARDED SWAPS EXECUTED" },
                  { value: "15", label: "POLICY PDAS DEPLOYED" },
                  { value: "0%", label: "PROTOCOL & SWAP FEES" },
                ].map((item, idx) => (
                  <div
                    key={item.label}
                    className={`px-5 py-8 sm:px-7 sm:py-10 ${
                      idx % 2 === 1 ? "border-l border-[var(--tp-border)] lg:border-l-0" : ""
                    }`}
                  >
                    <div className="text-4xl font-bold tracking-[-0.03em] tabular-nums sm:text-5xl">
                      {item.value}
                    </div>
                    <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--tp-muted)]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-xs leading-relaxed text-[var(--tp-muted)]">
                Mocked Solana Mainnet snapshot: transactions executed through Temper&apos;s Anchor
                Risk Firewall (<code className="font-mono text-[var(--tp-text)]">CepD…uwL4</code>),
                wired for live RPC hydration.
              </p>
            </div>
          </section>

          {/* 5. Animated Bezier Flow Diagram */}
          <TemperFlowDiagram />

          {/* 6. Curated Solana Tokenized Equities Marquee */}
          <section className="border-b border-[var(--tp-border)] bg-[var(--tp-bg-soft)] py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[var(--tp-muted)]">Verified registry</p>
                  <h2 className="mt-1 text-lg font-medium">Curated Solana Tokenized Equities</h2>
                </div>
                <Link
                  href={`${basePath}/app/markets`}
                  className="inline-flex min-h-6 items-center gap-1.5 text-xs font-medium text-[var(--tp-accent-text)] underline-offset-4 hover:underline"
                >
                  Inspect live CLMM depth
                </Link>
              </div>

              <div className="mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
                <div className="flex w-max gap-3 motion-safe:animate-[temper-marquee_36s_linear_infinite] hover:[animation-play-state:paused]">
                  {marqueeLoop.map((eq, i) => (
                    <div
                      key={`${eq.ticker}-${i}`}
                      className="flex w-52 shrink-0 items-center justify-between rounded-xl border border-[var(--tp-border)] bg-[var(--tp-surface)] px-4 py-3"
                    >
                      <div>
                        <p className="font-mono text-sm font-semibold">{eq.ticker}</p>
                        <p className="text-[11px] text-[var(--tp-muted)]">
                          {eq.issuer} · {eq.pair}
                        </p>
                      </div>
                      <span className="rounded-md bg-[var(--tp-bg-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--tp-success)]">
                        {eq.depth}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 7. Safe By Design Interactive Accordion + Tilted Stage */}
          <TemperTrustShowcase />

          {/* 8. What You Get With Temper — Scroll-Scaled Bento Cards */}
          <section id="capabilities" className="border-b border-[var(--tp-border)] bg-[var(--tp-bg)] py-24 sm:py-28">
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-4xl font-semibold tracking-[-0.035em] text-balance sm:text-[54px] sm:leading-[1.06]">
                  What you get with <span className="text-[var(--tp-accent)]">Temper.</span>
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--tp-muted)] sm:text-[17px]">
                  Onchain risk guardrails for traders, autonomous Policy PDAs for bots, and
                  Pine-to-mainnet tooling.
                </p>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
                {BENTO_CAPABILITIES.map((card, i) => (
                  <motion.article
                    key={card.titleLines.join(" ")}
                    initial={reduced ? false : { opacity: 0, y: 40, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: i * 0.08, ease: EASE_OUT_EXPO }}
                    className={`relative overflow-hidden rounded-[28px] border border-[var(--tp-border)] bg-[var(--tp-surface)] px-7 py-12 text-center shadow-sm sm:px-12 sm:py-14 ${
                      card.fullWidth ? "md:col-span-2" : ""
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{ background: card.glowStyle }}
                    />
                    <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center">
                      <h3 className="text-2xl font-semibold tracking-[-0.025em] sm:text-[32px] sm:leading-[1.15]">
                        {card.titleLines[0]}
                        {card.titleLines[1] ? (
                          <>
                            <br />
                            {card.titleLines[1]}
                          </>
                        ) : null}
                      </h3>
                      <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--tp-muted)] sm:text-[15px]">
                        {card.body}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* 9. Why Temper (6 Feature Cards) */}
          <section id="why-temper" className="border-b border-[var(--tp-border)] bg-[var(--tp-bg)] py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="text-xs font-medium text-[var(--tp-accent-text)]">Why Temper</p>
                  <h2 className="mt-2 text-2xl font-medium tracking-[-0.025em] sm:text-3xl">
                    Built for the realities of 24/7 tokenized equities
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--tp-muted)]">
                    Standard TradingView backtests assume infinite liquidity, zero basis spread, and
                    continuous equity markets. Temper surfaces weekend CLMM drag and blocks overfit
                    scripts before they touch mainnet.
                  </p>
                  <Link
                    href={`${basePath}/demo`}
                    className="mt-6 inline-flex min-h-6 items-center gap-1.5 text-sm font-medium text-[var(--tp-accent-text)] underline-offset-4 hover:underline"
                  >
                    Read the trader breakdown
                  </Link>
                </div>

                <div className="lg:col-span-8">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {WHY_FEATURES.map((feat) => {
                      const Icon = feat.icon;
                      return (
                        <div
                          key={feat.title}
                          className="rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface-2)] p-6"
                        >
                          <div className="flex items-center justify-between">
                            <Icon className="h-4 w-4 text-[var(--tp-muted)]" aria-hidden="true" />
                            {feat.featured ? (
                              <span className="text-xs font-medium text-[var(--tp-muted)]">
                                Core guard
                              </span>
                            ) : null}
                          </div>
                          <h3 className="mt-4 text-sm font-medium">{feat.title}</h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[var(--tp-muted)]">
                            {feat.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 10. FAQ Accordion */}
          <section className="border-b border-[var(--tp-border)] bg-[var(--tp-bg)] py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="text-xs font-medium text-[var(--tp-accent-text)]">FAQ</p>
                  <h2 className="mt-2 text-2xl font-medium tracking-[-0.025em]">Common questions</h2>
                  <p className="mt-3 text-sm text-[var(--tp-muted)]">
                    Straight answers on custody, gate enforcement, and live market telemetry.
                  </p>
                </div>
                <div className="divide-y divide-[var(--tp-border)] border-y border-[var(--tp-border)] lg:col-span-8">
                  {FAQS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={item.q}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-medium transition-colors hover:text-[var(--tp-muted)] cursor-pointer"
                        >
                          <span>{item.q}</span>
                          <Plus
                            className={`size-4 shrink-0 text-[var(--tp-muted)] transition-transform duration-200 ${
                              isOpen ? "rotate-45 text-[var(--tp-text)]" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="pb-5 pr-8 text-sm leading-relaxed text-[var(--tp-muted)]">
                            {item.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 11. Atmospheric Closing CTA Card */}
          <TemperClosingCta />

          {/* 12. Footer */}
          <TemperMarketingFooter basePath={basePath} />
        </>
      )}
    </div>
  );
}
