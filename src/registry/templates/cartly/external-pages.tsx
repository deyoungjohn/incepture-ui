"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  KeyRound,
  Lock,
  QrCode,
  ShoppingBag,
  Unlock,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { CARTLY_PRODUCTS, CARTLY_STORE } from "./mock-data";

interface CartlyExternalProps {
  basePath: string;
}

function CartlyTopBar({ basePath, title }: { basePath: string; title: string }) {
  return (
    <header className="border-b border-[#e6e1da] dark:border-[#332f2b] bg-white/90 dark:bg-[#1c1917]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-2.5">
          <Link href={basePath} className="inline-flex items-center gap-2 font-bold">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#e47911] dark:bg-[#ff9900] text-white dark:text-[#121110]">
              <ShoppingBag className="h-3.5 w-3.5" />
            </span>
            <span className="text-sm">Cartly</span>
          </Link>
          <span className="text-xs text-[#57534e] dark:text-[#b8b0a6]">/ {title}</span>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle
            start="bottom-up"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e6e1da] dark:border-[#332f2b] bg-[#fcfbfa] dark:bg-[#121110] text-[#57534e] dark:text-[#b8b0a6] cursor-pointer"
          />
          <Link
            href={`${basePath}/app`}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#e6e1da] dark:border-[#332f2b] px-3 text-xs font-medium"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Dashboard</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export function CartlyPayPage({ basePath }: CartlyExternalProps) {
  const product = CARTLY_PRODUCTS[0];
  const [asset, setAsset] = useState<"CUSD" | "SUSD" | "CKB">("CUSD");
  const [paid, setPaid] = useState(false);

  return (
    <div
      style={{ ["--accent" as string]: "#e47911" }}
      className="min-h-screen bg-[#fcfbfa] dark:bg-[#121110] text-[#1c1917] dark:text-[#faf8f5] selection:bg-[#e47911] selection:text-white [&_*::selection]:bg-[#e47911] [&_*::selection]:text-white"
    >
      <CartlyTopBar basePath={basePath} title={`pay/${product.slug}`} />
      <main className="mx-auto max-w-4xl px-5 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-5 rounded-[20px] border border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917] p-6 space-y-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#fff7e6] dark:bg-[#2c200e] px-2.5 py-0.5 text-[11px] font-semibold text-[#b85d08] dark:text-[#ffb84d]">
            <Lock className="h-3 w-3" />
            Zero-Knowledge E2EE Download
          </span>
          <h1 className="text-xl font-bold">{product.title}</h1>
          <p className="text-xs text-[#57534e] dark:text-[#b8b0a6]">
            Sold by {CARTLY_STORE.merchantName}. Instant browser-side decryption unlocks right
            after payment settles.
          </p>
          <p className="pt-2 text-3xl font-bold font-mono tabular-nums">
            {product.price}.00 {asset}
          </p>
        </div>

        <div className="md:col-span-7 rounded-[20px] border border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917] p-6 space-y-5">
          {paid ? (
            <div className="py-8 text-center space-y-4">
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#ecfdf3] dark:bg-[#4ade80]/15 text-[#15803d] dark:text-[#4ade80]">
                <Unlock className="h-6 w-6" />
              </span>
              <h2 className="text-lg font-bold">Decrypted &amp; Ready</h2>
              <p className="text-xs text-[#57534e] dark:text-[#b8b0a6]">
                SHA-256 verified locally. Your file is ready to download.
              </p>
              <div className="flex justify-center gap-2.5">
                <Link
                  href={`${basePath}/receipt`}
                  className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#e47911] dark:bg-[#ff9900] px-4 py-2.5 text-xs font-semibold text-white dark:text-[#121110]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>View Receipt</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setPaid(false)}
                  className="rounded-[10px] border border-[#e6e1da] dark:border-[#332f2b] px-4 py-2.5 text-xs font-medium cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex gap-1.5">
                {(["CUSD", "SUSD", "CKB"] as const).map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAsset(a)}
                    className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold cursor-pointer ${
                      asset === a
                        ? "bg-[#e47911] dark:bg-[#ff9900] text-white dark:text-[#121110]"
                        : "bg-[#f5f2ee] dark:bg-[#262320] text-[#57534e] dark:text-[#b8b0a6]"
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>

              <div className="rounded-xl border border-[#e6e1da] dark:border-[#332f2b] bg-[#fcfbfa] dark:bg-[#121110] p-4 flex items-center gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917]">
                  <QrCode className="h-12 w-12" />
                </div>
                <div className="text-xs space-y-1">
                  <p className="font-semibold">Scan Fiber QR or Pay via Passkey</p>
                  <p className="font-mono text-[11px] text-[#57534e] dark:text-[#b8b0a6]">
                    lnbc7900u1p0cartlydemo...
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPaid(true)}
                className="w-full rounded-[10px] bg-[#e47911] dark:bg-[#ff9900] py-3 text-xs font-semibold text-white dark:text-[#121110] cursor-pointer"
              >
                Simulate Instant Checkout ({product.price}.00 {asset})
              </button>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export function CartlyDemoPage({ basePath }: CartlyExternalProps) {
  const [encrypted, setEncrypted] = useState(true);

  return (
    <div
      style={{ ["--accent" as string]: "#e47911" }}
      className="min-h-screen bg-[#fcfbfa] dark:bg-[#121110] text-[#1c1917] dark:text-[#faf8f5] selection:bg-[#e47911] selection:text-white [&_*::selection]:bg-[#e47911] [&_*::selection]:text-white"
    >
      <CartlyTopBar basePath={basePath} title="Zero-Knowledge E2EE Demo" />
      <main className="mx-auto max-w-3xl px-5 sm:px-8 py-14 space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-[-0.03em]">2-of-2 XOR Key Split Demo</h1>
          <p className="text-xs text-[#57534e] dark:text-[#b8b0a6]">
            Toggle local decryption to see how fragment + server half recombine in the browser.
          </p>
        </div>

        <div className="rounded-[20px] border border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917] p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
            <div className="rounded-xl bg-[#f5f2ee] dark:bg-[#262320] p-3.5">
              <p className="text-[10px] text-[#57534e] dark:text-[#b8b0a6]">URL #Fragment Half</p>
              <p className="mt-1 truncate">#Y2FydGx5LWRlbW8temswMQ</p>
            </div>
            <div className="rounded-xl bg-[#f5f2ee] dark:bg-[#262320] p-3.5">
              <p className="text-[10px] text-[#57534e] dark:text-[#b8b0a6]">Post-Pay Server Half</p>
              <p className="mt-1 truncate">{encrypted ? "Locked until settled" : "0x94c2...e81a (released)"}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setEncrypted((v) => !v)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#e47911] dark:bg-[#ff9900] py-3 text-xs font-semibold text-white dark:text-[#121110] cursor-pointer"
          >
            <KeyRound className="h-4 w-4" />
            <span>{encrypted ? "Simulate Settlement & Decrypt Locally" : "Re-Lock Ciphertext"}</span>
          </button>
        </div>
      </main>
    </div>
  );
}

export function CartlyReceiptPage({ basePath }: CartlyExternalProps) {
  return (
    <div
      style={{ ["--accent" as string]: "#e47911" }}
      className="min-h-screen bg-[#fcfbfa] dark:bg-[#121110] text-[#1c1917] dark:text-[#faf8f5] selection:bg-[#e47911] selection:text-white [&_*::selection]:bg-[#e47911] [&_*::selection]:text-white"
    >
      <CartlyTopBar basePath={basePath} title="Order Receipt" />
      <main className="mx-auto max-w-xl px-5 sm:px-8 py-12">
        <div className="rounded-[20px] border border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917] p-6 space-y-5">
          <div className="flex items-center gap-2 text-[#15803d] dark:text-[#4ade80] text-xs font-semibold">
            <CheckCircle2 className="h-4 w-4" />
            <span>Order ORD-7821 · Settled</span>
          </div>
          <h1 className="text-2xl font-bold">Fintech Design System Kit</h1>
          <dl className="space-y-2.5 text-xs border-t border-[#e6e1da] dark:border-[#332f2b] pt-4">
            {[
              ["Buyer", "Clara Vance"],
              ["Amount", "79.00 CUSD"],
              ["Rail", "Fiber Instant"],
              ["Delivery", "AES-256-GCM Decrypted"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <dt className="text-[#57534e] dark:text-[#b8b0a6]">{k}</dt>
                <dd className="font-mono font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </main>
    </div>
  );
}
