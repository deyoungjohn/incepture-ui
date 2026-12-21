"use client";

import "./tokens.css";
import Link from "next/link";
import { useState } from "react";
import {
  Bell,
  Check,
  Copy,
  ExternalLink,
  LayoutDashboard,
  Link2,
  Lock,
  PanelLeft,
  Plus,
  Receipt,
  Search,
  Send,
  Settings,
  ShoppingBag,
  Wallet,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { CARTLY_ORDERS, CARTLY_PAYOUTS, CARTLY_PRODUCTS } from "./mock-data";

const MAIN_NAV = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, path: "/app" },
  { id: "products", label: "Products", icon: Link2, path: "/app/products" },
  { id: "sales", label: "Sales", icon: Receipt, path: "/app/sales" },
  { id: "payouts", label: "Payouts", icon: Send, path: "/app/payouts" },
] as const;

const HEATMAP_CELLS = [
  0, 1, 2, 0, 1, 3, 2, 0, 2, 4, 1, 0, 1, 2, 3, 1, 0, 2, 4, 3, 1, 2, 0, 1, 3, 2,
  1, 0, 2, 3, 4, 2, 1, 0, 2, 1, 3, 4, 2, 1, 0, 3, 2, 4, 3, 2, 1, 4, 3, 5, 4, 3,
];

const REV_BARS = [
  { label: "Nov 26", cusd: 32, ckb: 20 },
  { label: "Dec 01", cusd: 54, ckb: 36 },
  { label: "Dec 06", cusd: 40, ckb: 52 },
  { label: "Dec 11", cusd: 78, ckb: 44 },
  { label: "Dec 16", cusd: 64, ckb: 70 },
  { label: "Dec 21", cusd: 92, ckb: 86 },
];

export function CartlyAppShell({
  basePath = "/templates/cartly/preview",
  subpath = ["app"],
}: {
  basePath?: string;
  subpath?: string[];
}) {
  const section = subpath[1] ?? "overview";
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");
  const [range, setRange] = useState<"7d" | "30d" | "12m">("7d");
  const [assetTab, setAssetTab] = useState<"CUSD" | "CKB">("CUSD");
  const [products, setProducts] = useState(CARTLY_PRODUCTS);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleProduct = (id: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, status: p.status === "Active" ? "Paused" : "Active" } : p
      )
    );
  };

  return (
    <div className="ct-root flex min-h-screen bg-[var(--ct-bg)] text-[var(--ct-text)] antialiased">
      {/* Left Sidebar — 1:1 match to cartly.incepture.dev/app/overview */}
      <aside
        className={`hidden shrink-0 flex-col justify-between border-r border-[var(--ct-border)] bg-[var(--ct-surface)] p-3 transition-[width] duration-200 md:flex ${
          collapsed ? "w-[72px]" : "w-[252px]"
        }`}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2 px-1.5 pt-1">
            <Link href={`${basePath}/app`} className="flex min-w-0 items-center gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-[var(--ct-accent)] text-[var(--ct-accent-ink)]">
                <ShoppingBag className="size-4" />
              </span>
              {!collapsed && (
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-sm font-semibold">Cartly</p>
                  <p className="truncate text-[11px] text-[var(--ct-muted)]">Nusantara Studio</p>
                </div>
              )}
            </Link>
            <button
              type="button"
              aria-label="Collapse sidebar"
              onClick={() => setCollapsed((v) => !v)}
              className="grid size-7 shrink-0 place-items-center rounded-lg text-[var(--ct-muted)] hover:bg-[var(--ct-surface-2)] cursor-pointer"
            >
              <PanelLeft className="size-4" />
            </button>
          </div>

          {!collapsed && (
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 size-3.5 text-[var(--ct-muted)]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search pages, settings, products..."
                className="h-9 w-full rounded-xl border border-[var(--ct-border)] bg-[var(--ct-bg)] pl-8 pr-3 text-xs placeholder:text-[var(--ct-muted)]"
              />
            </div>
          )}

          {/* Primary Nav — EXACTLY 4 items: Overview, Products, Sales, Payouts */}
          <nav aria-label="Merchant navigation" className="space-y-1">
            {MAIN_NAV.map((item) => {
              const Icon = item.icon;
              const active =
                section === item.id ||
                (item.id === "overview" && (section === "" || section === "overview"));
              return (
                <Link
                  key={item.id}
                  href={`${basePath}${item.path}`}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-[var(--ct-accent-container)] font-semibold text-[var(--ct-accent-text)]"
                      : "text-[var(--ct-muted)] hover:bg-[var(--ct-surface-2)] hover:text-[var(--ct-text)]"
                  } ${collapsed ? "justify-center px-0" : ""}`}
                >
                  <Icon className="size-4 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom: ThemeToggle, Settings, Wallet Card */}
        <div className="space-y-2 border-t border-[var(--ct-border)] pt-3">
          <div className={`flex items-center ${collapsed ? "justify-center" : "justify-between px-2"}`}>
            {!collapsed && <span className="text-xs font-medium text-[var(--ct-muted)]">Theme</span>}
            <ThemeToggle />
          </div>

          <Link
            href={`${basePath}/app/settings`}
            className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors ${
              section === "settings"
                ? "bg-[var(--ct-accent-container)] font-semibold text-[var(--ct-accent-text)]"
                : "text-[var(--ct-muted)] hover:bg-[var(--ct-surface-2)] hover:text-[var(--ct-text)]"
            } ${collapsed ? "justify-center px-0" : ""}`}
          >
            <Settings className="size-4 shrink-0" />
            {!collapsed && <span>Settings</span>}
          </Link>

          <button
            type="button"
            className={`flex w-full items-center gap-2.5 rounded-xl border border-[var(--ct-border)] bg-[var(--ct-bg)] p-2 text-left transition-colors hover:bg-[var(--ct-surface-2)] cursor-pointer ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--ct-accent)] text-xs font-bold text-[var(--ct-accent-ink)]">
              NS
            </span>
            {!collapsed && (
              <span className="min-w-0 leading-tight">
                <span className="block truncate text-xs font-semibold">Connect Wallet</span>
                <span className="block truncate text-[10.5px] text-[var(--ct-muted)]">
                  No payout wallet yet
                </span>
              </span>
            )}
          </button>
        </div>
      </aside>

      {/* Right Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Demo Workspace Notice Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ct-border)] bg-[var(--ct-accent-container)] px-5 py-2 text-xs text-[var(--ct-accent-text)]">
          <span>
            Viewing <strong>Nusantara Studio</strong> mock merchant workspace — swap{" "}
            <code className="font-mono">mock-data.ts</code> with your API when connecting a backend.
          </span>
          <Link
            href={`${basePath}/app/settings`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--ct-accent)] px-3 py-1 text-[11px] font-semibold text-[var(--ct-accent-ink)]"
          >
            <Wallet className="size-3" /> Sign In / Connect Wallet
          </Link>
        </div>

        {/* Page Banner Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--ct-border)] bg-[var(--ct-surface)] px-6 py-4">
          <div>
            <h1 className="text-xl font-semibold tracking-tight capitalize">
              {section === "" ? "Overview" : section}
            </h1>
            <p className="text-xs text-[var(--ct-muted)]">
              Asset-native Nervos Fiber accounting, zero-knowledge digital links, and live settlements.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              href={`${basePath}/app/notifications`}
              className="relative inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--ct-border)] bg-[var(--ct-bg)] px-3 text-xs font-medium hover:bg-[var(--ct-surface-2)]"
            >
              <Bell className="size-3.5" />
              <span>Notifications</span>
              <span className="rounded-full bg-[var(--ct-accent)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--ct-accent-ink)]">
                2
              </span>
            </Link>
            <Link
              href={`${basePath}/app/products`}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[var(--ct-accent)] px-3.5 text-xs font-semibold text-[var(--ct-accent-ink)] hover:bg-[var(--ct-accent-hover)]"
            >
              <Plus className="size-3.5" /> New product
            </Link>
          </div>
        </header>

        {/* Workspace Content */}
        <div className="flex-1 space-y-6 p-6">
          {(section === "overview" || section === "") && (
            <>
              {/* 4 Compact KPI Tiles */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Revenue | 7 days", value: "$1,000.00", sub: "640 CUSD · 360 SUSD" },
                  { label: "Sales", value: "18", sub: "100% settled on Fiber" },
                  { label: "Digital unlocks | 7 days", value: "14", sub: "AES-256-GCM verified" },
                  { label: "Active products", value: String(products.filter((p) => p.status === "Active").length), sub: "Hosted /pay/[slug] links" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border border-[var(--ct-border)] bg-[var(--ct-surface)] p-4"
                  >
                    <p className="text-[11px] font-medium text-[var(--ct-muted)]">{kpi.label}</p>
                    <p className="mt-1.5 text-2xl font-semibold tabular-nums">{kpi.value}</p>
                    <p className="mt-1 text-[11px] text-[var(--ct-muted)]">{kpi.sub}</p>
                  </div>
                ))}
              </div>

              {/* Sales Health + Revenue Live 2-Column Row */}
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Sales Health + 52-Week Daily Rhythm Heatmap */}
                <div className="rounded-[20px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold">Sales health</p>
                      <p className="text-xs text-[var(--ct-muted)]">100% healthy · 18 finished checkouts</p>
                    </div>
                    <div className="flex rounded-lg border border-[var(--ct-border)] bg-[var(--ct-bg)] p-0.5 text-[11px]">
                      {(["7d", "30d", "12m"] as const).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRange(r)}
                          className={`rounded-md px-2 py-1 font-medium cursor-pointer ${
                            range === r ? "bg-[var(--ct-accent)] text-[var(--ct-accent-ink)]" : "text-[var(--ct-muted)]"
                          }`}
                        >
                          {r === "7d" ? "7 days" : r === "30d" ? "30 days" : "12 months"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--ct-muted)]">Paid on the first try</span>
                      <span className="font-semibold text-[var(--ct-success)]">100%</span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[var(--ct-surface-2)]">
                      <div className="h-full w-full rounded-full bg-[var(--ct-success)]" />
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                    {[
                      ["Created", "18"],
                      ["Paid", "18"],
                      ["Returned", "0"],
                      ["Expired", "0"],
                    ].map(([k, v]) => (
                      <div key={k} className="rounded-xl border border-[var(--ct-border)] bg-[var(--ct-bg)] p-2.5">
                        <p className="text-[10.5px] text-[var(--ct-muted)]">{k}</p>
                        <p className="mt-0.5 text-sm font-semibold tabular-nums">{v}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5">
                    <p className="text-[11px] font-medium text-[var(--ct-muted)]">
                      Daily rhythm (52-week Fiber settlement heatmap)
                    </p>
                    <div className="mt-2 grid grid-cols-13 gap-1.5">
                      {HEATMAP_CELLS.map((lvl, idx) => (
                        <span
                          key={idx}
                          className="aspect-square rounded-[4px]"
                          style={{
                            backgroundColor:
                              lvl === 0
                                ? "var(--ct-surface-2)"
                                : lvl <= 2
                                ? "rgba(228,121,17,0.35)"
                                : lvl <= 4
                                ? "var(--ct-accent)"
                                : "var(--ct-crypto)",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Revenue Live + Asset Bar Chart */}
                <div className="rounded-[20px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold">
                        Revenue{" "}
                        <span className="ml-1 rounded-full bg-[var(--ct-success-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--ct-success)]">
                          live
                        </span>
                      </p>
                      <p className="text-xs text-[var(--ct-muted)]">640.00 CUSD · 360.00 SUSD · 14,200 CKB</p>
                    </div>
                    <div className="flex rounded-lg border border-[var(--ct-border)] bg-[var(--ct-bg)] p-0.5 text-[11px]">
                      {(["CUSD", "CKB"] as const).map((a) => (
                        <button
                          key={a}
                          type="button"
                          onClick={() => setAssetTab(a)}
                          className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
                            assetTab === a ? "bg-[var(--ct-accent)] text-[var(--ct-accent-ink)]" : "text-[var(--ct-muted)]"
                          }`}
                        >
                          {a}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 grid h-40 grid-cols-6 items-end gap-3 px-2">
                    {REV_BARS.map((b) => (
                      <div key={b.label} className="flex h-full flex-col items-center justify-end gap-2">
                        <div className="flex h-28 w-full items-end">
                          <div
                            className="w-full rounded-t-lg bg-[var(--ct-accent)] transition-all"
                            style={{ height: `${assetTab === "CUSD" ? b.cusd : b.ckb}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-[var(--ct-muted)]">{b.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--ct-border)] pt-3 text-xs">
                    <span className="text-[var(--ct-muted)]">Revenue by Fiber asset</span>
                    <span className="font-mono font-semibold">CUSD 64% · SUSD 36%</span>
                  </div>
                </div>
              </div>

              {/* Latest Sales Table (7 Columns) */}
              <div className="overflow-hidden rounded-[20px] border border-[var(--ct-border)] bg-[var(--ct-surface)]">
                <div className="flex items-center justify-between border-b border-[var(--ct-border)] px-5 py-3.5">
                  <p className="text-sm font-semibold">
                    Latest sales <span className="ml-1 text-xs font-normal text-[var(--ct-muted)]">{CARTLY_ORDERS.length} payments</span>
                  </p>
                  <Link href={`${basePath}/app/sales`} className="text-xs font-semibold text-[var(--ct-accent-text)] hover:underline">
                    View all
                  </Link>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[var(--ct-border)] bg-[var(--ct-surface-2)] text-[var(--ct-muted)]">
                      <tr>
                        <th className="px-4 py-2.5 font-medium">Product</th>
                        <th className="px-4 py-2.5 font-medium">Date (UTC)</th>
                        <th className="px-4 py-2.5 font-medium">Buyer</th>
                        <th className="px-4 py-2.5 font-medium">Amount</th>
                        <th className="px-4 py-2.5 font-medium">Status</th>
                        <th className="px-4 py-2.5 font-medium">Explorer</th>
                        <th className="px-4 py-2.5 text-right font-medium">Receipt</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--ct-border)]">
                      {CARTLY_ORDERS.map((o) => (
                        <tr key={o.id} className="hover:bg-[var(--ct-surface-2)]/50">
                          <td className="px-4 py-3 font-medium">{o.product}</td>
                          <td className="px-4 py-3 text-[var(--ct-muted)]">{o.date}</td>
                          <td className="px-4 py-3 text-[var(--ct-muted)]">{o.buyer}</td>
                          <td className="px-4 py-3 font-semibold tabular-nums">{o.amount}</td>
                          <td className="px-4 py-3">
                            <span className="rounded-full bg-[var(--ct-success-bg)] px-2 py-0.5 text-[10.5px] font-semibold text-[var(--ct-success)]">
                              {o.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-mono text-[var(--ct-crypto)]">
                            Pudge <ExternalLink className="inline size-3" />
                          </td>
                          <td className="px-4 py-3 text-right">
                            <Link
                              href={`${basePath}/receipt`}
                              className="font-semibold text-[var(--ct-accent-text)] hover:underline"
                            >
                              Open
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {section === "products" && (
            <div className="grid gap-4 md:grid-cols-2">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="rounded-[20px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-base font-semibold">{p.title}</p>
                      <p className="mt-0.5 font-mono text-xs text-[var(--ct-muted)]">/pay/{p.slug}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleProduct(p.id)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                        p.status === "Active"
                          ? "bg-[var(--ct-success-bg)] text-[var(--ct-success)]"
                          : "bg-[var(--ct-surface-2)] text-[var(--ct-muted)]"
                      }`}
                    >
                      {p.status}
                    </button>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[var(--ct-border)] pt-3 text-xs">
                    <span className="font-semibold tabular-nums">
                      {p.price} {p.asset} · {p.sales} sales
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setCopiedId(p.id);
                          setTimeout(() => setCopiedId(null), 1500);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--ct-border)] px-2.5 py-1 hover:bg-[var(--ct-surface-2)] cursor-pointer"
                      >
                        {copiedId === p.id ? <Check className="size-3 text-[var(--ct-success)]" /> : <Copy className="size-3" />}
                        Copy link
                      </button>
                      <Link
                        href={`${basePath}/pay`}
                        className="inline-flex items-center gap-1 rounded-lg bg-[var(--ct-accent)] px-2.5 py-1 font-semibold text-[var(--ct-accent-ink)]"
                      >
                        Preview
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {section === "sales" && (
            <div className="overflow-hidden rounded-[20px] border border-[var(--ct-border)] bg-[var(--ct-surface)]">
              <div className="border-b border-[var(--ct-border)] px-5 py-3.5 text-sm font-semibold">
                All Settled Sales ({CARTLY_ORDERS.length})
              </div>
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[var(--ct-border)] bg-[var(--ct-surface-2)] text-[var(--ct-muted)]">
                  <tr>
                    <th className="px-4 py-2.5 font-medium">Order ID</th>
                    <th className="px-4 py-2.5 font-medium">Product</th>
                    <th className="px-4 py-2.5 font-medium">Buyer</th>
                    <th className="px-4 py-2.5 font-medium">Rail</th>
                    <th className="px-4 py-2.5 text-right font-medium">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--ct-border)]">
                  {CARTLY_ORDERS.map((o) => (
                    <tr key={o.id}>
                      <td className="px-4 py-3 font-mono">{o.id}</td>
                      <td className="px-4 py-3 font-medium">{o.product}</td>
                      <td className="px-4 py-3 text-[var(--ct-muted)]">{o.buyer}</td>
                      <td className="px-4 py-3 text-[var(--ct-muted)]">{o.rail}</td>
                      <td className="px-4 py-3 text-right font-semibold tabular-nums">{o.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {section === "payouts" && (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  ["Available CUSD", "640.00 CUSD"],
                  ["Available SUSD", "360.00 SUSD"],
                  ["Fiber Node", "Hosted Pudge Relay"],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-2xl border border-[var(--ct-border)] bg-[var(--ct-surface)] p-4">
                    <p className="text-xs text-[var(--ct-muted)]">{k}</p>
                    <p className="mt-1 text-xl font-semibold tabular-nums">{v}</p>
                  </div>
                ))}
              </div>
              <div className="overflow-hidden rounded-[20px] border border-[var(--ct-border)] bg-[var(--ct-surface)]">
                <div className="border-b border-[var(--ct-border)] px-5 py-3.5 text-sm font-semibold">
                  Fiber Payout Ledger
                </div>
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[var(--ct-border)] bg-[var(--ct-surface-2)] text-[var(--ct-muted)]">
                    <tr>
                      <th className="px-4 py-2.5 font-medium">ID</th>
                      <th className="px-4 py-2.5 font-medium">Destination</th>
                      <th className="px-4 py-2.5 font-medium">Date</th>
                      <th className="px-4 py-2.5 font-medium">Status</th>
                      <th className="px-4 py-2.5 text-right font-medium">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--ct-border)]">
                    {CARTLY_PAYOUTS.map((po) => (
                      <tr key={po.id}>
                        <td className="px-4 py-3 font-mono">{po.id}</td>
                        <td className="px-4 py-3 font-mono text-[var(--ct-muted)]">{po.destination}</td>
                        <td className="px-4 py-3 text-[var(--ct-muted)]">{po.date}</td>
                        <td className="px-4 py-3 text-[var(--ct-success)] font-semibold">{po.status}</td>
                        <td className="px-4 py-3 text-right font-semibold tabular-nums">{po.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {(section === "settings" || section === "notifications") && (
            <div className="max-w-2xl space-y-4">
              <div className="rounded-[20px] border border-[var(--ct-border)] bg-[var(--ct-surface)] p-6">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Lock className="size-4 text-[var(--ct-accent)]" />
                  <span>Zero-Knowledge E2EE Key Vault &amp; BYO-FNN RPC</span>
                </div>
                <p className="mt-2 text-xs text-[var(--ct-muted)]">
                  Export your product #fragment keys offline (.json / .txt) or configure your own
                  HTTPS Fiber Node RPC endpoint for non-custodial settlements.
                </p>
                <div className="mt-4 space-y-3">
                  <input
                    type="text"
                    readOnly
                    value="https://fnn.nusantara-studio.example/rpc"
                    className="h-10 w-full rounded-xl border border-[var(--ct-border)] bg-[var(--ct-bg)] px-3 font-mono text-xs"
                  />
                  <button
                    type="button"
                    className="inline-flex h-9 items-center rounded-xl bg-[var(--ct-accent)] px-4 text-xs font-semibold text-[var(--ct-accent-ink)] cursor-pointer"
                  >
                    Export E2EE Vault Backup (.json)
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
