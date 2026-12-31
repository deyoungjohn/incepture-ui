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
import { handleCartlyApiRequest } from "./preview-mock-api";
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
      "Production-ready Figma + React checkout components encrypted in the browser with AES-256-GCM before upload.",
    priceDisplay: "10.00",
    asset: "CKB",
    fileName: "sea-fintech-ui-kit-manifest.json",
    e2eeClientEncrypted: true,
    demoLinkKey: "Y2FydGx5LWRlbW8temswMQ",
    seeded: true,
  },
  {
    slug: "fiber-commerce-playbook",
    type: "DIGITAL",
    title: "Fiber Commerce Playbook",
    description:
      "Complete engineering handbook covering Nervos Fiber HTLC preimages, instant cross-chain settlement, and CKB Spore DOB receipts.",
    priceDisplay: "5.00",
    asset: "CUSD",
    fileName: "fiber-commerce-playbook.json",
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
  const commitment = "4f5d3228d960e81c4392aa11bb22cc33dd44ee55ff6677889900aabb746bf533";
  const sporeTx = "0x7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d";
  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <a
          href="/templates/cartly/preview"
          className="inline-flex items-center gap-2 font-heading text-lg font-bold text-fg"
        >
          <span className="grid h-8 w-8 place-items-center rounded-control bg-accent text-accent-ink">
            C
          </span>
          Cartly
        </a>
        <span className="inline-flex items-center rounded-full bg-success-bg px-3 py-1 text-xs font-semibold text-success">
          PAID
        </span>
      </div>

      <div className="rounded-card border border-line bg-surface p-6 sm:p-8 shadow-card">
        <div className="border-b border-line pb-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Verifiable Fiber Receipt
          </p>
          <h1 className="mt-1 font-heading text-2xl font-bold tracking-tight text-fg">
            Fiber Commerce Playbook
          </h1>
          <p className="mt-1 font-mono text-xs text-muted">{orderId}</p>
        </div>

        <dl className="mt-5 divide-y divide-line text-sm">
          <div className="flex items-center justify-between py-3">
            <dt className="text-muted">Amount Paid</dt>
            <dd className="font-mono font-semibold text-fg">5.00 CUSD</dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="text-muted">Merchant</dt>
            <dd className="text-fg">Nusantara Studio</dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="text-muted">Product Type</dt>
            <dd>
              <span className="inline-flex rounded-full bg-crypto-bg px-2.5 py-0.5 text-xs font-semibold text-crypto-accent">
                DIGITAL
              </span>
            </dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="text-muted">Fulfillment</dt>
            <dd className="text-success">Delivered cryptographically</dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="text-muted">On-Chain Proof</dt>
            <dd>
              <a
                href={`https://pudge.explorer.nervos.org/transaction/${sporeTx}`}
                target="_blank"
                rel="noreferrer"
                className="text-crypto-accent hover:underline"
              >
                View on Nervos Explorer
              </a>
            </dd>
          </div>
          <div className="flex items-center justify-between py-3">
            <dt className="text-muted">Settled At</dt>
            <dd className="text-fg">Dec 18, 2026, 9:18 PM UTC</dd>
          </div>
          <div className="py-3">
            <dt className="mb-1.5 text-muted">Fiber Receipt Commitment (SHA-256)</dt>
            <dd>
              <CopyableHash value={commitment} />
            </dd>
          </div>
        </dl>

        <div className="mt-6">
          <MintSporeCard
            orderId={orderId}
            initialSpore={{
              sporeId: "0x4f5d3228d960e81c4392aa11bb22cc33dd44ee55ff6677889900aabb746bf533",
              txHash: sporeTx,
              ownerAddress: "ckt1qzda0cr08m85hc8jlnfp3zer7xulejywt49kt2rr0vthywaa50xwsqt435c3epyrupszm7khk6weq5lrlyt52lg48ucew",
              explorerUrl: `https://pudge.explorer.nervos.org/transaction/${sporeTx}`,
            } as never}
            sporeConfigured
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <a
            href="/templates/cartly/preview"
            className="inline-flex h-10 items-center rounded-control border border-line bg-surface-2 px-4 text-sm font-medium text-fg hover:bg-surface"
          >
            Back to Cartly
          </a>
          <DownloadPdfButton
            data={{
              orderId,
              productTitle: "Fiber Commerce Playbook",
              merchantName: "Nusantara Studio",
              amountDisplay: "5.00 CUSD",
              asset: "CUSD",
              productType: "DIGITAL",
              status: "PAID",
              fulfillment: "Delivered cryptographically",
              explorerUrl: `https://pudge.explorer.nervos.org/transaction/${sporeTx}`,
              commitment,
              settledAt: "Dec 18, 2026, 9:18 PM UTC",
            }}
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

  // 1) Dark by default, as tokens.css is, unless the visitor chose light before.
  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.theme) return;
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("cartly-theme");
    } catch {
      // ignore storage errors
    }
    html.dataset.theme = stored === "light" ? "light" : "dark";
    html.classList.toggle("dark", stored !== "light");
  }, []);

  // 2) Intercept Cartly relative /api/* fetches BEFORE child effects fire (zero 404 HTML errors).
  if (typeof window !== "undefined") {
    const w = window as unknown as { __ctOrigFetch?: typeof window.fetch };
    if (!w.__ctOrigFetch) {
      w.__ctOrigFetch = window.fetch.bind(window);
    }
    const orig = w.__ctOrigFetch;
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const urlStr =
        typeof input === "string"
          ? input
          : input instanceof URL
            ? input.toString()
            : input.url;
      const mocked = handleCartlyApiRequest(urlStr, init);
      if (mocked) return mocked;
      return orig(input, init);
    };
  }
  useEffect(() => {
    const w = window as unknown as { __ctOrigFetch?: typeof window.fetch; __ctMounts?: number };
    w.__ctMounts = (w.__ctMounts ?? 0) + 1;
    return () => {
      w.__ctMounts = (w.__ctMounts ?? 1) - 1;
      // In development React unmounts and remounts at once, so wait to see whether the page is really gone.
      setTimeout(() => {
        if (w.__ctMounts || !w.__ctOrigFetch) return;
        window.fetch = w.__ctOrigFetch;
        delete w.__ctOrigFetch;
      });
    };
  }, []);

  // 3) Auto-supply demo E2EE #fragment key on /pay/<slug> when missing so checkout renders directly.
  useEffect(() => {
    if (activeSubpath[0] === "pay" && !window.location.hash) {
      const prod = getCheckoutProduct(activeSubpath[1] || "sea-fintech-ui-kit");
      window.history.replaceState(null, "", `${window.location.pathname}#${prod.demoLinkKey}`);
    }
  }, [activeSubpath]);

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

/**
 * Embedded landing preview for catalog/workbench cards without global fetch overrides,
 * dataset.theme writes, or history mutations.
 */
export function CartlyEmbeddedPreview() {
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
      const prefixed = prefixCartlyHref(rawHref);
      if (prefixed !== rawHref) {
        e.preventDefault();
        router.push(prefixed);
      }
    },
    [router],
  );

  return (
    <div className="ct-root" data-embedded="true" onClickCapture={handleClickCapture}>
      <LandingPage />
    </div>
  );
}
