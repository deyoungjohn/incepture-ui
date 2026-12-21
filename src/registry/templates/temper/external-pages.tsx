"use client";

import { useState } from "react";
import Link from "next/link";
import { Activity, ArrowLeft, CheckCircle2, ShieldAlert, ShieldCheck } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { TEMPER_PASSPORTS } from "./mock-data";

function TemperTopBar({ basePath, title }: { basePath: string; title: string }) {
  return (
    <header className="border-b border-[#cbd5e1] dark:border-[#222227] bg-white/90 dark:bg-[#121215]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-2.5">
          <Link href={basePath} className="inline-flex items-center gap-2 font-bold">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#2563eb] dark:bg-[#1d6bff] text-white">
              <Activity className="h-3.5 w-3.5" />
            </span>
            <span className="text-sm">Temper</span>
          </Link>
          <span className="text-xs text-[#475569] dark:text-[#9898a0]">/ {title}</span>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle
            start="bottom-up"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#cbd5e1] dark:border-[#222227] bg-[#f1f4f9] dark:bg-[#09090b] text-[#475569] dark:text-[#9898a0] cursor-pointer"
          />
          <Link
            href={`${basePath}/app`}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#cbd5e1] dark:border-[#222227] px-3 text-xs font-medium"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Terminal</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export function TemperPassportPage({ basePath }: { basePath: string }) {
  const passport = TEMPER_PASSPORTS[0];

  return (
    <div
      style={{ ["--accent" as string]: "#1d6bff" }}
      className="min-h-screen bg-[#f1f4f9] dark:bg-[#09090b] text-[#0f172a] dark:text-[#f5f5f7] selection:bg-[#1d6bff] selection:text-white [&_*::selection]:bg-[#1d6bff] [&_*::selection]:text-white"
    >
      <TemperTopBar basePath={basePath} title={`passport/${passport.id}`} />
      <main className="mx-auto max-w-3xl px-5 sm:px-8 py-12">
        <article className="rounded-xl border border-[#cbd5e1] dark:border-[#222227] bg-white dark:bg-[#121215] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#cbd5e1] dark:border-[#222227] pb-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#047857]/12 dark:bg-[#16c784]/15 px-3 py-0.5 text-xs font-semibold text-[#047857] dark:text-[#16c784]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                On-Chain Anchored Passport
              </span>
              <h1 className="mt-3 text-2xl font-bold">{passport.strategy}</h1>
              <p className="text-xs text-[#475569] dark:text-[#9898a0]">
                Trader: {passport.trader} · Anchored {passport.anchoredAt}
              </p>
            </div>
            <span className="rounded-lg border border-[#cbd5e1] dark:border-[#222227] px-3 py-1.5 text-xs font-semibold">
              {passport.id}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Verified Return", val: passport.verifiedReturn, tone: "text-[#047857] dark:text-[#16c784]" },
              { label: "Max Drawdown", val: passport.maxDrawdown, tone: "" },
              { label: "Risk Breaches", val: "0", tone: "text-[#2563eb] dark:text-[#5b9cf6]" },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-lg border border-[#dce3ee] dark:border-[#222227] bg-[#edf1f8] dark:bg-[#1a1a1f] p-4"
              >
                <p className="text-[11px] text-[#475569] dark:text-[#9898a0]">{m.label}</p>
                <p className={`mt-1 text-2xl font-bold tabular-nums ${m.tone}`}>{m.val}</p>
              </div>
            ))}
          </div>
        </article>
      </main>
    </div>
  );
}

export function TemperDemoPage({ basePath }: { basePath: string }) {
  const [sizePct, setSizePct] = useState(12);
  const blocked = sizePct > 15;

  return (
    <div
      style={{ ["--accent" as string]: "#1d6bff" }}
      className="min-h-screen bg-[#f1f4f9] dark:bg-[#09090b] text-[#0f172a] dark:text-[#f5f5f7] selection:bg-[#1d6bff] selection:text-white [&_*::selection]:bg-[#1d6bff] [&_*::selection]:text-white"
    >
      <TemperTopBar basePath={basePath} title="Risk Firewall Gate Demo" />
      <main className="mx-auto max-w-2xl px-5 sm:px-8 py-14 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-[-0.03em]">Pre-Trade Firewall Simulator</h1>
          <p className="text-xs text-[#475569] dark:text-[#9898a0]">
            Adjust proposed order size against the 15% max-position guardrail.
          </p>
        </div>

        <div className="rounded-xl border border-[#cbd5e1] dark:border-[#222227] bg-white dark:bg-[#121215] p-6 space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span>Proposed Position Size</span>
              <span className="tabular-nums">{sizePct}% of equity</span>
            </div>
            <input
              type="range"
              min={5}
              max={30}
              value={sizePct}
              onChange={(e) => setSizePct(Number(e.target.value))}
              className="w-full accent-[#1d6bff]"
            />
          </div>

          <div
            className={`rounded-lg p-4 flex items-center gap-3 text-xs font-semibold ${
              blocked
                ? "bg-[#dc2626]/12 dark:bg-[#f23645]/15 text-[#dc2626] dark:text-[#f23645]"
                : "bg-[#047857]/12 dark:bg-[#16c784]/15 text-[#047857] dark:text-[#16c784]"
            }`}
          >
            {blocked ? <ShieldAlert className="h-5 w-5 shrink-0" /> : <ShieldCheck className="h-5 w-5 shrink-0" />}
            <span>
              {blocked
                ? `BLOCKED: ${sizePct}% exceeds 15% Max Single Position guardrail.`
                : `APPROVED: ${sizePct}% clears all 4 pre-trade risk rules.`}
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
