"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Banknote,
  Bell,
  CreditCard,
  LayoutDashboard,
  Package,
  Plus,
  Receipt,
  Settings,
  ShoppingBag,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  CARTLY_NOTIFICATIONS,
  CARTLY_ORDERS,
  CARTLY_PAYOUTS,
  CARTLY_PRODUCTS,
  CARTLY_STORE,
} from "./mock-data";

export function CartlyAppShell({
  basePath,
  subpath,
}: {
  basePath: string;
  subpath: string[];
}) {
  const section = subpath[1] || "overview";
  const [products, setProducts] = useState(CARTLY_PRODUCTS);

  const nav = [
    { id: "overview", label: "Overview", href: `${basePath}/app`, icon: LayoutDashboard },
    { id: "products", label: "Products", href: `${basePath}/app/products`, icon: Package },
    { id: "sales", label: "Sales", href: `${basePath}/app/sales`, icon: Receipt },
    { id: "payments", label: "Payments", href: `${basePath}/app/payments`, icon: CreditCard },
    { id: "payouts", label: "Payouts", href: `${basePath}/app/payouts`, icon: Banknote },
    { id: "notifications", label: "Notifications", href: `${basePath}/app/notifications`, icon: Bell },
    { id: "settings", label: "Settings", href: `${basePath}/app/settings`, icon: Settings },
  ];

  const toggleProductStatus = (id: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, status: p.status === "Active" ? "Paused" : "Active" } : p
      )
    );
  };

  return (
    <div
      style={{ ["--accent" as string]: "#e47911" }}
      className="min-h-screen bg-[#fcfbfa] dark:bg-[#121110] text-[#1c1917] dark:text-[#faf8f5] selection:bg-[#e47911] selection:text-white [&_*::selection]:bg-[#e47911] [&_*::selection]:text-white flex flex-col lg:flex-row"
    >
      {/* Sidebar */}
      <aside className="w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917] p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#e6e1da] dark:border-[#332f2b]">
            <Link href={basePath} className="inline-flex items-center gap-2 font-bold">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#e47911] dark:bg-[#ff9900] text-white dark:text-[#121110]">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <span className="text-[15px]">Cartly</span>
            </Link>
            <ThemeToggle
              start="bottom-up"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e6e1da] dark:border-[#332f2b] text-[#57534e] dark:text-[#b8b0a6] cursor-pointer"
            />
          </div>

          <nav className="mt-4 space-y-1">
            {nav.map(({ id, label, href, icon: Icon }) => {
              const active = section === id || (id === "overview" && section === "");
              return (
                <Link
                  key={id}
                  href={href}
                  className={`flex h-10 items-center gap-3 rounded-[10px] px-3 text-xs font-semibold transition ${
                    active
                      ? "bg-[#fff7e6] dark:bg-[#2c200e] text-[#b85d08] dark:text-[#ffb84d]"
                      : "text-[#57534e] dark:text-[#b8b0a6] hover:bg-[#f5f2ee] dark:hover:bg-[#262320] hover:text-[#1c1917] dark:hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 border-t border-[#e6e1da] dark:border-[#332f2b] pt-3.5 text-xs">
          <p className="font-semibold">{CARTLY_STORE.merchantName}</p>
          <p className="font-mono text-[10px] text-[#57534e] dark:text-[#b8b0a6]">
            {CARTLY_STORE.handle}
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 max-w-6xl w-full mx-auto space-y-6">
        {(section === "overview" || section === "") && (
          <>
            <header className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold tracking-[-0.025em]">Overview</h1>
                <p className="text-xs text-[#57534e] dark:text-[#b8b0a6]">
                  Mock merchant telemetry · Ready to connect to your backend
                </p>
              </div>
              <Link
                href={`${basePath}/pay`}
                className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#e47911] dark:bg-[#ff9900] px-4 py-2 text-xs font-semibold text-white dark:text-[#121110]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Preview Hosted Link</span>
              </Link>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Total Revenue", val: "$1,000.00" },
                { label: "CUSD Balance", val: CARTLY_STORE.revenueCusd },
                { label: "SUSD Balance", val: CARTLY_STORE.revenueSusd },
                { label: "Conversion", val: CARTLY_STORE.conversionRate },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-2xl border border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917] p-5"
                >
                  <p className="text-xs text-[#57534e] dark:text-[#b8b0a6]">{kpi.label}</p>
                  <p className="mt-2 font-mono text-2xl font-bold tabular-nums">{kpi.val}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917] overflow-hidden">
              <div className="border-b border-[#e6e1da] dark:border-[#332f2b] px-5 py-4 flex items-center justify-between">
                <h2 className="text-sm font-bold">Recent Sales</h2>
                <Link
                  href={`${basePath}/app/sales`}
                  className="text-xs font-semibold text-[#e47911] dark:text-[#ff9900]"
                >
                  View all →
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#f5f2ee] dark:bg-[#262320] text-[#57534e] dark:text-[#b8b0a6]">
                    <tr>
                      <th className="px-5 py-3 font-medium">Order</th>
                      <th className="px-5 py-3 font-medium">Buyer</th>
                      <th className="px-5 py-3 font-medium">Product</th>
                      <th className="px-5 py-3 font-medium text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e6e1da] dark:divide-[#332f2b]">
                    {CARTLY_ORDERS.map((o) => (
                      <tr key={o.id}>
                        <td className="px-5 py-3.5 font-mono font-semibold">{o.id}</td>
                        <td className="px-5 py-3.5">{o.buyer}</td>
                        <td className="px-5 py-3.5 text-[#57534e] dark:text-[#b8b0a6]">{o.product}</td>
                        <td className="px-5 py-3.5 text-right font-mono font-semibold">{o.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {section === "products" && (
          <div className="space-y-5">
            <h1 className="text-2xl font-bold tracking-[-0.025em]">Products &amp; Payment Links</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl border border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917] p-5 space-y-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-sm">{p.title}</p>
                      <p className="font-mono text-[11px] text-[#57534e] dark:text-[#b8b0a6]">
                        /pay/{p.slug}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleProductStatus(p.id)}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold cursor-pointer ${
                        p.status === "Active"
                          ? "bg-[#ecfdf3] dark:bg-[#4ade80]/15 text-[#15803d] dark:text-[#4ade80]"
                          : "bg-[#f5f2ee] dark:bg-[#262320] text-[#57534e] dark:text-[#b8b0a6]"
                      }`}
                    >
                      {p.status}
                    </button>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-[#e6e1da] dark:border-[#332f2b] pt-3">
                    <span className="font-mono text-lg font-bold">
                      {p.price} {p.asset}
                    </span>
                    <span className="text-xs text-[#57534e] dark:text-[#b8b0a6]">{p.sales} sales</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(section === "sales" || section === "payments") && (
          <div className="space-y-5">
            <h1 className="text-2xl font-bold tracking-[-0.025em] capitalize">{section}</h1>
            <div className="rounded-2xl border border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917] divide-y divide-[#e6e1da] dark:divide-[#332f2b]">
              {CARTLY_ORDERS.map((o) => (
                <div key={o.id} className="flex flex-wrap items-center justify-between gap-4 p-5 text-xs">
                  <div>
                    <p className="font-semibold">{o.buyer} · <span className="font-mono">{o.id}</span></p>
                    <p className="text-[#57534e] dark:text-[#b8b0a6]">{o.product} · {o.rail}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-bold">{o.amount}</p>
                    <p className="text-[11px] text-[#15803d] dark:text-[#4ade80]">{o.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === "payouts" && (
          <div className="space-y-5">
            <h1 className="text-2xl font-bold tracking-[-0.025em]">Payouts</h1>
            <div className="rounded-2xl border border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917] divide-y divide-[#e6e1da] dark:divide-[#332f2b]">
              {CARTLY_PAYOUTS.map((p) => (
                <div key={p.id} className="flex items-center justify-between p-5 text-xs">
                  <div>
                    <p className="font-mono font-semibold">{p.id} · {p.destination}</p>
                    <p className="text-[#57534e] dark:text-[#b8b0a6]">{p.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-bold">{p.amount}</p>
                    <p className="text-[11px] text-[#15803d] dark:text-[#4ade80]">{p.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === "notifications" && (
          <div className="space-y-5">
            <h1 className="text-2xl font-bold tracking-[-0.025em]">Notifications</h1>
            <div className="rounded-2xl border border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917] divide-y divide-[#e6e1da] dark:divide-[#332f2b]">
              {CARTLY_NOTIFICATIONS.map((n) => (
                <div key={n.id} className="flex items-center justify-between p-5 text-xs">
                  <div>
                    <p className="font-semibold">{n.title}</p>
                    <p className="text-[#57534e] dark:text-[#b8b0a6]">{n.detail}</p>
                  </div>
                  <span className="font-mono text-[11px] text-[#57534e] dark:text-[#b8b0a6]">{n.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === "settings" && (
          <div className="max-w-xl space-y-5">
            <h1 className="text-2xl font-bold tracking-[-0.025em]">Storefront Settings</h1>
            <div className="rounded-2xl border border-[#e6e1da] dark:border-[#332f2b] bg-white dark:bg-[#1c1917] p-6 space-y-4 text-xs">
              <div className="flex justify-between border-b border-[#e6e1da] dark:border-[#332f2b] pb-3">
                <span className="text-[#57534e] dark:text-[#b8b0a6]">Storefront</span>
                <span className="font-semibold">{CARTLY_STORE.merchantName}</span>
              </div>
              <div className="flex justify-between border-b border-[#e6e1da] dark:border-[#332f2b] pb-3">
                <span className="text-[#57534e] dark:text-[#b8b0a6]">E2EE Key Vault</span>
                <span className="font-mono text-[#15803d] dark:text-[#4ade80]">Synced</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#57534e] dark:text-[#b8b0a6]">Handle</span>
                <span className="font-mono">{CARTLY_STORE.handle}</span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
