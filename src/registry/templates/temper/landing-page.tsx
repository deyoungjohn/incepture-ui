"use client";

import Link from "next/link";
import { Activity, ArrowRight, ShieldCheck } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { TemperTrustShowcase } from "@/registry/temper-trust-showcase";
import { TemperClosingCta } from "@/registry/temper-closing-cta";
import { TEMPER_ACCOUNT } from "./mock-data";

export interface TemperLandingProps {
  basePath?: string;
}

export function TemperLanding({
  basePath = "/templates/temper/preview",
}: TemperLandingProps) {
  const linkTo = (sub: string) =>
    basePath ? `${basePath}${sub ? `/${sub}` : ""}` : `/${sub}`;

  return (
    <div
      style={{ ["--accent" as string]: "#1d6bff" }}
      className="@container w-full min-h-screen bg-[#f1f4f9] dark:bg-[#09090b] text-[#0f172a] dark:text-[#f5f5f7] selection:bg-[#1d6bff] selection:text-white [&_*::selection]:bg-[#1d6bff] [&_*::selection]:text-white transition-colors"
    >
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-[#cbd5e1] dark:border-[#222227] bg-[#f1f4f9]/90 dark:bg-[#09090b]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 @2xl:px-8">
          <Link href={linkTo("")} className="inline-flex items-center gap-2 font-bold tracking-[-0.025em]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563eb] dark:bg-[#1d6bff] text-white">
              <Activity className="h-4 w-4" />
            </span>
            <span className="text-[16px]">Temper</span>
          </Link>

          <nav className="hidden @3xl:flex items-center gap-6 text-xs font-medium text-[#475569] dark:text-[#9898a0]">
            <Link href={linkTo("app")} className="hover:text-[#0f172a] dark:hover:text-white">
              Terminal
            </Link>
            <Link href={linkTo("app/markets")} className="hover:text-[#0f172a] dark:hover:text-white">
              Markets
            </Link>
            <Link href={linkTo("passport")} className="hover:text-[#0f172a] dark:hover:text-white">
              Passports
            </Link>
            <Link href={linkTo("demo")} className="hover:text-[#0f172a] dark:hover:text-white">
              Firewall Demo
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle
              start="bottom-up"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#cbd5e1] dark:border-[#222227] bg-white dark:bg-[#121215] text-[#475569] dark:text-[#9898a0] cursor-pointer"
            />
            <Link
              href={linkTo("app")}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#2563eb] dark:bg-[#1d6bff] px-4 text-xs font-semibold text-white transition hover:bg-[#1d4ed8]"
            >
              <span>Launch Terminal</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 @2xl:px-8 pt-14 pb-16 @3xl:pt-20">
        <div className="grid grid-cols-1 @4xl:grid-cols-12 items-center gap-10">
          <div className="@4xl:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cbd5e1] dark:border-[#222227] bg-white dark:bg-[#121215] px-3.5 py-1 text-xs font-medium text-[#1d4ed8] dark:text-[#5b9cf6]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Pre-Trade Risk Firewall &amp; Verifiable Passports</span>
            </span>

            <h1 className="text-4xl @2xl:text-5xl @4xl:text-[3.5rem] font-bold tracking-[-0.035em] leading-[1.04]">
              Disciplined execution.
              <br />
              <span className="text-[#2563eb] dark:text-[#5b9cf6]">Verifiable</span> track records.
            </h1>

            <p className="max-w-lg text-sm @2xl:text-base leading-relaxed text-[#475569] dark:text-[#9898a0]">
              Backtest strategies, enforce deterministic pre-trade risk limits, and anchor
              auditable performance passports on-chain.
            </p>

            <div className="flex flex-col @xl:flex-row items-stretch @xl:items-center gap-3 pt-1">
              <Link
                href={linkTo("app")}
                className="inline-flex w-full @xl:w-auto items-center justify-center gap-2 rounded-lg bg-[#2563eb] dark:bg-[#1d6bff] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1d4ed8]"
              >
                <span>Open Trading Terminal</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={linkTo("passport")}
                className="inline-flex w-full @xl:w-auto items-center justify-center gap-2 rounded-lg border border-[#cbd5e1] dark:border-[#222227] bg-white dark:bg-[#121215] px-6 py-3.5 text-sm font-semibold transition hover:bg-[#edf1f8] dark:hover:bg-[#1a1a1f]"
              >
                <span>Inspect Passport</span>
              </Link>
            </div>
          </div>

          {/* Right Live Risk Card */}
          <div className="@4xl:col-span-5">
            <div className="rounded-xl border border-[#cbd5e1] dark:border-[#222227] bg-white dark:bg-[#121215] p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-[#cbd5e1] dark:border-[#222227] pb-4">
                <div>
                  <p className="text-xs text-[#475569] dark:text-[#9898a0]">Verified Realized PnL</p>
                  <p className="mt-1 text-3xl font-bold tabular-nums text-[#047857] dark:text-[#16c784]">
                    +{TEMPER_ACCOUNT.realizedPnlUsd}
                  </p>
                </div>
                <span className="rounded-md bg-[#047857]/12 dark:bg-[#16c784]/15 px-2.5 py-1 text-xs font-semibold text-[#047857] dark:text-[#16c784]">
                  {TEMPER_ACCOUNT.firewallStatus}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 text-xs">
                {[
                  { label: "Win Rate", val: TEMPER_ACCOUNT.winRate },
                  { label: "Sharpe", val: TEMPER_ACCOUNT.sharpeRatio },
                  { label: "Max DD", val: TEMPER_ACCOUNT.maxDrawdown },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-lg border border-[#dce3ee] dark:border-[#222227] bg-[#edf1f8] dark:bg-[#1a1a1f] p-3"
                  >
                    <p className="text-[11px] text-[#475569] dark:text-[#9898a0]">{m.label}</p>
                    <p className="mt-1 text-base font-bold tabular-nums">{m.val}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cloned 1:1 Temper Sections */}
      <TemperTrustShowcase />
      <TemperClosingCta />

      {/* Footer */}
      <footer className="border-t border-[#cbd5e1] dark:border-[#222227] py-10">
        <div className="mx-auto max-w-6xl px-5 @2xl:px-8 flex flex-col @2xl:flex-row items-center justify-between gap-4 text-xs text-[#475569] dark:text-[#9898a0]">
          <span className="inline-flex items-center gap-2 font-bold text-[#0f172a] dark:text-white">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#2563eb] dark:bg-[#1d6bff] text-white">
              <Activity className="h-3.5 w-3.5" />
            </span>
            Temper
          </span>
          <div className="flex flex-wrap gap-6">
            <Link href={linkTo("app")} className="hover:text-[#1d6bff]">Terminal</Link>
            <Link href={linkTo("app/markets")} className="hover:text-[#1d6bff]">Markets</Link>
            <Link href={linkTo("passport")} className="hover:text-[#1d6bff]">Passports</Link>
            <Link href={linkTo("demo")} className="hover:text-[#1d6bff]">Firewall Demo</Link>
          </div>
          <p className="text-[11px]">© 2026 Temper.</p>
        </div>
      </footer>
    </div>
  );
}
