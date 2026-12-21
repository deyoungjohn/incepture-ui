"use client";

import "./tokens.css";
import { useCallback, useEffect, useMemo, useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { CURATED_EQUITY_POOLS } from "@temper/core";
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
    let errorCount = 0;
    let warnCount = 0;
    try {
      const report = lintPineScript(preset.source);
      errorCount = report?.errorCount ?? 0;
      warnCount = report?.warningCount ?? 0;
    } catch {
      // safe fallback
    }
    return {
      preset,
      errorCount,
      warnCount,
    };
  });
}

function TemperOverview() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Overview"
        description="Real-time view of guarded Solana tokenized equity execution and active PolicyAccount PDAs."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Confirmed Onchain Txs" value="91" sublabel="Solana mainnet-beta" />
        <KpiCard label="Guarded Swaps" value="70" sublabel="Pre-trade firewall passed" />
        <KpiCard label="Active Policy PDAs" value="15" sublabel="Owner-signed vaults" />
        <KpiCard label="Off-Hours Slippage Events" value="0%" sublabel="24/7 session protection" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <SectionCard title="Terminal" description="Deploy guarded bots, inspect live CLMM depth, and simulate pre-trade risk rules.">
          <a
            href="/app/terminal"
            className="inline-flex h-9 items-center rounded-control bg-accent px-4 text-sm font-medium text-accent-ink hover:bg-accent-hover"
          >
            Open Terminal
          </a>
        </SectionCard>
        <SectionCard title="Backtester" description="Stress-test Pine Script strategies against real tokenized equity OHLCV bars and basis.">
          <a
            href="/app/backtester"
            className="inline-flex h-9 items-center rounded-control bg-accent px-4 text-sm font-medium text-accent-ink hover:bg-accent-hover"
          >
            Open Backtester
          </a>
        </SectionCard>
      </div>
    </div>
  );
}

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
    const w = window as unknown as { __tpOrigFetch?: typeof window.fetch };
    return () => {
      if (w.__tpOrigFetch) {
        window.fetch = w.__tpOrigFetch;
        delete w.__tpOrigFetch;
      }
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

      if (activeSubpath[0] === "app" && nextSubpath[0] === "app") {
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
        <main className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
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
      );
    } else if (second === "backtester") {
      inner = (
        <BacktesterWorkspace
          initialTab="ide"
          pools={pools}
          initialPoolAddress={pools[0]?.poolAddress ?? ""}
          initialBars={demoBars}
          initialBasis={demoBasis}
          verifiedPoolCount={pools.length}
          strategyRows={strategyRows as never}
        />
      );
    } else if (second === "markets") {
      inner = (
        <div className="space-y-6">
          <PageHeader title="Markets" description="Curated Solana tokenized equity CLMM pools." />
          <MarketsTable pools={pools} />
        </div>
      );
    } else if (second === "firewall") {
      inner = (
        <div className="space-y-6">
          <PageHeader title="Risk Firewall" description="Interactive pre-trade risk gate simulator." />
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
          <StrategiesTable rows={strategyRows as never} />
        </div>
      );
    } else if (second === "passports") {
      inner = (
        <div className="space-y-6">
          <PageHeader title="Strategy Passports" description="Onchain SPL Memo v2 anchored strategy records." />
          <PassportsTable passports={[]} />
        </div>
      );
    } else if (second === "settings") {
      inner = (
        <div className="space-y-6">
          <PageHeader title="Settings" description="Execution mode, default slippage cap, and UI preferences." />
          <SettingsPanel />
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
    <div className="tp-root" onClickCapture={handleClickCapture}>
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
