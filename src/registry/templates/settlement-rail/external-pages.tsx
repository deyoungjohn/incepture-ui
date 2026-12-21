"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Layers,
  Printer,
  QrCode,
  ShieldCheck,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { formatUsd, MOCK_ACCOUNT } from "./mock-data";

interface ExternalPageProps {
  basePath: string;
}

const CHAINS = ["Base", "Solana", "Arbitrum", "Ethereum", "Polygon"] as const;
const TOKENS = ["USDC", "USDT", "ETH"] as const;

function ExternalTopBar({ basePath, label }: { basePath: string; label: string }) {
  return (
    <header className="border-b border-[#e4e7ee] dark:border-[#2b2b33] bg-white/90 dark:bg-[#0d0d11]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-3">
          <Link
            href={basePath}
            className="inline-flex items-center gap-2 font-semibold tracking-[-0.025em] text-[#0f172a] dark:text-white"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#3f46fe] text-white">
              <Layers className="h-3.5 w-3.5" />
            </span>
            <span className="text-sm">Rail</span>
          </Link>
          <span className="text-xs text-[#5b6b82] dark:text-[#9aa3b2]">/ {label}</span>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle
            start="bottom-up"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] text-[#5b6b82] dark:text-[#9aa3b2] cursor-pointer"
          />
          <Link
            href={`${basePath}/app`}
            className="inline-flex h-8 items-center gap-1 rounded-[10px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] px-3 text-xs font-medium text-[#0f172a] dark:text-white hover:bg-[#f1f3f7] dark:hover:bg-[#1c1c22]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Dashboard</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

function HostedSettlementFlow({
  basePath,
  mode,
}: {
  basePath: string;
  mode: "invoice" | "checkout";
}) {
  const [chain, setChain] = useState<(typeof CHAINS)[number]>("Base");
  const [token, setToken] = useState<(typeof TOKENS)[number]>("USDC");
  const [copied, setCopied] = useState(false);
  const [settled, setSettled] = useState(false);

  const depositAddress = "0x71C9a4E8B2f03d149A6cF8b2D4E19A7c82F4a10E";
  const isCheckout = mode === "checkout";

  const items = isCheckout
    ? [
        { desc: "Pro Workspace Annual Seat (x2)", amount: 640 },
        { desc: "Dedicated Settlement Rail Add-on", amount: 360 },
      ]
    : [
        { desc: "Q4 Design System Retainer", amount: 650 },
        { desc: "Accessibility & Contrast Audit", amount: 350 },
      ];

  const total = items.reduce((sum, i) => sum + i.amount, 0);

  async function copyAddr() {
    try {
      await navigator.clipboard.writeText(depositAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div
      style={{ ["--accent" as string]: "#3f46fe" }}
      className="min-h-screen bg-[#f7f8fa] dark:bg-black text-[#0f172a] dark:text-[#f2f3f7] selection:bg-[#3f46fe] selection:text-white [&_*::selection]:bg-[#3f46fe] [&_*::selection]:text-white"
    >
      <ExternalTopBar
        basePath={basePath}
        label={isCheckout ? "Hosted Checkout" : "Hosted Invoice Pay"}
      />

      <main className="mx-auto max-w-5xl px-5 sm:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Summary Card */}
          <section className="lg:col-span-5 rounded-2xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] p-6 space-y-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#3f46fe] dark:text-[#8b90ff]">
                  {isCheckout ? "ORDER #CHK-88412" : "INVOICE #INV-2026-1042"}
                </p>
                <h1 className="mt-1 text-xl font-bold tracking-[-0.02em]">
                  {MOCK_ACCOUNT.businessName}
                </h1>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  settled
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                    : "bg-[#ecedff] dark:bg-[#14163f] text-[#3f46fe] dark:text-[#8b90ff]"
                }`}
              >
                {settled ? "Paid" : "Open"}
              </span>
            </div>

            <div className="border-y border-[#e4e7ee] dark:border-[#2b2b33] py-4 space-y-3 text-xs">
              {items.map((item) => (
                <div key={item.desc} className="flex items-center justify-between gap-3">
                  <span className="text-[#5b6b82] dark:text-[#9aa3b2]">{item.desc}</span>
                  <span className="font-mono font-medium tabular-nums">
                    {formatUsd(item.amount)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-[#5b6b82] dark:text-[#9aa3b2]">
                Amount due
              </span>
              <span className="text-3xl font-bold tracking-tight tabular-nums">
                {formatUsd(total)}
              </span>
            </div>

            <div className="rounded-xl bg-[#f1f3f7] dark:bg-[#1c1c22] p-3.5 text-[11px] text-[#5b6b82] dark:text-[#9aa3b2] flex items-start gap-2.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#3f46fe] dark:text-[#8b90ff] mt-0.5" />
              <span>
                Zero rail fee. Funds settle directly into the merchant treasury on confirmation.
              </span>
            </div>
          </section>

          {/* Right Payment Rail Card */}
          <section className="lg:col-span-7 rounded-2xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] p-6 space-y-6">
            {settled ? (
              <div className="py-10 text-center space-y-4">
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                </span>
                <h2 className="text-xl font-bold">Payment Settled</h2>
                <p className="text-xs text-[#5b6b82] dark:text-[#9aa3b2] max-w-sm mx-auto">
                  {formatUsd(total)} {token} received on {chain}. Your verifiable receipt is ready.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-2.5">
                  <Link
                    href={`${basePath}/receipt`}
                    className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#3f46fe] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#2e35e0]"
                  >
                    <span>View Receipt</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSettled(false)}
                    className="rounded-[10px] border border-[#e4e7ee] dark:border-[#2b2b33] px-4 py-2.5 text-xs font-medium cursor-pointer"
                  >
                    Reset Demo
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="space-y-3">
                  <label className="block text-xs font-semibold">1. Select network</label>
                  <div className="flex flex-wrap gap-1.5">
                    {CHAINS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setChain(c)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                          chain === c
                            ? "bg-[#3f46fe] text-white"
                            : "bg-[#f1f3f7] dark:bg-[#1c1c22] text-[#5b6b82] dark:text-[#9aa3b2] hover:text-[#0f172a] dark:hover:text-white"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-xs font-semibold">2. Select asset</label>
                  <div className="flex flex-wrap gap-1.5">
                    {TOKENS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setToken(t)}
                        className={`rounded-[10px] border px-4 py-2 font-mono text-xs font-medium transition cursor-pointer ${
                          token === t
                            ? "border-[#3f46fe] bg-[#ecedff] dark:bg-[#14163f] text-[#3f46fe] dark:text-[#8b90ff]"
                            : "border-[#e4e7ee] dark:border-[#2b2b33] text-[#5b6b82] dark:text-[#9aa3b2]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Deposit Address + QR */}
                <div className="rounded-xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-[#f7f8fa] dark:bg-[#0d0d11] p-4 flex flex-col sm:flex-row items-center gap-4">
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216]">
                    <QrCode className="h-14 w-14 text-[#0f172a] dark:text-white" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-2 w-full">
                    <p className="text-[11px] font-medium text-[#5b6b82] dark:text-[#9aa3b2]">
                      Send exactly <strong className="text-[#0f172a] dark:text-white">{formatUsd(total)} {token}</strong> on{" "}
                      <strong className="text-[#0f172a] dark:text-white">{chain}</strong>
                    </p>
                    <div className="flex items-center gap-2 rounded-lg border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] px-3 py-2">
                      <code className="truncate font-mono text-[11px] flex-1">
                        {depositAddress}
                      </code>
                      <button
                        type="button"
                        onClick={copyAddr}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#3f46fe] dark:text-[#8b90ff] cursor-pointer"
                      >
                        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copied ? "Copied" : "Copy"}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSettled(true)}
                  className="w-full rounded-[10px] bg-[#3f46fe] py-3 text-xs font-semibold text-white transition hover:bg-[#2e35e0] cursor-pointer"
                >
                  Simulate Instant Settlement ({formatUsd(total)} {token})
                </button>
              </>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export function SettlementPayPage({ basePath }: ExternalPageProps) {
  return <HostedSettlementFlow basePath={basePath} mode="invoice" />;
}

export function SettlementCheckoutPage({ basePath }: ExternalPageProps) {
  return <HostedSettlementFlow basePath={basePath} mode="checkout" />;
}

export function SettlementReceiptPage({ basePath }: ExternalPageProps) {
  return (
    <div
      style={{ ["--accent" as string]: "#3f46fe" }}
      className="min-h-screen bg-[#f7f8fa] dark:bg-black text-[#0f172a] dark:text-[#f2f3f7] selection:bg-[#3f46fe] selection:text-white [&_*::selection]:bg-[#3f46fe] [&_*::selection]:text-white"
    >
      <ExternalTopBar basePath={basePath} label="Verified Receipt" />

      <main className="mx-auto max-w-2xl px-5 sm:px-8 py-12">
        <article className="rounded-2xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] p-6 sm:p-8 space-y-6">
          <div className="flex items-start justify-between gap-4 border-b border-[#e4e7ee] dark:border-[#2b2b33] pb-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Verified On-Chain
              </span>
              <h1 className="mt-2.5 text-2xl font-bold tracking-[-0.02em]">
                Payment Receipt
              </h1>
              <p className="text-xs text-[#5b6b82] dark:text-[#9aa3b2]">
                {MOCK_ACCOUNT.businessName} · Dec 19, 2026, 14:22 UTC
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#e4e7ee] dark:border-[#2b2b33] px-3 py-2 text-xs font-medium hover:bg-[#f1f3f7] dark:hover:bg-[#1c1c22] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {[
              { dt: "Reference", dd: "INV-2026-1042" },
              { dt: "Customer", dd: "Elena Rostova" },
              { dt: "Amount Paid", dd: "$1,000.00 USDC" },
              { dt: "Network", dd: "Base" },
              { dt: "Rail Fee", dd: "$0.00" },
              { dt: "Transaction Hash", dd: "0x8a3f...4f12" },
            ].map((row) => (
              <div
                key={row.dt}
                className="rounded-xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-[#f7f8fa] dark:bg-[#0d0d11] p-3.5"
              >
                <dt className="text-[11px] text-[#5b6b82] dark:text-[#9aa3b2]">{row.dt}</dt>
                <dd className="mt-1 font-mono font-semibold">{row.dd}</dd>
              </div>
            ))}
          </dl>
        </article>
      </main>
    </div>
  );
}
