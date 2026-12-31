"use client";

import "./tokens.css";
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { FirstPaintTheme } from "@or/components/first-paint-theme";
import { OPENRAIL_PREVIEW_BASE, prefixOpenrailHref } from "@or/lib/preview-next-link";
import { Providers } from "@or/components/providers";
import { AuthProvider } from "@or/components/auth/auth-provider";
import { AppShell } from "@or/components/shell/app-shell";
import { PublicShell } from "@or/components/shell/public-shell";
import { DocPage } from "@or/components/docs/doc-page";
import { PayScreen } from "@or/components/pay/pay-screen";
import { CheckoutScreen } from "@or/modules/checkout/checkout-screen";
import { PayByRef } from "@or/components/pay/invoice-ref";
import { ReceiptScreen } from "@or/components/w5/receipt-screen";
import { DashboardScreen } from "@or/components/dash/dashboard-screen";
import { InvoicesScreen } from "@or/components/dash/invoices-screen";
import { IssueScreen } from "@or/components/dash/issue-screen";
import { InvoiceDetailScreen } from "@or/components/dash/invoice-detail-screen";
import { TransferScreen } from "@or/components/claim/transfer-screen";
import { PaymentsScreen } from "@or/components/dash/payments-screen";
import { StatementsScreen } from "@or/components/w5/statements-screen";
import { CashoutScreen } from "@or/components/w5/cashout-screen";
import { DevelopersScreen } from "@or/components/setup/developers-screen";
import { SettingsScreen } from "@or/components/setup/settings-screen";
import { OnboardingScreen } from "@or/components/setup/onboarding-screen";
import LandingPage from "@or/pages/page";
import { LandingNav } from "@or/components/landing/nav";
import { Hero } from "@or/components/landing/sections";
import FeaturesPage from "@or/pages/features/page";
import UseCasesPage from "@or/pages/use-cases/page";
import DevelopersPage from "@or/pages/developers/page";
import AgentsPage from "@or/pages/agents/page";
import HowItWorksPage from "@or/pages/how-it-works/page";
import ProofPage from "@or/pages/proof/page";
import { PROOF_ROWS } from "@or/lib/proof-data";

function renderAppRoute(subpath: string[]) {
  const s1 = subpath[1] ?? "";
  const s2 = subpath[2] ?? "";
  const s3 = subpath[3] ?? "";

  if (s1 === "") return <DashboardScreen />;
  if (s1 === "invoices") {
    if (s2 === "new") return <IssueScreen />;
    if (s2 && s3 === "transfer") return <TransferScreen tokenId={s2} />;
    if (s2) return <InvoiceDetailScreen id={s2} />;
    return <InvoicesScreen />;
  }
  if (s1 === "payments") return <PaymentsScreen />;
  if (s1 === "statements") return <StatementsScreen />;
  if (s1 === "payout" || s1 === "cashout") return <CashoutScreen />;
  if (s1 === "developers") return <DevelopersScreen />;
  if (s1 === "settings") return <SettingsScreen />;
  if (s1 === "onboarding") return <OnboardingScreen />;
  return <DashboardScreen />;
}

function renderRoute(subpath: string[]) {
  const head = subpath[0] ?? "";
  const second = subpath[1] ?? "";
  const third = subpath[2] ?? "";

  if (head === "") return <LandingPage />;
  if (head === "features") return <FeaturesPage />;
  if (head === "use-cases") return <UseCasesPage />;
  if (head === "developers") return <DevelopersPage />;
  if (head === "agents") return <AgentsPage />;
  if (head === "how-it-works") return <HowItWorksPage />;
  if (head === "proof") return <ProofPage />;
  if (head === "docs") {
    return <DocPage slug={second || "introduction"} />;
  }
  if (head === "pay") {
    return (
      <PublicShell wide>
        <PayScreen tokenId={second || "c-1"} />
      </PublicShell>
    );
  }
  if (head === "c" || head === "checkout") {
    return (
      <PublicShell wide>
        <CheckoutScreen id={second || "belmonte-c2f5abdd15ea"} />
      </PublicShell>
    );
  }
  if (head === "r" || head === "receipt") {
    return (
      <PublicShell wide>
        <ReceiptScreen hash={second || PROOF_ROWS[0]?.tx || ""} />
      </PublicShell>
    );
  }
  if (second === "inv" && third) {
    return (
      <PublicShell wide>
        <PayByRef invoiceRef={third} />
      </PublicShell>
    );
  }
  if (head === "demo") {
    return (
      <AuthProvider>
        <AppShell>
          <DashboardScreen />
        </AppShell>
      </AuthProvider>
    );
  }
  if (head === "app") {
    return (
      <AuthProvider>
        <AppShell>{renderAppRoute(subpath)}</AppShell>
      </AuthProvider>
    );
  }
  return <LandingPage />;
}

function pathToSubpath(pathname: string): string[] {
  const rel = pathname.startsWith(OPENRAIL_PREVIEW_BASE)
    ? pathname.slice(OPENRAIL_PREVIEW_BASE.length)
    : pathname;
  return rel.split("/").filter(Boolean);
}

export function OpenRailRealPreview({ subpath }: { subpath: string[] }) {
  const router = useRouter();
  const [activeSubpath, setActiveSubpath] = useState<string[]>(subpath);

  // Sync when Next.js route prop updates (e.g. external navigation or route switcher).
  const subpathKey = subpath.join("/");
  useEffect(() => {
    setActiveSubpath(subpath);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subpathKey]);

  // Handle browser back/forward seamlessly inside /app/*.
  useEffect(() => {
    const onPop = () => {
      setActiveSubpath(pathToSubpath(window.location.pathname));
    };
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
      const prefixed = prefixOpenrailHref(rawHref);
      const nextPath = prefixed.split("#")[0]?.split("?")[0] ?? prefixed;
      const nextSubpath = pathToSubpath(nextPath);

      // Instant in-place transitions inside /app/* so AppShell stays mounted with zero blank flash.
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

  return (
    <div className="or-root" onClickCapture={handleClickCapture} suppressHydrationWarning>
      <FirstPaintTheme />
      <Providers>{renderRoute(activeSubpath)}</Providers>
    </div>
  );
}

/**
 * Embedded landing preview for catalog/workbench cards without mounting next-themes
 * or mutating :root tokens, window.history, or wallet providers.
 */
export function OpenRailEmbeddedPreview({ heroOnly = false }: { heroOnly?: boolean }) {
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
      const prefixed = prefixOpenrailHref(rawHref);
      if (prefixed !== rawHref) {
        e.preventDefault();
        router.push(prefixed);
      }
    },
    [router],
  );

  return (
    <div className="or-root" data-embedded="true" onClickCapture={handleClickCapture}>
      {heroOnly ? (
        <div className="bg-bg text-text pb-14">
          <LandingNav />
          <Hero />
        </div>
      ) : (
        <LandingPage />
      )}
    </div>
  );
}
