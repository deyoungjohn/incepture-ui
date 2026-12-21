"use client";

import "./tokens.css";
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { CARTLY_PREVIEW_BASE, prefixCartlyHref } from "@ct/lib/preview-next-link";
import { LandingPage } from "@ct/components/marketing/landing-page";
import { DemoStoreView, type DemoProductCard } from "@ct/components/demo/demo-store-view";
import { CusdFaucetView } from "@ct/components/faucet/cusd-faucet-view";
import { DocsShell } from "@ct/components/docs/docs-shell";
import { OnboardingView } from "@ct/components/onboarding/onboarding-view";
import { HostedCheckout } from "@ct/components/checkout/hosted-checkout";
import { CopyableHash } from "@ct/components/receipt/copyable-hash";
import { DownloadPdfButton } from "@ct/components/receipt/download-pdf-button";
import { MintSporeCard } from "@ct/components/receipt/mint-spore-card";
import { ReceiptBackLink } from "@ct/components/receipt/receipt-back-link";
import { DashboardShell } from "@ct/components/dashboard/sidebar";
import { ToastProvider } from "@ct/components/providers/toast-provider";
import { OverviewView } from "@ct/components/dashboard/overview-view";
import { ProductsView } from "@ct/components/dashboard/products-view";
import { NewProductForm } from "@ct/components/dashboard/new-product-form";
import { PaymentsView } from "@ct/components/dashboard/payments-view";
import { PayoutsView } from "@ct/components/dashboard/payouts-view";
import { NotificationsView } from "@ct/components/dashboard/notifications-view";
import { SettingsView } from "@ct/components/dashboard/settings-view";
import type { MerchantSessionSummary } from "@ct/components/dashboard/wallet-connect-modal";
import {
  getPopulatedOverviewSnapshot,
  getPopulatedPayoutsSnapshot,
} from "./preview-snapshots";

const DEMO_SESSION: MerchantSessionSummary = {
  authenticated: true,
  isDemo: true,
  merchant: {
    id: "m_demo_nusantara",
    name: "Nusantara Studio",
    email: "founder@nusantara.studio",
    slug: "nusantara",
    walletAddress: null,
    fiberNodePubkey: null,
    emailVerified: true,
  },
};

const DEMO_PRODUCTS: DemoProductCard[] = [
  {
    slug: "sea-fintech-ui-kit",
    type: "DIGITAL",
    title: "SEA Fintech UI Kit",
    description:
      "Production-ready React & Tailwind component kit encrypted in the browser with AES-256-GCM before upload.",
    priceDisplay: "10.00 CKB",
    asset: "CKB",
    fileName: "sea-fintech-ui-kit-v2.zip",
    e2eeClientEncrypted: true,
    demoLinkKey: "Y2FydGx5LWRlbW8temswMQ",
    seeded: true,
  },
  {
    slug: "fiber-commerce-playbook",
    type: "DIGITAL",
    title: "Fiber Commerce Playbook",
    description:
      "End-to-end engineering handbook covering HTLC settlement, preimage unlock, and Spore DOB receipts.",
    priceDisplay: "5.00 CUSD",
    asset: "CUSD",
    fileName: "fiber-commerce-playbook.pdf",
    e2eeClientEncrypted: true,
    demoLinkKey: "Y2FydGx5LWRlbW8temswMg",
    seeded: true,
  },
];

function getCheckoutProduct(slug: string) {
  const match = DEMO_PRODUCTS.find((p) => p.slug === slug) ?? DEMO_PRODUCTS[0]!;
  return {
    id: `prod_${match.slug}`,
    slug: match.slug,
    type: match.type,
    title: match.title,
    description: match.description,
    priceRaw: match.asset === "CUSD" ? "500000000" : "1000000000",
    priceDisplay: match.priceDisplay,
    asset: match.asset as "CKB" | "CUSD",
    status: "ACTIVE" as const,
    salesActive: true,
    fileName: match.fileName,
    e2eeClientEncrypted: true,
    images: [] as { key: string; url: string; alt?: string }[],
    merchantName: "Nusantara Studio",
    merchantSubdomain: "nusantara",
    demoLinkKey: match.demoLinkKey,
  };
}

function CartlyReceiptView({ orderId }: { orderId: string }) {
  const txHash = "0x9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08";
  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <ReceiptBackLink slug="sea-fintech-ui-kit" e2eeClientEncrypted />
      <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
              Verified Settlement Receipt
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text)]">
              SEA Fintech UI Kit
            </h1>
            <p className="mt-1 font-mono text-xs text-[var(--muted)]">{orderId}</p>
          </div>
          <span className="inline-flex items-center rounded-full bg-[var(--success-bg)] px-3 py-1 text-xs font-semibold text-[var(--success)]">
            Settled
          </span>
        </div>

        <dl className="mt-5 divide-y divide-[var(--border)] text-sm">
          <div className="flex justify-between py-3">
            <dt className="text-[var(--muted)]">Amount Paid</dt>
            <dd className="font-mono font-semibold text-[var(--text)]">10.00 CKB</dd>
          </div>
          <div className="flex justify-between py-3">
            <dt className="text-[var(--muted)]">Merchant</dt>
            <dd className="text-[var(--text)]">Nusantara Studio</dd>
          </div>
          <div className="flex justify-between py-3">
            <dt className="text-[var(--muted)]">Product Type</dt>
            <dd className="font-mono text-xs text-[var(--crypto-accent)]">DIGITAL · E2EE</dd>
          </div>
          <div className="flex justify-between py-3">
            <dt className="text-[var(--muted)]">Fulfillment</dt>
            <dd className="text-[var(--success)]">Preimage unlocked & decrypted</dd>
          </div>
          <div className="py-3">
            <dt className="mb-1 text-[var(--muted)]">SHA-256 Commitment</dt>
            <dd>
              <CopyableHash value={txHash} />
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <DownloadPdfButton
            data={{
              orderId,
              productTitle: "SEA Fintech UI Kit",
              merchantName: "Nusantara Studio",
              amountDisplay: "10.00 CKB",
              asset: "CKB",
              productType: "DIGITAL",
              status: "SETTLED",
              fulfillment: "Preimage unlocked & decrypted",
              explorerUrl: `https://pudge.explorer.nervos.org/transaction/${txHash}`,
              commitment: txHash,
              settledAt: "2026-12-18 14:22:10 UTC",
            }}
          />
        </div>

        <div className="mt-6">
          <MintSporeCard
            orderId={orderId}
            initialSpore={null}
            sporeConfigured={false}
          />
        </div>
      </div>
    </main>
  );
}

function renderAppRoute(subpath: string[]) {
  const s1 = subpath[1] ?? "";
  const s2 = subpath[2] ?? "";

  if (s1 === "" || s1 === "overview") {
    return <OverviewView snapshot={getPopulatedOverviewSnapshot()} />;
  }
  if (s1 === "products") {
    if (s2 === "new") return <NewProductForm />;
    return <ProductsView />;
  }
  if (s1 === "sales" || s1 === "payments") {
    return <PaymentsView snapshot={getPopulatedOverviewSnapshot()} />;
  }
  if (s1 === "payouts") {
    return <PayoutsView snapshot={getPopulatedPayoutsSnapshot()} />;
  }
  if (s1 === "notifications") {
    return <NotificationsView />;
  }
  if (s1 === "settings") {
    return <SettingsView />;
  }
  return <OverviewView snapshot={getPopulatedOverviewSnapshot()} />;
}

function renderRoute(subpath: string[]) {
  const head = subpath[0] ?? "";
  const second = subpath[1] ?? "";

  if (head === "") return <LandingPage />;
  if (head === "demo") return <DemoStoreView initialProducts={DEMO_PRODUCTS} />;
  if (head === "faucet") return <CusdFaucetView />;
  if (head === "docs") return <DocsShell />;
  if (head === "onboarding") {
    return (
      <OnboardingView
        initialSession={{
          authenticated: true,
          isDemo: true,
          merchant: {
            id: "m_demo_nusantara",
            name: "Nusantara Studio",
            email: "founder@nusantara.studio",
            slug: "nusantara",
            walletAddress: null,
            emailVerified: true,
          },
        }}
        verificationToken={null}
      />
    );
  }
  if (head === "pay") {
    return (
      <HostedCheckout
        product={getCheckoutProduct(second || "sea-fintech-ui-kit") as never}
      />
    );
  }
  if (head === "receipt") {
    return (
      <CartlyReceiptView
        orderId={second || "ord_475e44a87f8c94099175706e90d8c5df"}
      />
    );
  }
  if (head === "app") {
    return (
      <DashboardShell initialSession={DEMO_SESSION}>
        {renderAppRoute(subpath)}
      </DashboardShell>
    );
  }
  return <LandingPage />;
}

function pathToSubpath(pathname: string): string[] {
  const rel = pathname.startsWith(CARTLY_PREVIEW_BASE)
    ? pathname.slice(CARTLY_PREVIEW_BASE.length)
    : pathname;
  return rel.split("/").filter(Boolean);
}

export function CartlyRealPreview({ subpath }: { subpath: string[] }) {
  const router = useRouter();
  const [activeSubpath, setActiveSubpath] = useState<string[]>(subpath);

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
      const prefixed = prefixCartlyHref(rawHref);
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

  return (
    <div className="ct-root" onClickCapture={handleClickCapture}>
      <ToastProvider>{renderRoute(activeSubpath)}</ToastProvider>
    </div>
  );
}
