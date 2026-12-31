"use client";

import "./tokens.css";
import { useCallback, useEffect, useMemo, useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { CURATED_EQUITY_POOLS, DEFAULT_TEMPER_FIREWALL_PROGRAM_ID } from "@temper/core";
import { FirstPaintTheme } from "@tp/components/first-paint-theme";
import { StatsTablesTabs } from "@tp/components/marketing/stats-tables-tabs";
import type { OnchainPolicyPdaProof, OnchainTxProof } from "@tp/lib/onchain-proof";
import { PINE_PRESETS } from "@temper/core/pine";
import { lintPineScript } from "@temper/core/linter";
import { TEMPER_PREVIEW_BASE, prefixTemperHref } from "@tp/lib/preview-next-link";
import { Providers } from "@tp/components/providers";
import { MarketingNavbar } from "@tp/components/marketing/navbar";
import { MarketingFooter } from "@tp/components/marketing/footer";
import { DemoWorkspace } from "@tp/components/marketing/demo-workspace";
import { DocsShell } from "@tp/components/docs/docs-shell";
import { DocsArticle } from "@tp/components/docs/docs-article";
import { ALL_DOC_PAGES, getDocPage } from "@tp/lib/docs";
import { Sidebar, MobileNav } from "@tp/components/shell/sidebar";
import { SettingsPanel } from "@tp/components/shell/settings-panel";
import { MarketsTable } from "@tp/components/shell/markets-table";
import { FirewallWorkbench } from "@tp/components/shell/firewall-workbench";
import { StrategiesTable } from "@tp/components/shell/strategies-table";
import { PassportsTable } from "@tp/components/shell/passports-table";
import { TerminalWorkspace } from "@tp/components/TerminalWorkspace";
import { BacktesterWorkspace } from "@tp/components/BacktesterWorkspace";
import { PageHeader } from "@tp/components/shell/page-header";
import { KpiCard } from "@tp/components/shell/kpi-card";
import { SectionCard } from "@tp/components/shell/section-card";
import TemperLandingPage from "@tp/pages/landing";
import TemperForTradersPage from "@tp/pages/for-traders";
import { buildDemoBars, buildDemoBasis, handleTemperApiRequest } from "./preview-mock-api";

function buildStrategyRows() {
  return PINE_PRESETS.map((preset) => {
    let errors = 0;
    let warnings = 0;
    let diagnostics: Array<{
      ruleId: string;
      severity: "ERROR" | "WARN";
      line: number;
      message: string;
    }> = [];
    try {
      const report = lintPineScript(preset.source);
      errors = report?.errorCount ?? 0;
      warnings = report?.warningCount ?? 0;
      diagnostics = (report?.diagnostics ?? []).map((d) => ({
        ruleId: d.ruleId,
        severity: d.severity === "ERROR" ? "ERROR" : "WARN",
        line: d.line ?? 1,
        message: d.message,
      }));
    } catch {
      // safe fallback
    }
    return {
      id: preset.id,
      name: preset.name,
      description: preset.description,
      hash: `sha256:${preset.id.slice(0, 8)}9f8a7b6c`,
      errors,
      warnings,
      diagnostics,
    };
  });
}

const DEMO_PASSPORTS = [
  {
    id: "tsla-session-v1",
    strategyName: "TSLAx Session Guard v1",
    ticker: "TSLAx",
    timeframe: "1h",
    poolAddress: "CEQnejxG1FPzMS6UiLbcxNiMKrZM3x6GTZucpJoSeByy",
    scriptSha256: "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    gatePassed: true,
    gateScore: "7/7",
    memoSignature: "4wFEBE6KaMVdXU1TwH8SmdC7NGDA3q5TVEK9eP6LQqSY",
    createdAt: "2026-12-14T16:20:00Z",
  },
  {
    id: "nvda-vwap-guard-v2",
    strategyName: "NVDAx VWAP Basis Guard v2",
    ticker: "NVDAx",
    timeframe: "15m",
    poolAddress: "9X4vK8mPqR2wL5nT7bY3cH6jF1dG8sA4eW2zV9xU7mQ3",
    scriptSha256: "4a5b6c7d8e9f0123456789abcdef0123456789abcdef0123456789abcdef0123",
    gatePassed: true,
    gateScore: "7/7",
    memoSignature: "DyYzUzkD1a9QdCxai1BY7dQXDLDB63C5PwvJcy1P34M3",
    createdAt: "2026-12-12T10:05:00Z",
  },
];

function TemperOverview() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Overview"
        description="Real-time view of guarded Solana tokenized equity execution and active PolicyAccount PDAs."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Confirmed Onchain Txs" value="91" sublabel="Solana mainnet-beta" />
        <KpiCard label="Tracked Equities" value="41" sublabel="Verified CLMM pools" />
        <KpiCard label="Basis Cap" value="±75 bps" sublabel="Pre-trade firewall" />
        <KpiCard label="Policy PDAs" value="15" sublabel="Owner-signed vaults" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <SectionCard title="Terminal" description="Deploy guarded bots, inspect live CLMM depth, and simulate pre-trade risk rules.">
          <div className="flex flex-wrap gap-2">
            <a
              href="/templates/temper/preview/app/terminal"
              className="inline-flex h-9 items-center rounded-control bg-accent px-4 text-sm font-medium text-accent-ink hover:bg-accent-hover"
            >
              Open Terminal
            </a>
            <a
              href="/templates/temper/preview/app/markets"
              className="inline-flex h-9 items-center rounded-control border border-line bg-surface-2 px-4 text-sm font-medium text-fg hover:bg-surface"
            >
              Markets (41)
            </a>
            <a
              href="/templates/temper/preview/app/firewall"
              className="inline-flex h-9 items-center rounded-control border border-line bg-surface-2 px-4 text-sm font-medium text-fg hover:bg-surface"
            >
              Risk Firewall
            </a>
          </div>
        </SectionCard>
        <SectionCard title="Backtester" description="Stress-test Pine Script strategies against real tokenized equity OHLCV bars and basis.">
          <div className="flex flex-wrap gap-2">
            <a
              href="/templates/temper/preview/app/backtester"
              className="inline-flex h-9 items-center rounded-control bg-accent px-4 text-sm font-medium text-accent-ink hover:bg-accent-hover"
            >
              Open Backtester
            </a>
            <a
              href="/templates/temper/preview/app/strategies"
              className="inline-flex h-9 items-center rounded-control border border-line bg-surface-2 px-4 text-sm font-medium text-fg hover:bg-surface"
            >
              Strategies
            </a>
            <a
              href="/templates/temper/preview/app/passports"
              className="inline-flex h-9 items-center rounded-control border border-line bg-surface-2 px-4 text-sm font-medium text-fg hover:bg-surface"
            >
              Passports
            </a>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

const DEMO_PDAS: OnchainPolicyPdaProof[] = [
  {
    pda: "FdnyrhGxeVrKbmHbJHdZQux1VHoyUm82dr4NRBiZUAe3",
    solscanUrl: "https://solscan.io/account/FdnyrhGxeVrKbmHbJHdZQux1VHoyUm82dr4NRBiZUAe3",
    owner: "Hbe1Ro4bsyyD1mQ4nNPqKBUcgJcFFeLxt6vVDDYYZmjq",
    policyId: "tsla-session-v1",
    maxOrderUsd: 2500,
    dailySpendCapUsd: 10000,
    dailySpentUsd: 3420,
    maxBasisBps: 75,
    totalExecutions: 28,
    paused: false,
    scriptSha256Prefix: "9f86d081884c",
    allowedInputMints: ["EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"],
    allowedOutputMints: ["XsDoVfqeBukxuZHWhdvWHBhgEHjGNst4MLodqsJHzoB"],
  },
  {
    pda: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    solscanUrl: "https://solscan.io/account/7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    owner: "Hbe1Ro4bsyyD1mQ4nNPqKBUcgJcFFeLxt6vVDDYYZmjq",
    policyId: "nvda-vwap-guard-v2",
    maxOrderUsd: 5000,
    dailySpendCapUsd: 20000,
    dailySpentUsd: 7810,
    maxBasisBps: 50,
    totalExecutions: 24,
    paused: false,
    scriptSha256Prefix: "4a5b6c7d8e9f",
    allowedInputMints: ["EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"],
    allowedOutputMints: ["Xsc9qvGR1efVDFGLrVsmkzv3qi45LTBjeUKSPmx9qEh"],
  },
  {
    pda: "9X4vK8mPqR2wL5nT7bY3cH6jF1dG8sA4eW2zV9xU7mQ3",
    solscanUrl: "https://solscan.io/account/9X4vK8mPqR2wL5nT7bY3cH6jF1dG8sA4eW2zV9xU7mQ3",
    owner: "Hbe1Ro4bsyyD1mQ4nNPqKBUcgJcFFeLxt6vVDDYYZmjq",
    policyId: "aapl-breakout-v3",
    maxOrderUsd: 1500,
    dailySpendCapUsd: 6000,
    dailySpentUsd: 1200,
    maxBasisBps: 60,
    totalExecutions: 18,
    paused: false,
    scriptSha256Prefix: "7c8d9e0f1a2b",
    allowedInputMints: ["EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"],
    allowedOutputMints: ["XsbEhLAtcf6HdfpFZ5xEMdqW8nfAvcsP5bdudRLJzJp"],
  },
];

const DEMO_TXS: OnchainTxProof[] = [
  {
    index: 1,
    signature: "4wFEBE6KaMVdXU1TwH8SmdC7NGDA3q5TVEK9eP6LQqSY",
    solscanUrl: "https://solscan.io/tx/4wFEBE6KaMVdXU1TwH8SmdC7NGDA3q5TVEK9eP6LQqSY",
    slot: 312849210,
    blockTimeSec: 1797598000,
    timestampIso: "2026-12-18T12:46:40Z",
    status: "CONFIRMED",
    instruction: "guarded_swap_v1",
  },
  {
    index: 2,
    signature: "DyYzUzkD1a9QdCxai1BY7dQXDLDB63C5PwvJcy1P34M3",
    solscanUrl: "https://solscan.io/tx/DyYzUzkD1a9QdCxai1BY7dQXDLDB63C5PwvJcy1P34M3",
    slot: 312848904,
    blockTimeSec: 1797594000,
    timestampIso: "2026-12-18T11:40:00Z",
    status: "CONFIRMED",
    instruction: "guarded_swap_v1",
  },
  {
    index: 3,
    signature: "Fwdo6CjVKRdEP5XNr3FpiRBFuf3QERU1d6FafW38sNFS",
    solscanUrl: "https://solscan.io/tx/Fwdo6CjVKRdEP5XNr3FpiRBFuf3QERU1d6FafW38sNFS",
    slot: 312847512,
    blockTimeSec: 1797589000,
    timestampIso: "2026-12-18T10:16:40Z",
    status: "CONFIRMED",
    instruction: "init_policy_pda",
  },
  {
    index: 4,
    signature: "HSkiXctaEhf6SWopHv3KiTU3wm3V9zzc4nYVrtFsMRcf",
    solscanUrl: "https://solscan.io/tx/HSkiXctaEhf6SWopHv3KiTU3wm3V9zzc4nYVrtFsMRcf",
    slot: 312846001,
    blockTimeSec: 1797582000,
    timestampIso: "2026-12-18T08:20:00Z",
    status: "CONFIRMED",
    instruction: "guarded_swap_v1",
  },
  {
    index: 5,
    signature: "2YvaRw3sr1nJ47HvXwiBWbwQT5jFUbLiSDgEN73cHkhG",
    solscanUrl: "https://solscan.io/tx/2YvaRw3sr1nJ47HvXwiBWbwQT5jFUbLiSDgEN73cHkhG",
    slot: 312844880,
    blockTimeSec: 1797575000,
    timestampIso: "2026-12-18T06:23:20Z",
    status: "CONFIRMED",
    instruction: "update_policy_caps",
  },
];

function TemperStatsPreview() {
  return (
    <div className="min-h-dvh bg-bg text-fg">
      <MarketingNavbar />
      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 space-y-8">
        <div>
          <p className="text-sm font-semibold text-accent-text">Onchain Proof</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Live Solana Mainnet Stats
          </h1>
          <p className="mt-3 max-w-2xl text-muted">
            Every guarded swap and PolicyAccount PDA verified on Solana mainnet-beta.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard label="Confirmed Txs" value="91" sublabel="Mainnet-beta" />
          <KpiCard label="Guarded Swaps" value="70" sublabel="Firewall verified" />
          <KpiCard label="Policy PDAs" value="15" sublabel="Anchor program" />
          <KpiCard label="Weekend Blowups" value="0%" sublabel="Session guard active" />
        </div>
        <StatsTablesTabs
          pdas={DEMO_PDAS}
          transactions={DEMO_TXS}
          programId={DEFAULT_TEMPER_FIREWALL_PROGRAM_ID}
        />
      </main>
      <MarketingFooter />
    </div>
  );
}

function TemperAppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh bg-bg text-fg">
      <Sidebar initialCollapsed={false} />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileNav />
        <main className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export function TemperRealPreview({ subpath }: { subpath: string[] }) {
  const router = useRouter();
  const [activeSubpath, setActiveSubpath] = useState<string[]>(subpath);

  const demoBars = useMemo(() => buildDemoBars(142.5, 120), []);
  const demoBasis = useMemo(() => buildDemoBasis(demoBars), [demoBars]);
  const strategyRows = useMemo(() => buildStrategyRows(), []);
  const pools = useMemo(() => [...CURATED_EQUITY_POOLS], []);

  // 1) Sync data-theme="dark" on <html> when host uses .dark class so Temper Dark Mode activates immediately.
  useEffect(() => {
    const html = document.documentElement;
    if (!html.dataset.theme) {
      html.dataset.theme = html.classList.contains("dark") ? "dark" : "light";
    }
  }, []);

  // 2) Install synchronous /api/* fetch interceptor before child effects run.
  if (typeof window !== "undefined") {
    const w = window as unknown as { __tpOrigFetch?: typeof window.fetch };
    if (!w.__tpOrigFetch) {
      w.__tpOrigFetch = window.fetch.bind(window);
    }
    const orig = w.__tpOrigFetch;
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const urlStr =
        typeof input === "string"
          ? input
          : input instanceof URL
            ? input.toString()
            : input.url;
      const mocked = handleTemperApiRequest(urlStr);
      if (mocked) return mocked;
      return orig(input, init);
    };
  }
  useEffect(() => {
    const w = window as unknown as { __tpOrigFetch?: typeof window.fetch; __tpMounts?: number };
    w.__tpMounts = (w.__tpMounts ?? 0) + 1;
    return () => {
      w.__tpMounts = (w.__tpMounts ?? 1) - 1;
      // In development React unmounts and remounts at once, so wait to see whether the page is really gone.
      setTimeout(() => {
        if (w.__tpMounts || !w.__tpOrigFetch) return;
        window.fetch = w.__tpOrigFetch;
        delete w.__tpOrigFetch;
      });
    };
  }, []);

  const subpathKey = subpath.join("/");
  useEffect(() => {
    setActiveSubpath(subpath);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subpathKey]);

  useEffect(() => {
    const onPop = () => setActiveSubpath(pathToSubpath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const handleClickCapture = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const rawHref = anchor.getAttribute("href");
      if (!rawHref || !rawHref.startsWith("/")) return;
      const prefixed = prefixTemperHref(rawHref);
      const nextPath = prefixed.split("#")[0]?.split("?")[0] ?? prefixed;
      const nextSubpath = pathToSubpath(nextPath);

      if (
        (activeSubpath[0] === "app" && nextSubpath[0] === "app") ||
        (activeSubpath[0] === "docs" && nextSubpath[0] === "docs")
      ) {
        e.preventDefault();
        window.history.pushState(null, "", prefixed);
        setActiveSubpath(nextSubpath);
        return;
      }

      if (prefixed !== rawHref) {
        e.preventDefault();
        router.push(prefixed);
      }
    },
    [activeSubpath, router],
  );

  const head = activeSubpath[0] ?? "";
  const second = activeSubpath[1] ?? "";

  let content: React.ReactNode;
  if (head === "") {
    content = (
      <div className="min-h-dvh bg-bg text-fg">
        <MarketingNavbar />
        <TemperLandingPage />
        <MarketingFooter />
      </div>
    );
  } else if (head === "for-traders") {
    content = (
      <div className="min-h-dvh bg-bg text-fg">
        <MarketingNavbar />
        <TemperForTradersPage />
        <MarketingFooter />
      </div>
    );
  } else if (head === "stats") {
    content = <TemperStatsPreview />;
  } else if (head === "demo") {
    content = (
      <div className="min-h-dvh bg-bg text-fg">
        <MarketingNavbar />
        <main className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 space-y-8">
          <div className="space-y-3">
            <span className="inline-flex items-center rounded-full border border-line bg-surface-2 px-3 py-1 text-xs font-medium text-muted">
              Zero-Setup Interactive Sandbox · No Wallet Required
            </span>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Try the Temper Terminal &amp; Pine Backtester
            </h1>
            <p className="max-w-2xl text-sm text-muted">
              Stress-test Pine Script strategies against tokenized equity OHLCV bars and walk through
              onchain PolicyAccount PDA risk checks with zero wallet setup.
            </p>
            <a
              href="/templates/temper/preview/app"
              className="inline-flex h-9 items-center rounded-control bg-accent px-4 text-sm font-medium text-accent-ink hover:bg-accent-hover"
            >
              Open Full App Shell
            </a>
          </div>
          <DemoWorkspace
            backtesterSlot={
              <BacktesterWorkspace
                initialTab="ide"
                pools={pools}
                initialPoolAddress={pools[0]?.poolAddress ?? ""}
                initialBars={demoBars}
                initialBasis={demoBasis}
                verifiedPoolCount={pools.length}
                strategyRows={strategyRows as never}
              />
            }
          />
        </main>
        <MarketingFooter />
      </div>
    );
  } else if (head === "docs") {
    const page = (second ? getDocPage(second) : ALL_DOC_PAGES[0]) ?? ALL_DOC_PAGES[0]!;
    content = (
      <DocsShell>
        <DocsArticle page={page} />
      </DocsShell>
    );
  } else if (head === "app") {
    let inner: React.ReactNode;
    if (second === "") {
      inner = <TemperOverview />;
    } else if (second === "terminal") {
      inner = (
        <div className="space-y-6">
          <PageHeader
            title="Terminal"
            description="Deploy guarded bots, inspect live CLMM depth, and enforce pre-trade risk rules."
          />
          <TerminalWorkspace
            initialTab="trading"
            pools={pools}
            defaultPool={pools[0]!}
            validScriptSha256="demo-sha256-valid"
            thresholdsFingerprint="demo-thresholds-fp"
            signedGatePasses={{}}
            signedExpiredGatePasses={{}}
            signedEditedShaGatePasses={{}}
          />
        </div>
      );
    } else if (second === "backtester") {
      inner = (
        <div className="space-y-6">
          <PageHeader
            title="Backtester"
            description="Stress-test OpenPineScript strategies against tokenized equity OHLCV bars and basis."
          />
          <BacktesterWorkspace
            initialTab="ide"
            pools={pools}
            initialPoolAddress={pools[0]?.poolAddress ?? ""}
            initialBars={demoBars}
            initialBasis={demoBasis}
            verifiedPoolCount={pools.length}
            strategyRows={strategyRows as never}
          />
        </div>
      );
    } else if (second === "markets") {
      inner = (
        <div className="space-y-6">
          <PageHeader title="Equity Markets" description="Curated Solana tokenized equity CLMM pools." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <KpiCard label="Verified Equities" value={String(pools.length)} sublabel="Solana CLMM pools" />
            <KpiCard label="Aggregate Liquidity" value="$26.01M" sublabel="Across active pools" />
            <KpiCard label="24h Volume" value="$25.17M" sublabel="Onchain swaps" />
            <KpiCard label="Min Depth Floor" value="$250K" sublabel="Pre-trade gate rule" />
          </div>
          <MarketsTable pools={pools} />
        </div>
      );
    } else if (second === "firewall") {
      inner = (
        <div className="space-y-6">
          <PageHeader title="Risk Firewall" description="Interactive pre-trade risk gate simulator." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <KpiCard label="Max Basis Spread" value="±75 bps" sublabel="Off-hours cap" />
            <KpiCard label="Min Pool Depth" value="$250K" sublabel="CLMM liquidity floor" />
            <KpiCard label="Verified Pools" value={String(pools.length)} sublabel="Allowlisted mints" />
            <KpiCard label="Enforcement" value="Policy PDA" sublabel="Anchor onchain gate" />
          </div>
          <FirewallWorkbench
            pools={pools}
            validScriptSha256="demo-sha256-valid"
            thresholdsFingerprint="demo-thresholds-fp"
            signedGatePasses={{}}
            signedExpiredGatePasses={{}}
            signedEditedShaGatePasses={{}}
          />
        </div>
      );
    } else if (second === "strategies") {
      inner = (
        <div className="space-y-6">
          <PageHeader title="Strategies" description="Verified OpenPineScript presets with static lint status." />
          <div className="grid gap-4 sm:grid-cols-3">
            <KpiCard label="Preset Strategies" value={String(strategyRows.length)} sublabel="Ready to load" />
            <KpiCard label="Lint Clean" value={String(strategyRows.filter((r) => r.errors === 0).length)} sublabel="Zero blocking errors" />
            <KpiCard label="Runtime" value="OpenPine v6" sublabel="Browser + Worker parity" />
          </div>
          <StrategiesTable rows={strategyRows as never} />
        </div>
      );
    } else if (second === "passports") {
      inner = (
        <div className="space-y-6">
          <PageHeader title="Strategy Passports" description="Onchain SPL Memo v2 anchored strategy records." />
          <div className="grid gap-4 sm:grid-cols-3">
            <KpiCard label="Anchored Passports" value={String(DEMO_PASSPORTS.length)} sublabel="SPL Memo v2" />
            <KpiCard label="Gate Passed" value="7/7" sublabel="Pre-flight verified" />
            <KpiCard label="Network" value="Mainnet" sublabel="Solana mainnet-beta" />
          </div>
          <PassportsTable passports={DEMO_PASSPORTS as never} />
        </div>
      );
    } else if (second === "settings") {
      inner = (
        <div className="space-y-6">
          <PageHeader title="Settings" description="Execution mode, default slippage cap, and UI preferences." />
          <SectionCard
            title="Preferences"
            description="Saved locally in your browser; Risk Firewall hard caps cannot be bypassed."
          >
            <SettingsPanel />
          </SectionCard>
        </div>
      );
    } else {
      inner = <TemperOverview />;
    }
    content = <TemperAppLayout>{inner}</TemperAppLayout>;
  } else {
    content = (
      <div className="min-h-dvh bg-bg text-fg">
        <MarketingNavbar />
        <TemperLandingPage />
        <MarketingFooter />
      </div>
    );
  }

  return (
    <div className="tp-root" onClickCapture={handleClickCapture} suppressHydrationWarning>
      <FirstPaintTheme />
      <Providers>{content}</Providers>
    </div>
  );
}

function pathToSubpath(pathname: string): string[] {
  const rel = pathname.startsWith(TEMPER_PREVIEW_BASE)
    ? pathname.slice(TEMPER_PREVIEW_BASE.length)
    : pathname;
  return rel.split("/").filter(Boolean);
}

/**
 * Embedded landing preview for catalog/workbench cards without mounting next-themes,
 * global fetch overrides, wallet providers, or dataset.theme writes.
 */
export function TemperEmbeddedPreview({ heroOnly = false }: { heroOnly?: boolean }) {
  const router = useRouter();
  const handleClickCapture = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const rawHref = anchor.getAttribute("href");
      if (!rawHref || !rawHref.startsWith("/")) return;
      const prefixed = prefixTemperHref(rawHref);
      if (prefixed !== rawHref) {
        e.preventDefault();
        router.push(prefixed);
      }
    },
    [router],
  );

  return (
    <div className="tp-root" data-embedded="true" onClickCapture={handleClickCapture}>
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">
          <div className={heroOnly ? "bg-bg text-fg" : "min-h-dvh bg-bg text-fg"}>
            <MarketingNavbar />
            <TemperLandingPage />
            {!heroOnly && <MarketingFooter />}
          </div>
        </MotionConfig>
      </LazyMotion>
    </div>
  );
}
