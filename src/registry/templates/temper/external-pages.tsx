"use client";

import "./tokens.css";
import Link from "next/link";
import { useState } from "react";
import {
  Activity,
  BookOpen,
  CheckCircle2,
  Clock,
  FileCheck2,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Terminal,
} from "lucide-react";
import { TemperMarketingFooter, TemperMarketingNav } from "./landing-page";
import { TEMPER_PASSPORTS } from "./mock-data";

const MOCK_ONCHAIN_SWAPS = [
  { id: "sw-1", side: "Firewall Blocked", pair: "GOOGLx → USDC (Daily Cap)", notional: 1.0, status: "Blocked", tx: "Offchain" },
  { id: "sw-2", side: "Live Swap", pair: "GOOGLx → USDC", notional: 240.0, status: "Confirmed", tx: "3mUr…nnvg" },
  { id: "sw-3", side: "Live Swap", pair: "USDC → METAx", notional: 380.0, status: "Confirmed", tx: "2n2n…1FBu" },
  { id: "sw-4", side: "Live Swap", pair: "USDC → NVDAx", notional: 380.0, status: "Confirmed", tx: "5vB2…4pMj" },
];

/* ============================================================================
 * /stats — Live Solana Mainnet Proof (1:1 clone of temper.incepture.dev/stats)
 * ========================================================================== */
export function TemperStatsPage({
  basePath = "/templates/temper/preview",
}: {
  basePath?: string;
}) {
  const [tab, setTab] = useState<"swaps" | "pdas">("swaps");

  const pdas = [
    { pda: "7xKp…9mQv", owner: "BKWz…k36d", dailyCap: "$500.00", basisCap: "±75 bps", status: "Active" },
    { pda: "4nRt…2wLz", owner: "9mQp…4xRt", dailyCap: "$250.00", basisCap: "±50 bps", status: "Active" },
    { pda: "8vBn…6yJk", owner: "3cDf…8hNm", dailyCap: "$1,000.00", basisCap: "±75 bps", status: "Active" },
  ];

  return (
    <div className="tp-root min-h-screen bg-[var(--tp-bg)] text-[var(--tp-text)] antialiased">
      <TemperMarketingNav basePath={basePath} activeTab="stats" />
      <main>
        <section className="border-b border-[var(--tp-border)] py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--tp-success-bg)] px-3 py-1 text-[11px] font-semibold text-[var(--tp-success)]">
                <span className="size-1.5 rounded-full bg-[var(--tp-success)]" />
                Live Solana Mainnet Proof
              </span>
              <span className="rounded-full border border-[var(--tp-border)] bg-[var(--tp-surface)] px-3 py-1 text-[11px] font-medium text-[var(--tp-muted)]">
                0% Protocol Fees
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Every Trade, Onchain
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--tp-muted)] sm:text-[15px]">
              Every Policy PDA and guarded tokenized-equity swap below mirrors Temper&apos;s
              deployed Anchor Risk Firewall program (
              <code className="font-mono text-[var(--tp-accent-text)]">
                CepDtkCzjkvJxqYqU4djbYaUG3auV8gdwjAWeZWSuwL4
              </code>
              ) on Solana Mainnet.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Confirmed Mainnet Txs", "91"],
                ["Guarded Swaps Executed", "70"],
                ["Policy PDAs Deployed", "15"],
                ["Protocol Fees", "0%"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)] p-5"
                >
                  <p className="text-xs text-[var(--tp-muted)]">{k}</p>
                  <p className="mt-1 text-3xl font-bold tabular-nums">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTab("swaps")}
              className={`rounded-full px-4 py-2 text-xs font-semibold cursor-pointer ${
                tab === "swaps"
                  ? "bg-[var(--tp-accent)] text-[var(--tp-accent-ink)]"
                  : "border border-[var(--tp-border)] bg-[var(--tp-surface)] text-[var(--tp-muted)]"
              }`}
            >
              Guarded Swaps ({MOCK_ONCHAIN_SWAPS.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("pdas")}
              className={`rounded-full px-4 py-2 text-xs font-semibold cursor-pointer ${
                tab === "pdas"
                  ? "bg-[var(--tp-accent)] text-[var(--tp-accent-ink)]"
                  : "border border-[var(--tp-border)] bg-[var(--tp-surface)] text-[var(--tp-muted)]"
              }`}
            >
              PolicyAccount PDAs ({pdas.length})
            </button>
          </div>

          <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)]">
            {tab === "swaps" ? (
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[var(--tp-border)] bg-[var(--tp-surface-2)] text-[var(--tp-muted)]">
                  <tr>
                    <th className="px-4 py-3 font-medium">Type</th>
                    <th className="px-4 py-3 font-medium">Pair / Route</th>
                    <th className="px-4 py-3 font-medium">Notional</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 text-right font-medium">Signature</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--tp-border)]">
                  {MOCK_ONCHAIN_SWAPS.map((ex) => (
                    <tr key={ex.id}>
                      <td className="px-4 py-3 font-medium">{ex.side}</td>
                      <td className="px-4 py-3 text-[var(--tp-muted)]">{ex.pair}</td>
                      <td className="px-4 py-3 tabular-nums">${ex.notional.toFixed(2)}</td>
                      <td className="px-4 py-3">
                        <span
                          className={
                            ex.status === "Blocked"
                              ? "rounded-full bg-[var(--tp-danger-bg)] px-2 py-0.5 font-semibold text-[var(--tp-danger)]"
                              : "rounded-full bg-[var(--tp-success-bg)] px-2 py-0.5 font-semibold text-[var(--tp-success)]"
                          }
                        >
                          {ex.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-[var(--tp-accent-text)]">
                        {ex.tx}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[var(--tp-border)] bg-[var(--tp-surface-2)] text-[var(--tp-muted)]">
                  <tr>
                    <th className="px-4 py-3 font-medium">Policy PDA</th>
                    <th className="px-4 py-3 font-medium">Owner</th>
                    <th className="px-4 py-3 font-medium">24h Spend Cap</th>
                    <th className="px-4 py-3 font-medium">Basis Cap</th>
                    <th className="px-4 py-3 text-right font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--tp-border)]">
                  {pdas.map((p) => (
                    <tr key={p.pda}>
                      <td className="px-4 py-3 font-mono font-semibold text-[var(--tp-accent-text)]">
                        {p.pda}
                      </td>
                      <td className="px-4 py-3 font-mono text-[var(--tp-muted)]">{p.owner}</td>
                      <td className="px-4 py-3 tabular-nums">{p.dailyCap}</td>
                      <td className="px-4 py-3 tabular-nums">{p.basisCap}</td>
                      <td className="px-4 py-3 text-right text-[var(--tp-success)] font-semibold">
                        {p.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
      </main>
      <TemperMarketingFooter basePath={basePath} />
    </div>
  );
}

/* ============================================================================
 * /for-traders — Microstructure Breakdown (1:1 clone of temper.incepture.dev/for-traders)
 * ========================================================================== */
const COMPARISON_ROWS = [
  {
    dimension: "Weekend / Overnight Equity Hours",
    naive: "Trades 24/7 into thin weekend CLMM ticks with wide basis drift.",
    temper: "3-line US session & volume floor guard blocks off-hours fills automatically.",
  },
  {
    dimension: "Lookahead & Repainting",
    naive: "Hidden request.security() or close[0] leaks inflate historical Sharpe.",
    temper: "7-rule static AST linter flags lookahead & repainting before replay.",
  },
  {
    dimension: "Out-of-Sample Validation",
    naive: "Single in-sample backtest encourages curve-fitting to recent rallies.",
    temper: "Strict 70% train / 30% unseen holdout split enforced by 7-Point Gate.",
  },
  {
    dimension: "CLMM Slippage & Basis",
    naive: "Fixed 0.05% commission ignores real pool depth and USD peg divergence.",
    temper: "Live Raydium CLMM depth curve + ±75 bps basis cap + $250K liquidity floor.",
  },
  {
    dimension: "Execution Auditability",
    naive: "Unlinked manual clicks with no proof of which script version ran.",
    temper: "SHA-256 Strategy Passport bound on-chain via SPL Memo v2 on Jupiter v6.",
  },
];

export function TemperForTradersPage({
  basePath = "/templates/temper/preview",
}: {
  basePath?: string;
}) {
  return (
    <div className="tp-root min-h-screen bg-[var(--tp-bg)] text-[var(--tp-text)] antialiased">
      <TemperMarketingNav basePath={basePath} activeTab="for-traders" />
      <main>
        <section className="border-b border-[var(--tp-border)] py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <p className="text-xs font-medium text-[var(--tp-muted)]">For traders</p>
            <h1 className="mt-3 max-w-3xl text-3xl font-medium tracking-tight sm:text-5xl sm:leading-[1.08]">
              Why 24/7 Solana equity strategies bleed — and how Temper stops it
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--tp-muted)]">
              Tokenized stocks trade continuously on Raydium CLMM pools while Nasdaq and NYSE are
              closed 70% of the week. Temper turns Pine Script ideas into risk-gated execution
              pipelines engineered for that exact microstructure.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`${basePath}/demo`}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--tp-accent)] px-5 py-2.5 text-sm font-medium text-[var(--tp-accent-ink)]"
              >
                Compare Naive vs. Guarded Live
              </Link>
              <Link
                href={`${basePath}/app`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--tp-border)] bg-[var(--tp-surface)] px-5 py-2.5 text-sm font-medium"
              >
                Open Terminal
              </Link>
            </div>
          </div>
        </section>

        <section className="border-b border-[var(--tp-border)] py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="grid gap-5 md:grid-cols-3">
              <div className="rounded-xl border border-[var(--tp-border)] bg-[var(--tp-surface)] p-6">
                <Clock className="size-4 text-[var(--tp-accent-text)]" />
                <h2 className="mt-4 text-base font-semibold">The 3-Line Session Guard</h2>
                <p className="mt-2 text-xs leading-relaxed text-[var(--tp-muted)]">
                  Restricting entries to regular US market hours (13:00–22:00 UTC, Mon–Fri) avoids
                  weekend liquidity vacuums.
                </p>
                <pre className="mt-4 overflow-x-auto rounded-lg border border-[var(--tp-border)] bg-[var(--tp-bg)] p-3 font-mono text-[10.5px] text-[var(--tp-muted)]">{`is_us = dayofweek >= 2 and dayofweek <= 6
vol_ok = volume >= ta.sma(volume, 20) * 0.35
can_trade = is_us and vol_ok`}</pre>
              </div>
              <div className="rounded-xl border border-[var(--tp-border)] bg-[var(--tp-surface)] p-6">
                <Sliders className="size-4 text-[var(--tp-accent-text)]" />
                <h2 className="mt-4 text-base font-semibold">CLMM Depth &amp; Auto-TWAP</h2>
                <p className="mt-2 text-xs leading-relaxed text-[var(--tp-muted)]">
                  Models order size against live Raydium CLMM depth before routing any USDC.
                </p>
                <div className="mt-4 space-y-2 rounded-lg border border-[var(--tp-border)] bg-[var(--tp-bg)] p-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[var(--tp-muted)]">Pool Depth Floor</span>
                    <span className="font-semibold">$250,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--tp-muted)]">Basis Cap</span>
                    <span className="font-semibold">±75 bps</span>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-[var(--tp-border)] bg-[var(--tp-surface)] p-6">
                <FileCheck2 className="size-4 text-[var(--tp-accent-text)]" />
                <h2 className="mt-4 text-base font-semibold">SHA-256 Strategy Passports</h2>
                <p className="mt-2 text-xs leading-relaxed text-[var(--tp-muted)]">
                  Passing the 70/30 holdout gate mints a cryptographic passport anchored via SPL
                  Memo v2.
                </p>
              </div>
            </div>

            <div className="mt-12 overflow-hidden rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)]">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[var(--tp-border)] bg-[var(--tp-surface-2)] text-[var(--tp-muted)]">
                  <tr>
                    <th className="px-4 py-3 font-medium">Dimension</th>
                    <th className="px-4 py-3 font-medium">Naive Pine Bot</th>
                    <th className="px-4 py-3 font-medium text-[var(--tp-accent-text)]">Temper Guarded</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--tp-border)]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.dimension}>
                      <td className="px-4 py-3 font-semibold">{row.dimension}</td>
                      <td className="px-4 py-3 text-[var(--tp-muted)]">{row.naive}</td>
                      <td className="px-4 py-3 font-medium">{row.temper}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
      <TemperMarketingFooter basePath={basePath} />
    </div>
  );
}

/* ============================================================================
 * /docs — Documentation (1:1 clone of temper.incepture.dev/docs)
 * ========================================================================== */
const TEMPER_DOCS = [
  {
    slug: "getting-started",
    title: "Getting Started",
    body: "Paste any TradingView Pine Script v1–v6 strategy into Temper's Backtester, select one of 41 curated Solana tokenized equity pools, and run the 7-Point Preflight Gate inside a deterministic Web Worker.",
  },
  {
    slug: "preflight-gate",
    title: "7-Point Preflight Gate (70/30 Split)",
    body: "Every strategy is evaluated on 70% development candles and 30% unseen holdout candles. Scripts failing lookahead linting, max drawdown, minimum trade count, or CLMM slippage floors cannot deploy live.",
  },
  {
    slug: "risk-firewall",
    title: "Anchor Risk Firewall Policy PDA",
    body: "Temper is 100% non-custodial. Funds remain in your wallet ATA with a bounded SPL Token delegation enforced onchain by your PolicyAccount PDA (per-order notional cap, 24h spend cap, ±75 bps basis guard, and 1-click revoke).",
  },
];

export function TemperDocsPage({
  basePath = "/templates/temper/preview",
}: {
  basePath?: string;
}) {
  const [slug, setSlug] = useState(TEMPER_DOCS[0].slug);
  const current = TEMPER_DOCS.find((d) => d.slug === slug) ?? TEMPER_DOCS[0];

  return (
    <div className="tp-root min-h-screen bg-[var(--tp-bg)] text-[var(--tp-text)] antialiased">
      <TemperMarketingNav basePath={basePath} activeTab="docs" />
      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-1">
          {TEMPER_DOCS.map((d) => (
            <button
              key={d.slug}
              type="button"
              onClick={() => setSlug(d.slug)}
              className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-xs font-semibold cursor-pointer ${
                d.slug === slug
                  ? "bg-[var(--tp-accent)] text-[var(--tp-accent-ink)]"
                  : "text-[var(--tp-muted)] hover:bg-[var(--tp-surface-2)]"
              }`}
            >
              <BookOpen className="size-3.5 shrink-0" />
              {d.title}
            </button>
          ))}
        </aside>
        <article className="rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)] p-6 sm:p-10">
          <p className="text-xs font-semibold text-[var(--tp-accent-text)]">Temper Documentation</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">{current.title}</h1>
          <p className="mt-4 text-sm leading-relaxed text-[var(--tp-muted)]">{current.body}</p>
        </article>
      </main>
      <TemperMarketingFooter basePath={basePath} />
    </div>
  );
}

/* ============================================================================
 * /demo & /passport (existing exports upgraded with TemperMarketingNav + Footer)
 * ========================================================================== */
export function TemperDemoPage({
  basePath = "/templates/temper/preview",
}: {
  basePath?: string;
}) {
  const [guarded, setGuarded] = useState(true);

  return (
    <div className="tp-root min-h-screen bg-[var(--tp-bg)] text-[var(--tp-text)] antialiased">
      <TemperMarketingNav basePath={basePath} activeTab="demo" />
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[var(--tp-accent-text)]">Interactive Demo</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">
              Naive vs. Guarded Pine Script Replay
            </h1>
          </div>
          <div className="flex rounded-full border border-[var(--tp-border)] bg-[var(--tp-surface)] p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setGuarded(true)}
              className={`rounded-full px-4 py-1.5 cursor-pointer ${
                guarded ? "bg-[var(--tp-accent)] text-[var(--tp-accent-ink)]" : "text-[var(--tp-muted)]"
              }`}
            >
              Temper Guarded
            </button>
            <button
              type="button"
              onClick={() => setGuarded(false)}
              className={`rounded-full px-4 py-1.5 cursor-pointer ${
                !guarded ? "bg-[var(--tp-danger)] text-white" : "text-[var(--tp-muted)]"
              }`}
            >
              Naive 24/7 Bot
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)] p-5">
            <p className="text-xs text-[var(--tp-muted)]">30% Unseen Holdout PnL</p>
            <p
              className={`mt-1 text-3xl font-bold tabular-nums ${
                guarded ? "text-[var(--tp-success)]" : "text-[var(--tp-danger)]"
              }`}
            >
              {guarded ? "+$1,000.00" : "-$342.10"}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)] p-5">
            <p className="text-xs text-[var(--tp-muted)]">7-Point Gate Verdict</p>
            <p className="mt-1 flex items-center gap-2 text-lg font-semibold">
              {guarded ? (
                <>
                  <CheckCircle2 className="size-5 text-[var(--tp-success)]" /> PASS (7/7)
                </>
              ) : (
                <>
                  <ShieldAlert className="size-5 text-[var(--tp-danger)]" /> BLOCKED (3/7)
                </>
              )}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)] p-5">
            <p className="text-xs text-[var(--tp-muted)]">Weekend Basis Drag Saved</p>
            <p className="mt-1 text-3xl font-bold tabular-nums">{guarded ? "142 bps" : "0 bps"}</p>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <Link
            href={`${basePath}/app`}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--tp-accent)] px-5 text-sm font-medium text-[var(--tp-accent-ink)]"
          >
            <Terminal className="size-4" /> Open Full Terminal
          </Link>
        </div>
      </main>
      <TemperMarketingFooter basePath={basePath} />
    </div>
  );
}

export function TemperPassportPage({
  basePath = "/templates/temper/preview",
}: {
  basePath?: string;
}) {
  const passport = TEMPER_PASSPORTS[0];

  return (
    <div className="tp-root min-h-screen bg-[var(--tp-bg)] text-[var(--tp-text)] antialiased">
      <TemperMarketingNav basePath={basePath} activeTab="stats" />
      <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-[var(--tp-border)] bg-[var(--tp-surface)] p-6 sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--tp-success-bg)] px-3 py-1 text-xs font-semibold text-[var(--tp-success)]">
            <ShieldCheck className="size-3.5" /> Anchored on Solana Mainnet
          </span>
          <h1 className="mt-4 text-2xl font-semibold">{passport.strategy}</h1>
          <p className="mt-1 font-mono text-xs text-[var(--tp-muted)]">
            Passport ID: {passport.id} · Trader: {passport.trader}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 border-y border-[var(--tp-border)] py-4 text-xs">
            <div>
              <p className="text-[var(--tp-muted)]">Verified Return</p>
              <p className="mt-0.5 font-semibold text-[var(--tp-success)]">{passport.verifiedReturn}</p>
            </div>
            <div>
              <p className="text-[var(--tp-muted)]">Max Drawdown</p>
              <p className="mt-0.5 font-semibold tabular-nums">{passport.maxDrawdown}</p>
            </div>
            <div>
              <p className="text-[var(--tp-muted)]">Gate Score</p>
              <p className="mt-0.5 font-semibold text-[var(--tp-success)]">7 / 7 Passed</p>
            </div>
            <div>
              <p className="text-[var(--tp-muted)]">Memo Audit</p>
              <p className="mt-0.5 font-mono text-[var(--tp-accent-text)]">SPL Memo v2</p>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <Link
              href={`${basePath}/app/passports`}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[var(--tp-accent)] px-4 text-xs font-semibold text-[var(--tp-accent-ink)]"
            >
              <Activity className="size-3.5" /> View All Passports
            </Link>
          </div>
        </div>
      </main>
      <TemperMarketingFooter basePath={basePath} />
    </div>
  );
}
