"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CreditCard,
  Home,
  Layers,
  Lock,
  Play,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Wallet,
  Zap,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

interface SubpageProps {
  basePath: string;
  subpath: string[];
}

function VaultMark() {
  return (
    <span className="inline-flex items-center gap-2 font-semibold tracking-[-0.025em] text-neutral-950 dark:text-white">
      <svg viewBox="0 0 28 20" className="h-4.5 w-6" aria-hidden="true">
        <circle cx="9.5" cy="10" r="6.5" fill="currentColor" />
        <circle cx="18.5" cy="10" r="6.5" fill="currentColor" fillOpacity="0.65" />
      </svg>
      <span className="text-sm">Vault</span>
    </span>
  );
}

function ObsidianSubHeader({ basePath, active }: { basePath: string; active: string }) {
  const nav = [
    { href: basePath, label: "Overview", id: "landing" },
    { href: `${basePath}/how-it-works`, label: "How It Works", id: "how-it-works" },
    { href: `${basePath}/demo`, label: "Demo", id: "demo" },
    { href: `${basePath}/docs`, label: "Docs", id: "docs" },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 dark:border-white/10 bg-white/90 dark:bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href={basePath}>
          <VaultMark />
        </Link>

        <nav className="hidden md:flex items-center gap-1 rounded-full border border-neutral-200 dark:border-white/10 bg-neutral-100 dark:bg-[#0d0d10] p-1 text-xs font-medium">
          {nav.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`rounded-full px-3.5 py-1.5 transition ${
                active === item.id
                  ? "bg-[#ff5a1f] text-white"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle
            start="bottom-up"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 dark:border-white/15 bg-white dark:bg-[#0d0d10] text-neutral-600 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white cursor-pointer"
          />
          <Link
            href={`${basePath}/app`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#ff5a1f] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#e84e15]"
          >
            <span>Open Terminal</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}

export function ObsidianAppShell({ basePath, subpath }: SubpageProps) {
  const activeTab = subpath[1] || "overview";
  const [search, setSearch] = useState("");

  const sidebar = [
    { id: "overview", label: "Overview", icon: Home, href: `${basePath}/app` },
    { id: "markets", label: "Markets", icon: BarChart3, href: `${basePath}/app/markets` },
    { id: "wallet", label: "Web3 Wallet", icon: Wallet, href: `${basePath}/app/wallet` },
    { id: "cards", label: "Debit Cards", icon: CreditCard, href: `${basePath}/app/cards` },
    { id: "settings", label: "Security", icon: Settings, href: `${basePath}/app/settings` },
  ];

  const assets = [
    { symbol: "BTC", name: "Bitcoin", price: "$68,850.15", change: "+2.4%", balance: "$112,420.00" },
    { symbol: "ETH", name: "Ethereum", price: "$3,561.44", change: "+1.1%", balance: "$48,190.50" },
    { symbol: "SOL", name: "Solana", price: "$184.20", change: "+5.8%", balance: "$18,599.50" },
    { symbol: "USDC", name: "USD Coin", price: "$1.00", change: "0.0%", balance: "$10,250.50" },
  ].filter(
    (a) =>
      a.symbol.toLowerCase().includes(search.toLowerCase()) ||
      a.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{ ["--accent" as string]: "#ff5a1f" }}
      className="min-h-screen bg-[#f8f7f5] dark:bg-black text-neutral-950 dark:text-white selection:bg-[#ff5a1f] selection:text-white [&_*::selection]:bg-[#ff5a1f] [&_*::selection]:text-white flex flex-col lg:flex-row"
    >
      <aside className="w-full lg:w-60 shrink-0 border-b lg:border-b-0 lg:border-r border-neutral-200 dark:border-white/10 bg-white dark:bg-[#08080b] p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-white/10">
            <Link href={basePath}>
              <VaultMark />
            </Link>
            <div className="flex items-center gap-1">
              <ThemeToggle
                start="bottom-up"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/10 cursor-pointer"
              />
              <Link
                href={basePath}
                title="Back to Landing"
                className="rounded-md p-1.5 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/10"
              >
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-4 relative">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-neutral-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter assets..."
              className="w-full rounded-lg border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-[#111115] py-1.5 pl-8 pr-3 text-xs placeholder:text-neutral-500 focus:border-[#ff5a1f] focus:outline-none"
            />
          </div>

          <nav className="mt-4 space-y-1">
            {sidebar.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium transition ${
                    isActive
                      ? "bg-[#ff5a1f]/15 text-[#ff5a1f]"
                      : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/5 hover:text-neutral-950 dark:hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-[#111115] p-3.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#ff5a1f]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Hardware Vault Active</span>
          </div>
          <p className="mt-1 text-[11px] text-neutral-500 dark:text-neutral-400">
            Multi-sig validation enabled on all outbound transfers.
          </p>
        </div>
      </aside>

      <main className="flex-1 p-5 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#ff5a1f]">
              /app/{activeTab}
            </p>
            <h1 className="text-2xl font-semibold tracking-[-0.025em] capitalize">
              {activeTab}
            </h1>
          </div>
          <Link
            href={`${basePath}/demo`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#ff5a1f] px-4 py-2 text-xs font-semibold text-white hover:bg-[#e84e15]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Quick Swap</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Total Portfolio", value: "$189,460.50", delta: "+4.2%" },
            { label: "24h Volume", value: "$104,144.57", delta: "+12.7%" },
            { label: "Active Networks", value: "14 Chains", delta: "Synced" },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0b0b0e] p-5"
            >
              <p className="text-xs text-neutral-500 dark:text-neutral-400">{kpi.label}</p>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-2xl font-semibold tracking-tight tabular-nums">
                  {kpi.value}
                </span>
                <span className="rounded-full bg-[#ff5a1f]/15 px-2 py-0.5 font-mono text-[11px] font-medium text-[#ff5a1f]">
                  {kpi.delta}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0b0b0e] overflow-hidden">
          <div className="border-b border-neutral-200 dark:border-white/10 px-5 py-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold">Spot Holdings</h2>
            <span className="font-mono text-xs text-neutral-500">{assets.length} assets</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-50 dark:bg-[#101014] text-neutral-500 border-b border-neutral-200 dark:border-white/10">
                <tr>
                  <th className="px-5 py-3 font-medium">Asset</th>
                  <th className="px-5 py-3 font-medium">Price</th>
                  <th className="px-5 py-3 font-medium">24h</th>
                  <th className="px-5 py-3 font-medium text-right">Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-white/10">
                {assets.map((a) => (
                  <tr key={a.symbol} className="hover:bg-neutral-50 dark:hover:bg-white/[0.03]">
                    <td className="px-5 py-3.5 font-semibold">
                      {a.symbol}{" "}
                      <span className="font-normal text-neutral-500">{a.name}</span>
                    </td>
                    <td className="px-5 py-3.5 font-mono tabular-nums">{a.price}</td>
                    <td className="px-5 py-3.5 font-mono text-[#ff5a1f]">{a.change}</td>
                    <td className="px-5 py-3.5 text-right font-mono tabular-nums font-medium">
                      {a.balance}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export function ObsidianHowItWorksPage({ basePath }: SubpageProps) {
  return (
    <div
      style={{ ["--accent" as string]: "#ff5a1f" }}
      className="min-h-screen bg-[#f8f7f5] dark:bg-black text-neutral-950 dark:text-white selection:bg-[#ff5a1f] selection:text-white [&_*::selection]:bg-[#ff5a1f] [&_*::selection]:text-white"
    >
      <ObsidianSubHeader basePath={basePath} active="how-it-works" />
      <main className="mx-auto max-w-5xl px-5 sm:px-8 py-16 sm:py-24 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex rounded-full border border-neutral-200 dark:border-white/15 bg-white dark:bg-[#0d0d10] px-3 py-1 font-mono text-[11px] text-[#ff5a1f]">
            How It Works
          </span>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em]">
            Cross-chain settlement in three steps
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Zero bridge delays, deterministic fees, and non-custodial key isolation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { icon: Zap, title: "01. Connect Wallet", body: "Link your hardware or Web3 signer with read-only balance indexing." },
            { icon: Layers, title: "02. Route & Execute", body: "Smart routing splits liquidity across major chains with zero slippage surprises." },
            { icon: Lock, title: "03. Settle & Spend", body: "Hold in multi-sig vaults or settle directly to virtual debit cards." },
          ].map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0b0b0e] p-6 space-y-3"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff5a1f]/15 text-[#ff5a1f]">
                <Icon className="h-4 w-4" />
              </span>
              <h2 className="text-base font-semibold">{title}</h2>
              <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                {body}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export function ObsidianDemoPage({ basePath }: SubpageProps) {
  const [settled, setSettled] = useState(false);

  return (
    <div
      style={{ ["--accent" as string]: "#ff5a1f" }}
      className="min-h-screen bg-[#f8f7f5] dark:bg-black text-neutral-950 dark:text-white selection:bg-[#ff5a1f] selection:text-white [&_*::selection]:bg-[#ff5a1f] [&_*::selection]:text-white"
    >
      <ObsidianSubHeader basePath={basePath} active="demo" />
      <main className="mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-24 space-y-8">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 dark:border-white/15 bg-white dark:bg-[#0d0d10] px-3 py-1 font-mono text-[11px] text-[#ff5a1f]">
            <Play className="h-3 w-3" />
            Live Swap Sandbox
          </span>
          <h1 className="text-4xl font-semibold tracking-[-0.03em]">
            Simulate an instant cross-chain transfer
          </h1>
        </div>

        <div className="rounded-3xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0b0b0e] p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-neutral-500">Route</span>
            <span className="font-mono text-[#ff5a1f]">1.50 BTC → 28.92 ETH (18s est.)</span>
          </div>
          <button
            type="button"
            onClick={() => setSettled((v) => !v)}
            className="w-full rounded-xl bg-[#ff5a1f] py-3 text-xs font-semibold text-white hover:bg-[#e84e15] cursor-pointer"
          >
            {settled ? "Settled on-chain · Click to reset" : "Execute Demo Transfer"}
          </button>
        </div>
      </main>
    </div>
  );
}

export function ObsidianDocsPage({ basePath }: SubpageProps) {
  return (
    <div
      style={{ ["--accent" as string]: "#ff5a1f" }}
      className="min-h-screen bg-[#f8f7f5] dark:bg-black text-neutral-950 dark:text-white selection:bg-[#ff5a1f] selection:text-white [&_*::selection]:bg-[#ff5a1f] [&_*::selection]:text-white"
    >
      <ObsidianSubHeader basePath={basePath} active="docs" />
      <main className="mx-auto max-w-5xl px-5 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-8">
        <aside className="md:col-span-3 space-y-2 border-b md:border-b-0 md:border-r border-neutral-200 dark:border-white/10 pb-6 md:pb-0 md:pr-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
            Documentation
          </p>
          {["Quickstart", "Design Tokens", "Web3 Signer", "Card API", "Audit Reports"].map(
            (doc, idx) => (
              <div
                key={doc}
                className={`rounded-lg px-3 py-2 text-xs font-medium ${
                  idx === 0
                    ? "bg-[#ff5a1f]/15 text-[#ff5a1f]"
                    : "text-neutral-600 dark:text-neutral-400"
                }`}
              >
                {doc}
              </div>
            )
          )}
        </aside>

        <article className="md:col-span-9 space-y-5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ff5a1f]/15 px-3 py-1 text-xs font-medium text-[#ff5a1f]">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Template Docs</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-[-0.03em]">
            Quickstart &amp; CLI Install
          </h1>
          <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            Import the full AMOLED crypto trading landing page, multi-page app shell, tokens, and
            font bindings in one command.
          </p>
          <pre className="rounded-2xl border border-white/10 bg-[#0b0b0e] p-5 text-xs text-neutral-200 overflow-x-auto font-mono">
            <code>{`npx shadcn@latest add https://ui.incepture.dev/r/obsidian-crypto.json`}</code>
          </pre>
        </article>
      </main>
    </div>
  );
}
