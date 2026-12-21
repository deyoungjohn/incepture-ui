"use client";

import "./tokens.css";
import Link from "next/link";
import { useState } from "react";
import {
  Activity,
  BookOpen,
  CheckCircle2,
  Code2,
  LayoutGrid,
  PanelLeft,
  RefreshCw,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { TEMPER_MARKETS, TEMPER_PASSPORTS, TEMPER_STRATEGIES } from "./mock-data";

const PRIMARY_NAV = [
  { id: "overview", label: "Overview", icon: LayoutGrid, path: "/app" },
  { id: "terminal", label: "Terminal", icon: Activity, path: "/app/terminal" },
  { id: "backtester", label: "Backtester", icon: Code2, path: "/app/backtester" },
] as const;

const EXECUTED_TXNS = [
  { time: "Dec 21, 12:48", type: "Firewall Blocked", cat: "Blocked", strategy: "GOOGLx Sell (2m)", route: "GOOGLx → USDC · Daily spend cap ($6.00) reached", notional: "$1.00", status: "Blocked", tx: "Offchain" },
  { time: "Dec 21, 12:44", type: "Live Swap", cat: "Swaps", strategy: "NVDAx Momentum", route: "Atomic USDC → NVDAx verified onchain", notional: "$420.00", status: "Confirmed", tx: "3mUr…nnvg" },
  { time: "Dec 21, 12:38", type: "Live Swap", cat: "Swaps", strategy: "METAx Buy (2m)", route: "Atomic USDC → METAx verified onchain", notional: "$280.00", status: "Confirmed", tx: "2n2n…1FBu" },
  { time: "Dec 21, 12:15", type: "Policy Setup", cat: "Policies", strategy: "SPYx VWAP Guard", route: "Anchor Risk Firewall Policy PDA initialized", notional: "$1,000.00", status: "Initialized", tx: "5vB2…4pMj" },
  { time: "Dec 21, 11:52", type: "Passport Anchor", cat: "Passports", strategy: "TSLAx Session Guard", route: "SPL Memo v2 SHA-256 Passport anchored", notional: "$0.00", status: "Confirmed", tx: "9kLp…7cQa" },
];

export function TemperAppShell({
  basePath = "/templates/temper/preview",
  subpath = ["app"],
}: {
  basePath?: string;
  subpath?: string[];
}) {
  const section = subpath[1] ?? "overview";
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");
  const [txFilter, setTxFilter] = useState<"All" | "Swaps" | "Policies" | "Passports" | "Blocked">("All");
  const [strategies, setStrategies] = useState(TEMPER_STRATEGIES);

  const visibleTxns = EXECUTED_TXNS.filter((t) => txFilter === "All" || t.cat === txFilter);

  const toggleStrategy = (id: string) => {
    setStrategies((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: s.status === "Active" ? "Paused" : "Active" } : s))
    );
  };

  return (
    <div className="tp-root flex min-h-screen bg-[var(--tp-bg)] text-[var(--tp-text)] antialiased">
      {/* Left Sidebar — 1:1 match to temper.incepture.dev/app */}
      <aside
        className={`hidden shrink-0 flex-col justify-between border-r border-[var(--tp-border)] bg-[var(--tp-surface)] p-3 transition-[width] duration-200 md:flex ${
          collapsed ? "w-[72px]" : "w-[248px]"
        }`}
      >
        <div className="space-y-3.5">
          <div className="flex items-center justify-between gap-2 px-1.5 pt-1">
            <Link href={`${basePath}/app`} className="flex items-center gap-2.5">
              <span
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-[var(--tp-accent)] text-[var(--tp-accent-ink)] shadow-sm"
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
              {!collapsed && (
                <span className="text-[15px] font-semibold tracking-[-0.02em]">Temper</span>
              )}
            </Link>
            <button
              type="button"
              aria-label="Collapse sidebar"
              onClick={() => setCollapsed((v) => !v)}
              className="grid size-7 place-items-center rounded-lg text-[var(--tp-muted)] hover:bg-[var(--tp-surface-2)] cursor-pointer"
            >
              <PanelLeft className="size-4" />
            </button>
          </div>

          {!collapsed && (
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 size-3.5 text-[var(--tp-muted)]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search pages and equity pools"
                className="h-9 w-full rounded-xl border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] pl-8 pr-3 text-xs placeholder:text-[var(--tp-muted)]"
              />
            </div>
          )}

          {/* Primary Nav — EXACTLY 3 items: Overview, Terminal, Backtester */}
          <nav aria-label="Workspace navigation" className="space-y-1">
            {PRIMARY_NAV.map((item) => {
              const Icon = item.icon;
              const active =
                section === item.id ||
                (item.id === "overview" && (section === "" || section === "overview"));
              return (
                <Link
                  key={item.id}
                  href={`${basePath}${item.path}`}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-[var(--tp-accent)]/15 font-semibold text-[var(--tp-accent-text)]"
                      : "text-[var(--tp-muted)] hover:bg-[var(--tp-surface-2)] hover:text-[var(--tp-text)]"
                  } ${collapsed ? "justify-center px-0" : ""}`}
                >
                  <Icon className="size-4 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom: ThemeToggle, Documentation, Settings, Connect Wallet, CoinGecko */}
        <div className="space-y-2 border-t border-[var(--tp-border)] pt-3">
          <div className={`flex items-center ${collapsed ? "justify-center" : "justify-between px-2"}`}>
            {!collapsed && <span className="text-xs font-medium text-[var(--tp-muted)]">Theme</span>}
            <ThemeToggle />
          </div>

          <div className="space-y-0.5">
            <Link
              href={`${basePath}/docs`}
              className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] text-[var(--tp-muted)] hover:bg-[var(--tp-surface-2)] hover:text-[var(--tp-text)] ${
                collapsed ? "justify-center px-0" : ""
              }`}
            >
              <BookOpen className="size-4 shrink-0" />
              {!collapsed && <span>Documentation</span>}
            </Link>
            <Link
              href={`${basePath}/app/settings`}
              className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] transition-colors ${
                section === "settings"
                  ? "bg-[var(--tp-accent)]/15 font-semibold text-[var(--tp-accent-text)]"
                  : "text-[var(--tp-muted)] hover:bg-[var(--tp-surface-2)] hover:text-[var(--tp-text)]"
              } ${collapsed ? "justify-center px-0" : ""}`}
            >
              <Settings className="size-4 shrink-0" />
              {!collapsed && <span>Settings</span>}
            </Link>
          </div>

          <button
            type="button"
            className={`flex w-full items-center gap-2.5 rounded-[14px] border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] p-2 text-left transition-colors hover:bg-[var(--tp-surface-2)] cursor-pointer ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[var(--tp-accent)] text-[var(--tp-accent-ink)]">
              <Wallet className="size-3.5" />
            </span>
            {!collapsed && (
              <span className="min-w-0 leading-tight">
                <span className="block truncate text-xs font-semibold">Connect Wallet</span>
                <span className="block truncate text-[10.5px] text-[var(--tp-muted)]">
                  Solana Mainnet
                </span>
              </span>
            )}
          </button>

          {!collapsed && (
            <p className="px-2 text-[10px] text-[var(--tp-muted)]">Data by CoinGecko API</p>
          )}
        </div>
      </aside>

      {/* Main Content — starts directly with rounded Overview card (matches live temper.incepture.dev/app) */}
      <main className="min-w-0 flex-1 space-y-5 p-5 sm:p-6">
        {(section === "overview" || section === "") && (
          <>
            {/* Rounded Overview Header Card */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)] px-5 py-4">
              <div>
                <h1 className="text-xl font-semibold tracking-tight">Overview</h1>
                <p className="mt-0.5 text-xs text-[var(--tp-muted)]">
                  Backtest Pine Script strategies against Solana tokenized equities, enforce onchain
                  risk policies, and execute automated Jupiter swaps.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] px-3 py-1 text-xs font-medium">
                <span className="size-1.5 rounded-full bg-[var(--tp-success)]" />
                Live Solana Telemetry
              </span>
            </div>

            {/* 2 Large Launcher Cards: Terminal & Backtester */}
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)] p-5">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <Activity className="size-4 text-[var(--tp-muted)]" />
                    Terminal
                  </span>
                  <span className="text-xs font-medium text-[var(--tp-muted)]">6 Active</span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] p-3 text-xs">
                  <div>
                    <p className="text-[var(--tp-muted)]">Active Bots</p>
                    <p className="mt-1 text-base font-semibold tabular-nums">6</p>
                  </div>
                  <div>
                    <p className="text-[var(--tp-muted)]">Equities</p>
                    <p className="mt-1 text-base font-semibold tabular-nums">41</p>
                  </div>
                  <div>
                    <p className="text-[var(--tp-muted)]">Basis Cap</p>
                    <p className="mt-1 text-base font-semibold tabular-nums">±75 bps</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  <Link
                    href={`${basePath}/app/terminal`}
                    className="rounded-lg bg-[var(--tp-accent)] px-3.5 py-1.5 font-semibold text-[var(--tp-accent-ink)]"
                  >
                    Open Terminal
                  </Link>
                  <Link
                    href={`${basePath}/app/firewall`}
                    className="rounded-lg border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] px-3.5 py-1.5 font-medium hover:bg-[var(--tp-surface-2)]"
                  >
                    Risk Firewall
                  </Link>
                  <Link
                    href={`${basePath}/app/markets`}
                    className="rounded-lg border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] px-3.5 py-1.5 font-medium hover:bg-[var(--tp-surface-2)]"
                  >
                    Markets
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)] p-5">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <Code2 className="size-4 text-[var(--tp-muted)]" />
                    Backtester
                  </span>
                  <span className="text-xs font-medium text-[var(--tp-muted)]">10 Presets</span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] p-3 text-xs">
                  <div>
                    <p className="text-[var(--tp-muted)]">Presets</p>
                    <p className="mt-1 text-base font-semibold tabular-nums">10</p>
                  </div>
                  <div>
                    <p className="text-[var(--tp-muted)]">Max Candles</p>
                    <p className="mt-1 text-base font-semibold tabular-nums">1,000</p>
                  </div>
                  <div>
                    <p className="text-[var(--tp-muted)]">Holdout Split</p>
                    <p className="mt-1 text-base font-semibold tabular-nums">70 / 30</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  <Link
                    href={`${basePath}/app/backtester`}
                    className="rounded-lg border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] px-3.5 py-1.5 font-medium hover:bg-[var(--tp-surface-2)]"
                  >
                    Open Backtester
                  </Link>
                  <Link
                    href={`${basePath}/app/strategies`}
                    className="rounded-lg border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] px-3.5 py-1.5 font-medium hover:bg-[var(--tp-surface-2)]"
                  >
                    Strategies
                  </Link>
                </div>
              </div>
            </div>

            {/* Executed Transactions Table (7 Columns + Filter Tabs) */}
            <div className="overflow-hidden rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tp-border)] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold">Executed Transactions</h2>
                  <span className="rounded-full bg-[var(--tp-bg-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--tp-muted)] tabular-nums">
                    138
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  {(["All", "Swaps", "Policies", "Passports", "Blocked"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setTxFilter(tab)}
                      className={`rounded-full px-3 py-1 font-medium cursor-pointer ${
                        txFilter === tab
                          ? "bg-[var(--tp-accent)] text-[var(--tp-accent-ink)]"
                          : "text-[var(--tp-muted)] hover:bg-[var(--tp-surface-2)]"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                  <button
                    type="button"
                    className="ml-1 inline-flex items-center gap-1 rounded-lg border border-[var(--tp-border)] px-2.5 py-1 text-xs hover:bg-[var(--tp-surface-2)] cursor-pointer"
                  >
                    <RefreshCw className="size-3" /> Refresh
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[var(--tp-border)] bg-[var(--tp-surface-2)] text-[var(--tp-muted)]">
                    <tr>
                      <th className="px-4 py-2.5 font-medium">Time (UTC)</th>
                      <th className="px-4 py-2.5 font-medium">Type</th>
                      <th className="px-4 py-2.5 font-medium">Strategy &amp; Asset</th>
                      <th className="px-4 py-2.5 font-medium">Route / Detail</th>
                      <th className="px-4 py-2.5 font-medium">Notional</th>
                      <th className="px-4 py-2.5 font-medium">Status</th>
                      <th className="px-4 py-2.5 text-right font-medium">Transaction</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--tp-border)]">
                    {visibleTxns.map((row, idx) => (
                      <tr key={idx} className="hover:bg-[var(--tp-surface-2)]/50">
                        <td className="px-4 py-3 text-[var(--tp-muted)] tabular-nums">{row.time}</td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1.5 font-medium">
                            {row.status === "Blocked" ? (
                              <ShieldAlert className="size-3.5 text-[var(--tp-danger)]" />
                            ) : (
                              <CheckCircle2 className="size-3.5 text-[var(--tp-success)]" />
                            )}
                            {row.type}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-medium">{row.strategy}</td>
                        <td className="px-4 py-3 text-[var(--tp-muted)]">{row.route}</td>
                        <td className="px-4 py-3 font-medium tabular-nums">{row.notional}</td>
                        <td className="px-4 py-3">
                          <span
                            className={
                              row.status === "Blocked"
                                ? "rounded-full bg-[var(--tp-danger-bg)] px-2 py-0.5 text-[10.5px] font-semibold text-[var(--tp-danger)]"
                                : "rounded-full bg-[var(--tp-success-bg)] px-2 py-0.5 text-[10.5px] font-semibold text-[var(--tp-success)]"
                            }
                          >
                            {row.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-[var(--tp-accent-text)]">
                          {row.tx}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {(section === "terminal" || section === "firewall") && (
          <div className="space-y-5">
            <div className="rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)] px-5 py-4">
              <h1 className="text-xl font-semibold tracking-tight">
                {section === "firewall" ? "Anchor Risk Firewall" : "Live Trading Terminal"}
              </h1>
              <p className="mt-1 text-xs text-[var(--tp-muted)]">
                Non-custodial PolicyAccount PDA enforcing ±75 bps basis caps, $250K CLMM depth
                floors, and 24h spend ceilings on Solana Mainnet.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Realized PnL", value: "+$1,000.00", tone: "text-[var(--tp-success)]" },
                { label: "Active Policy PDAs", value: "6 Armed", tone: "" },
                { label: "Max Basis Cap", value: "±75 bps", tone: "" },
                { label: "CLMM Depth Floor", value: "$250,000", tone: "" },
              ].map((k) => (
                <div
                  key={k.label}
                  className="rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)] p-4"
                >
                  <p className="text-xs text-[var(--tp-muted)]">{k.label}</p>
                  <p className={`mt-1 text-2xl font-bold tabular-nums ${k.tone}`}>{k.value}</p>
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)]">
              <div className="border-b border-[var(--tp-border)] px-5 py-3.5 text-sm font-semibold">
                {section === "firewall" ? "Onchain Policy PDA Guardrails" : "Active Executor Bots"}
              </div>
              <div className="divide-y divide-[var(--tp-border)] text-xs">
                {strategies.map((st) => (
                  <div
                    key={st.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
                  >
                    <div>
                      <p className="font-semibold">{st.name}</p>
                      <p className="text-[var(--tp-muted)]">
                        {st.pair} · Win rate {st.winRate} · Sharpe {st.sharpe} · Basis cap ±75 bps
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-[var(--tp-success)] tabular-nums">
                        {st.pnlUsd}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleStrategy(st.id)}
                        className={`rounded-full px-3 py-1 font-semibold cursor-pointer ${
                          st.status === "Active"
                            ? "bg-[var(--tp-success-bg)] text-[var(--tp-success)]"
                            : "bg-[var(--tp-surface-2)] text-[var(--tp-muted)]"
                        }`}
                      >
                        {st.status}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {(section === "backtester" || section === "strategies") && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)] p-5">
              <h1 className="text-xl font-semibold">Pine Script Backtester &amp; Presets</h1>
              <p className="mt-1 text-xs text-[var(--tp-muted)]">
                70% Development / 30% Unseen Holdout split executed inside an off-thread Web Worker.
              </p>
              <div className="mt-4 space-y-2.5">
                {strategies.map((st) => (
                  <div
                    key={st.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--tp-border)] bg-[var(--tp-bg-soft)] p-3.5 text-xs"
                  >
                    <div>
                      <p className="font-semibold">{st.name}</p>
                      <p className="text-[var(--tp-muted)]">
                        {st.pair} · Win rate {st.winRate} · Sharpe {st.sharpe}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-[var(--tp-success)] tabular-nums">
                        {st.pnlUsd}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleStrategy(st.id)}
                        className={`rounded-full px-3 py-1 font-semibold cursor-pointer ${
                          st.status === "Active"
                            ? "bg-[var(--tp-success-bg)] text-[var(--tp-success)]"
                            : "bg-[var(--tp-surface-2)] text-[var(--tp-muted)]"
                        }`}
                      >
                        {st.status}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {section === "markets" && (
          <div className="grid gap-4 sm:grid-cols-2">
            {TEMPER_MARKETS.map((m) => (
              <div
                key={m.pair}
                className="rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)] p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="font-mono text-base font-semibold">{m.pair}</p>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      m.positive
                        ? "bg-[var(--tp-success-bg)] text-[var(--tp-success)]"
                        : "bg-[var(--tp-danger-bg)] text-[var(--tp-danger)]"
                    }`}
                  >
                    {m.change24h}
                  </span>
                </div>
                <p className="mt-2 text-2xl font-bold tabular-nums">{m.price}</p>
                <p className="mt-2 text-xs text-[var(--tp-muted)]">
                  24h Vol {m.volume24h} · CLMM Depth {m.liquidity}
                </p>
              </div>
            ))}
          </div>
        )}

        {(section === "passports" || section === "settings") && (
          <div className="space-y-4">
            {TEMPER_PASSPORTS.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)] p-5 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm">{p.strategy}</span>
                  <span className="font-mono text-[var(--tp-accent-text)]">{p.id}</span>
                </div>
                <p className="mt-1 text-[var(--tp-muted)]">
                  Trader: {p.trader} · Return {p.verifiedReturn} · Max DD {p.maxDrawdown}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
