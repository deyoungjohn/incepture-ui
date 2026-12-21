"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronUp, Layers } from "lucide-react";
import type { TemplatePageSpec } from "@/lib/registry-meta";
import { SkylineSaasLanding } from "./skyline-saas/landing-page";
import {
  SkylineAppShell,
  SkylineDemoPage,
  SkylineDocsPage,
  SkylineHowItWorksPage,
} from "./skyline-saas/subpages";
import { ObsidianCryptoLanding } from "./obsidian-crypto/landing-page";
import {
  ObsidianAppShell,
  ObsidianDemoPage,
  ObsidianDocsPage,
  ObsidianHowItWorksPage,
} from "./obsidian-crypto/subpages";
import { SettlementRailLanding } from "./openrail/landing-page";
import {
  OpenRailAgentsPage,
  OpenRailDevelopersPage,
  OpenRailFeaturesPage,
  OpenRailHowItWorksPage,
  OpenRailProofPage,
  OpenRailUseCasesPage,
  SettlementRailCheckoutPage,
  SettlementRailDemoPage,
  SettlementRailDocsPage,
  SettlementRailReceiptPage,
} from "./openrail/external-pages";
import { SettlementAppShell } from "./openrail/app-shell";
import { CartlyLanding } from "./cartly/landing-page";
import {
  CartlyDemoPage,
  CartlyDocsPage,
  CartlyFaucetPage,
  CartlyHostedPayPage,
  CartlyReceiptPage,
} from "./cartly/external-pages";
import { CartlyAppShell } from "./cartly/app-shell";
import { TemperLanding } from "./temper/landing-page";
import {
  TemperDemoPage,
  TemperDocsPage,
  TemperForTradersPage,
  TemperPassportPage,
  TemperStatsPage,
} from "./temper/external-pages";
import { TemperAppShell } from "./temper/app-shell";

function renderTemplatePage(slug: string, subpath: string[]) {
  const basePath = `/templates/${slug}/preview`;
  const head = subpath[0] ?? "";

  if (slug === "skyline-saas") {
    if (head === "") return <SkylineSaasLanding basePath={basePath} />;
    if (head === "app") return <SkylineAppShell basePath={basePath} subpath={subpath} />;
    if (head === "how-it-works")
      return <SkylineHowItWorksPage basePath={basePath} subpath={subpath} />;
    if (head === "demo") return <SkylineDemoPage basePath={basePath} subpath={subpath} />;
    if (head === "docs") return <SkylineDocsPage basePath={basePath} subpath={subpath} />;
    return <SkylineSaasLanding basePath={basePath} />;
  }

  if (slug === "obsidian-crypto") {
    if (head === "") return <ObsidianCryptoLanding basePath={basePath} />;
    if (head === "app") return <ObsidianAppShell basePath={basePath} subpath={subpath} />;
    if (head === "how-it-works")
      return <ObsidianHowItWorksPage basePath={basePath} subpath={subpath} />;
    if (head === "demo") return <ObsidianDemoPage basePath={basePath} subpath={subpath} />;
    if (head === "docs") return <ObsidianDocsPage basePath={basePath} subpath={subpath} />;
    return <ObsidianCryptoLanding basePath={basePath} />;
  }

  if (slug === "openrail") {
    if (head === "") return <SettlementRailLanding basePath={basePath} />;
    if (head === "features") return <OpenRailFeaturesPage basePath={basePath} />;
    if (head === "use-cases") return <OpenRailUseCasesPage basePath={basePath} />;
    if (head === "developers") return <OpenRailDevelopersPage basePath={basePath} />;
    if (head === "agents") return <OpenRailAgentsPage basePath={basePath} />;
    if (head === "how-it-works") return <OpenRailHowItWorksPage basePath={basePath} />;
    if (head === "proof") return <OpenRailProofPage basePath={basePath} />;
    if (head === "docs") return <SettlementRailDocsPage basePath={basePath} />;
    if (head === "demo") return <SettlementRailDemoPage basePath={basePath} />;
    if (head === "pay" || head === "checkout" || head === "c")
      return <SettlementRailCheckoutPage basePath={basePath} />;
    if (head === "receipt" || head === "r")
      return <SettlementRailReceiptPage basePath={basePath} />;
    if (head === "app") return <SettlementAppShell basePath={basePath} subpath={subpath} />;
    return <SettlementRailLanding basePath={basePath} />;
  }

  if (slug === "cartly") {
    if (head === "") return <CartlyLanding basePath={basePath} />;
    if (head === "demo") return <CartlyDemoPage basePath={basePath} />;
    if (head === "faucet") return <CartlyFaucetPage basePath={basePath} />;
    if (head === "docs") return <CartlyDocsPage basePath={basePath} />;
    if (head === "pay") return <CartlyHostedPayPage basePath={basePath} />;
    if (head === "receipt") return <CartlyReceiptPage basePath={basePath} />;
    if (head === "app") return <CartlyAppShell basePath={basePath} subpath={subpath} />;
    return <CartlyLanding basePath={basePath} />;
  }

  if (slug === "temper") {
    if (head === "") return <TemperLanding basePath={basePath} />;
    if (head === "stats") return <TemperStatsPage basePath={basePath} />;
    if (head === "for-traders") return <TemperForTradersPage basePath={basePath} />;
    if (head === "docs") return <TemperDocsPage basePath={basePath} />;
    if (head === "passport") return <TemperPassportPage basePath={basePath} />;
    if (head === "demo") return <TemperDemoPage basePath={basePath} />;
    if (head === "app") return <TemperAppShell basePath={basePath} subpath={subpath} />;
    return <TemperLanding basePath={basePath} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white p-8 text-sm">
      Template preview unavailable for &ldquo;{slug}&rdquo;.
    </div>
  );
}

/**
 * Frameless multi-page preview host for `/templates/[slug]/preview` and
 * `/templates/[slug]/preview/[...path]`.
 */
export function TemplatePreviewRouter({
  slug,
  subpath,
  pages,
}: {
  slug: string;
  subpath: string[];
  pages: TemplatePageSpec[];
}) {
  const [open, setOpen] = useState(false);
  const currentKey = subpath.join("/");

  return (
    <div className="relative min-h-screen">
      {renderTemplatePage(slug, subpath)}

      {/* Collapsible Floating Route Switcher */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
        {open && (
          <div className="max-h-[70vh] w-64 overflow-y-auto rounded-2xl border border-white/15 bg-neutral-950/95 p-2 text-white shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-white/10 px-2.5 py-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                Template Routes
              </span>
              <Link
                href={`/templates/${slug}`}
                className="inline-flex items-center gap-1 font-mono text-[10px] text-amber-400 hover:underline"
              >
                <ArrowLeft className="h-3 w-3" />
                Workbench
              </Link>
            </div>
            <div className="mt-1.5 space-y-0.5">
              {pages.map((pg) => {
                const href = pg.subpath
                  ? `/templates/${slug}/preview/${pg.subpath}`
                  : `/templates/${slug}/preview`;
                const isActive = currentKey === pg.subpath;
                return (
                  <Link
                    key={pg.subpath || "root"}
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition ${
                      isActive
                        ? "bg-white/15 font-semibold text-white"
                        : "text-neutral-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span>{pg.label}</span>
                    <span className="font-mono text-[10px] text-neutral-400">
                      /{pg.subpath}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-neutral-950/90 px-3.5 py-2 font-mono text-[11px] font-medium text-white shadow-xl backdrop-blur-md transition hover:bg-neutral-900 cursor-pointer"
        >
          <Layers className="h-3.5 w-3.5 text-[#3b93ff]" />
          <span>/{currentKey || "landing"}</span>
          <ChevronUp
            className={`h-3.5 w-3.5 text-neutral-400 transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>
    </div>
  );
}
