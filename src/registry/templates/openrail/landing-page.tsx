"use client";

import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { OpenrailGlobeHero } from "@/registry/openrail-globe-hero";
import { OpenrailRingCarousel } from "@/registry/openrail-ring-carousel";
import { OpenrailBandCta } from "@/registry/openrail-band-cta";

export interface SettlementRailLandingProps {
  basePath?: string;
}

export function SettlementRailLanding({
  basePath = "/templates/openrail/preview",
}: SettlementRailLandingProps) {
  const linkTo = (sub: string) =>
    basePath ? `${basePath}${sub ? `/${sub}` : ""}` : `/${sub}`;

  return (
    <div
      style={{ ["--accent" as string]: "#3f46fe" }}
      className="@container w-full min-h-screen bg-[#f7f8fa] dark:bg-black text-[#0f172a] dark:text-[#f2f3f7] selection:bg-[#3f46fe] selection:text-white [&_*::selection]:bg-[#3f46fe] [&_*::selection]:text-white transition-colors"
    >
      {/* Top Marketing Header */}
      <header className="sticky top-0 z-30 border-b border-[#e4e7ee] dark:border-[#2b2b33] bg-[#f7f8fa]/90 dark:bg-black/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 @2xl:px-8">
          <Link
            href={linkTo("")}
            className="inline-flex items-center gap-2 font-semibold tracking-[-0.025em] text-[#0f172a] dark:text-white"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-[9px] bg-[#3f46fe] text-white">
              <Layers className="h-4 w-4" />
            </span>
            <span className="text-[15px]">OpenRail</span>
          </Link>

          <nav
            aria-label="Template pages"
            className="hidden @3xl:flex items-center gap-6 text-xs font-medium text-[#5b6b82] dark:text-[#9aa3b2]"
          >
            <Link href={linkTo("app")} className="transition hover:text-[#0f172a] dark:hover:text-white">
              Dashboard
            </Link>
            <Link href={linkTo("pay")} className="transition hover:text-[#0f172a] dark:hover:text-white">
              Hosted Pay
            </Link>
            <Link href={linkTo("checkout")} className="transition hover:text-[#0f172a] dark:hover:text-white">
              Checkout
            </Link>
            <Link href={linkTo("receipt")} className="transition hover:text-[#0f172a] dark:hover:text-white">
              Receipt
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle
              start="bottom-up"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] text-[#5b6b82] dark:text-[#9aa3b2] transition hover:text-[#0f172a] dark:hover:text-white cursor-pointer"
            />
            <Link
              href={linkTo("app")}
              className="inline-flex h-9 items-center gap-1.5 rounded-[10px] bg-[#3f46fe] px-4 text-xs font-semibold text-white transition hover:bg-[#2e35e0]"
            >
              <span>Open App</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* 1:1 Cloned External Landing Sections */}
      <main>
        <OpenrailGlobeHero />
        <OpenrailRingCarousel />
        <OpenrailBandCta />
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#0d0d11] py-10">
        <div className="mx-auto max-w-6xl px-5 @2xl:px-8 flex flex-col @2xl:flex-row items-center justify-between gap-4 text-xs text-[#5b6b82] dark:text-[#9aa3b2]">
          <span className="inline-flex items-center gap-2 font-semibold text-[#0f172a] dark:text-white">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#3f46fe] text-white">
              <Layers className="h-3.5 w-3.5" />
            </span>
            Rail
          </span>
          <div className="flex flex-wrap items-center gap-6">
            <Link href={linkTo("app")} className="hover:text-[#3f46fe] dark:hover:text-[#8b90ff]">
              Dashboard
            </Link>
            <Link href={linkTo("app/invoices")} className="hover:text-[#3f46fe] dark:hover:text-[#8b90ff]">
              Invoices
            </Link>
            <Link href={linkTo("pay")} className="hover:text-[#3f46fe] dark:hover:text-[#8b90ff]">
              Hosted Pay
            </Link>
            <Link href={linkTo("checkout")} className="hover:text-[#3f46fe] dark:hover:text-[#8b90ff]">
              Checkout
            </Link>
            <Link href={linkTo("receipt")} className="hover:text-[#3f46fe] dark:hover:text-[#8b90ff]">
              Receipt
            </Link>
          </div>
          <p className="font-mono text-[11px]">© 2026 OpenRail. Frontend Kit.</p>
        </div>
      </footer>
    </div>
  );
}
