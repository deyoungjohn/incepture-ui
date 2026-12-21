"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Banknote,
  Check,
  ChevronsLeft,
  ChevronsRight,
  Code2,
  Copy,
  CreditCard,
  Download,
  FileSpreadsheet,
  FileText,
  Layers,
  LayoutDashboard,
  Plus,
  Settings,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  formatUsd,
  MOCK_ACCOUNT,
  MOCK_API_KEYS,
  MOCK_INVOICES,
  MOCK_PAYMENTS,
  MOCK_STATEMENTS,
  MOCK_WEBHOOKS,
  MOCK_WEEKLY_ACTIVITY,
  type InvoiceStatus,
  type PaymentStream,
} from "./mock-data";

interface AppShellProps {
  basePath: string;
  subpath: string[];
}

export function SettlementAppShell({ basePath, subpath }: AppShellProps) {
  const section = subpath[1] || "dashboard";
  const subSection = subpath[2] || "";
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { id: "dashboard", label: "Dashboard", href: `${basePath}/app`, icon: LayoutDashboard },
    { id: "invoices", label: "Invoices", href: `${basePath}/app/invoices`, icon: FileText },
    { id: "statements", label: "Statements", href: `${basePath}/app/statements`, icon: FileSpreadsheet },
    { id: "cashout", label: "Payout", href: `${basePath}/app/cashout`, icon: Banknote },
    { id: "developers", label: "API Integration", href: `${basePath}/app/developers`, icon: Code2 },
    { id: "settings", label: "Settings", href: `${basePath}/app/settings`, icon: Settings },
  ];

  return (
    <div
      style={{ ["--accent" as string]: "#3f46fe" }}
      className="min-h-screen bg-[#f7f8fa] dark:bg-black text-[#0f172a] dark:text-[#f2f3f7] selection:bg-[#3f46fe] selection:text-white [&_*::selection]:bg-[#3f46fe] [&_*::selection]:text-white flex flex-col lg:flex-row"
    >
      {/* Collapsible Sidebar Shell */}
      <aside
        className={`shrink-0 border-b lg:border-b-0 lg:border-r border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#0d0d11] p-3.5 flex flex-col justify-between transition-all ${
          collapsed ? "lg:w-20" : "lg:w-64"
        }`}
      >
        <div>
          <div className="flex items-center justify-between px-2 pb-4 border-b border-[#e4e7ee] dark:border-[#2b2b33]">
            <Link href={basePath} className="inline-flex items-center gap-2 font-semibold">
              {collapsed ? (
                <img
                  src="/images/templates/openrail/brand/mark.svg"
                  alt="Openrail"
                  className="h-6 w-auto"
                />
              ) : (
                <img
                  src="/images/templates/openrail/brand/wordmark.svg"
                  alt="Openrail"
                  className="h-7 w-auto"
                />
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="hidden lg:inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#5b6b82] dark:text-[#9aa3b2] hover:bg-[#f1f3f7] dark:hover:bg-[#1c1c22] cursor-pointer"
            >
              {collapsed ? <ChevronsRight className="h-4 w-4" /> : <ChevronsLeft className="h-4 w-4" />}
            </button>
          </div>

          <nav aria-label="Workspace navigation" className="mt-4 space-y-1">
            {navItems.map(({ id, label, href, icon: Icon }) => {
              const active = section === id;
              return (
                <Link
                  key={id}
                  href={href}
                  title={collapsed ? label : undefined}
                  className={`relative flex h-11 items-center gap-3 rounded-[10px] px-3 text-[14px] font-medium transition ${
                    active
                      ? "bg-[#ecedff] dark:bg-[#14163f] text-[#3f46fe] dark:text-[#8b90ff] before:absolute before:inset-y-2 before:left-0 before:w-0.5 before:rounded-full before:bg-[#3f46fe]"
                      : "text-[#0f172a] dark:text-[#f2f3f7] hover:bg-[#f1f3f7] dark:hover:bg-[#1c1c22]"
                  } ${collapsed ? "justify-center px-0" : ""}`}
                >
                  <Icon className="h-4.5 w-4.5 shrink-0" strokeWidth={1.6} />
                  {!collapsed && <span>{label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Theme Toggle (left) & Collapse Button (right) matching live openrail.incepture.dev */}
        <div className="mt-6 border-t border-[#e4e7ee] dark:border-[#2b2b33] pt-3.5 flex items-center justify-between gap-2">
          <ThemeToggle
            start="bottom-up"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-[#f7f8fa] dark:bg-[#121216] text-[#5b6b82] dark:text-[#9aa3b2] cursor-pointer"
          />
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden lg:inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#5b6b82] dark:text-[#9aa3b2] hover:bg-[#f1f3f7] dark:hover:bg-[#1c1c22] cursor-pointer"
          >
            {collapsed ? <ChevronsRight className="h-4 w-4" /> : <ChevronsLeft className="h-4 w-4" />}
          </button>
        </div>
      </aside>

      {/* Main Content Area with Top Right Bar */}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-center justify-end gap-2.5 border-b border-[#e4e7ee] dark:border-[#2b2b33] px-5 py-3 sm:px-8">
          <Link
            href={`${basePath}/demo`}
            className="inline-flex h-9 items-center rounded-[10px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] px-3.5 text-[13px] font-medium hover:bg-[#f1f3f7] dark:hover:bg-[#1c1c22]"
          >
            See the live demo
          </Link>
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-[10px] bg-[#3f46fe] px-4 text-[13px] font-semibold text-white hover:bg-[#2e35e0] cursor-pointer"
          >
            Sign in
          </button>
        </div>
        <main className="flex-1 p-5 sm:p-8 max-w-6xl w-full mx-auto">
          {section === "dashboard" && <DashboardView basePath={basePath} />}
          {section === "invoices" && subSection === "new" && <NewInvoiceView basePath={basePath} />}
          {section === "invoices" && subSection !== "new" && <InvoicesView basePath={basePath} />}
          {section === "payments" && <PaymentsView />}
          {section === "statements" && <StatementsView />}
          {section === "cashout" && <CashoutView />}
          {section === "developers" && <DevelopersView />}
          {section === "settings" && <SettingsView />}
        </main>
      </div>
    </div>
  );
}

function DashboardView({ basePath }: { basePath: string }) {
  const [stream, setStream] = useState<PaymentStream | "all">("all");
  const filtered =
    stream === "all"
      ? MOCK_PAYMENTS
      : MOCK_PAYMENTS.filter((p) => p.stream === stream);
  const maxDay = Math.max(...MOCK_WEEKLY_ACTIVITY.map((d) => d.amountUsd));

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[30px] leading-9 font-bold tracking-[-0.02em]">Dashboard</h1>
          <p className="text-xs text-[#5b6b82] dark:text-[#9aa3b2]">
            Static demo data · Ready to wire to your backend API
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`${basePath}/app/cashout`}
            className="inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] px-4 text-xs font-semibold hover:bg-[#f1f3f7] dark:hover:bg-[#1c1c22]"
          >
            <span>Cashout</span>
          </Link>
          <Link
            href={`${basePath}/app/invoices/new`}
            className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-[#3f46fe] px-4 text-xs font-semibold text-white hover:bg-[#2e35e0]"
          >
            <Plus className="h-4 w-4" />
            <span>Create Invoice</span>
          </Link>
        </div>
      </header>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] p-5 space-y-2">
          <p className="text-xs font-medium text-[#5b6b82] dark:text-[#9aa3b2]">Settled Balance</p>
          <p className="text-3xl font-bold tracking-tight tabular-nums">
            {formatUsd(MOCK_ACCOUNT.settledBalanceUsd)}
          </p>
          <span className="inline-flex rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
            {MOCK_ACCOUNT.revenueDeltaPct} vs last mo
          </span>
        </div>

        <div className="rounded-2xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] p-5 space-y-2">
          <p className="text-xs font-medium text-[#5b6b82] dark:text-[#9aa3b2]">Monthly Revenue</p>
          <p className="text-3xl font-bold tracking-tight tabular-nums">
            {formatUsd(MOCK_ACCOUNT.monthlyRevenueUsd)}
          </p>
          <p className="text-[11px] text-[#5b6b82] dark:text-[#9aa3b2]">
            {MOCK_ACCOUNT.defaultAsset} · {MOCK_ACCOUNT.defaultNetwork}
          </p>
        </div>

        <div className="rounded-2xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] p-5 flex flex-col justify-between">
          <p className="text-xs font-medium text-[#5b6b82] dark:text-[#9aa3b2]">Weekly Activity</p>
          <div className="mt-3 flex items-end justify-between gap-1.5 h-16">
            {MOCK_WEEKLY_ACTIVITY.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <div
                  style={{ height: `${Math.round((d.amountUsd / maxDay) * 100)}%` }}
                  className="w-full rounded-t bg-[#3f46fe]"
                />
                <span className="text-[9px] text-[#5b6b82] dark:text-[#9aa3b2]">{d.day[0]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] p-5 space-y-2.5">
          <p className="text-xs font-medium text-[#5b6b82] dark:text-[#9aa3b2]">Top Clients</p>
          <ul className="space-y-1.5 text-xs">
            {[
              { name: "Elena Rostova", amt: "$420.00" },
              { name: "Marcus Thorne", amt: "$330.00" },
              { name: "Priya Kapoor", amt: "$250.00" },
            ].map((c) => (
              <li key={c.name} className="flex items-center justify-between">
                <span className="truncate">{c.name}</span>
                <span className="font-mono font-medium tabular-nums">{c.amt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Stream Filter + Recent Collections */}
      <div className="rounded-2xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e7ee] dark:border-[#2b2b33] px-5 py-4">
          <h2 className="text-sm font-semibold">Recent Collections</h2>
          <div className="flex flex-wrap gap-1">
            {(
              [
                { id: "all", label: "All" },
                { id: "invoice", label: "Invoices" },
                { id: "checkout", label: "Checkout" },
                { id: "pay_link", label: "Pay Links" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStream(opt.id)}
                className={`h-8 rounded-full px-3 text-xs font-medium transition cursor-pointer ${
                  stream === opt.id
                    ? "bg-[#3f46fe] text-white"
                    : "bg-[#f1f3f7] dark:bg-[#1c1c22] text-[#5b6b82] dark:text-[#9aa3b2]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#f7f8fa] dark:bg-[#0d0d11] text-[#5b6b82] dark:text-[#9aa3b2] border-b border-[#e4e7ee] dark:border-[#2b2b33]">
              <tr>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Stream</th>
                <th className="px-5 py-3 font-medium">Network</th>
                <th className="px-5 py-3 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e4e7ee] dark:divide-[#2b2b33]">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-[#f7f8fa] dark:hover:bg-[#1c1c22]/50">
                  <td className="px-5 py-3.5 font-mono tabular-nums whitespace-nowrap">{p.date}</td>
                  <td className="px-5 py-3.5 font-medium">{p.customer}</td>
                  <td className="px-5 py-3.5 capitalize">{p.stream.replace("_", " ")}</td>
                  <td className="px-5 py-3.5">{p.network}</td>
                  <td className="px-5 py-3.5 text-right font-mono font-semibold tabular-nums">
                    {formatUsd(p.amountUsd)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function InvoicesView({ basePath }: { basePath: string }) {
  const [filter, setFilter] = useState<"All" | InvoiceStatus>("All");
  const rows =
    filter === "All"
      ? MOCK_INVOICES
      : MOCK_INVOICES.filter((i) => i.status === filter);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[30px] leading-9 font-bold tracking-[-0.02em]">Invoices</h1>
        <Link
          href={`${basePath}/app/invoices/new`}
          className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-[#3f46fe] px-4 text-xs font-semibold text-white hover:bg-[#2e35e0]"
        >
          <Plus className="h-4 w-4" />
          <span>Create Invoice</span>
        </Link>
      </header>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Collected", val: "$1,000.00" },
          { label: "Outstanding", val: "$540.00" },
          { label: "Overdue", val: "$180.00" },
          { label: "Total Invoices", val: String(MOCK_INVOICES.length) },
        ].map((tile) => (
          <div
            key={tile.label}
            className="rounded-2xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] p-5"
          >
            <p className="text-xs font-medium text-[#5b6b82] dark:text-[#9aa3b2]">{tile.label}</p>
            <p className="mt-2 text-2xl font-bold tabular-nums">{tile.val}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e7ee] dark:border-[#2b2b33] px-5 py-3.5">
          <div className="flex gap-1">
            {(["All", "Paid", "Waiting", "Overdue"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`h-8 rounded-full px-3 text-xs font-medium cursor-pointer ${
                  filter === tab
                    ? "bg-[#3f46fe] text-white"
                    : "bg-[#f1f3f7] dark:bg-[#1c1c22] text-[#5b6b82] dark:text-[#9aa3b2]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <Link
            href={`${basePath}/pay`}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#3f46fe] dark:text-[#8b90ff]"
          >
            <span>Preview Hosted Pay Link</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#f7f8fa] dark:bg-[#0d0d11] text-[#5b6b82] dark:text-[#9aa3b2] border-b border-[#e4e7ee] dark:border-[#2b2b33]">
              <tr>
                <th className="px-5 py-3 font-medium">Reference</th>
                <th className="px-5 py-3 font-medium">Client</th>
                <th className="px-5 py-3 font-medium">Due</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e4e7ee] dark:divide-[#2b2b33]">
              {rows.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#f7f8fa] dark:hover:bg-[#1c1c22]/50">
                  <td className="px-5 py-3.5 font-mono font-medium">{inv.reference}</td>
                  <td className="px-5 py-3.5">
                    <p className="font-medium">{inv.customer}</p>
                    <p className="text-[11px] text-[#5b6b82] dark:text-[#9aa3b2]">{inv.memo}</p>
                  </td>
                  <td className="px-5 py-3.5 font-mono">{inv.dueDate}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        inv.status === "Paid"
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                          : inv.status === "Overdue"
                            ? "bg-red-500/15 text-red-700 dark:text-red-400"
                            : "bg-[#ecedff] dark:bg-[#14163f] text-[#3f46fe] dark:text-[#8b90ff]"
                      }`}
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono font-semibold tabular-nums">
                    {formatUsd(inv.amountUsd)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function NewInvoiceView({ basePath }: { basePath: string }) {
  const [client, setClient] = useState("Elena Rostova");
  const [amount, setAmount] = useState("1000.00");
  const [memo, setMemo] = useState("Product Sprint Milestone");
  const [created, setCreated] = useState(false);

  return (
    <div className="max-w-2xl space-y-6">
      <header className="space-y-1">
        <h1 className="text-[30px] leading-9 font-bold tracking-[-0.02em]">Create Invoice</h1>
        <p className="text-xs text-[#5b6b82] dark:text-[#9aa3b2]">
          Issue a hosted payment link payable across any supported chain.
        </p>
      </header>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setCreated(true);
        }}
        className="rounded-2xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] p-6 space-y-4"
      >
        <div className="space-y-1.5">
          <label className="block text-xs font-medium">Client name</label>
          <input
            value={client}
            onChange={(e) => setClient(e.target.value)}
            className="w-full rounded-[10px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-[#f7f8fa] dark:bg-[#0d0d11] px-3.5 py-2.5 text-xs focus:border-[#3f46fe] focus:outline-none"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium">Amount (USD)</label>
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-[10px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-[#f7f8fa] dark:bg-[#0d0d11] px-3.5 py-2.5 font-mono text-xs focus:border-[#3f46fe] focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-medium">Memo</label>
            <input
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              className="w-full rounded-[10px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-[#f7f8fa] dark:bg-[#0d0d11] px-3.5 py-2.5 text-xs focus:border-[#3f46fe] focus:outline-none"
            />
          </div>
        </div>
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="rounded-[10px] bg-[#3f46fe] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2e35e0] cursor-pointer"
          >
            {created ? "Invoice Issued ✓" : "Issue Invoice"}
          </button>
          <Link
            href={`${basePath}/pay`}
            className="text-xs font-medium text-[#3f46fe] dark:text-[#8b90ff] hover:underline"
          >
            Open Hosted Pay Preview →
          </Link>
        </div>
      </form>
    </div>
  );
}

function PaymentsView() {
  const [expanded, setExpanded] = useState<string | null>(MOCK_PAYMENTS[0].id);

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-[30px] leading-9 font-bold tracking-[-0.02em]">Payments &amp; Checkouts</h1>
        <p className="text-xs text-[#5b6b82] dark:text-[#9aa3b2]">
          Click any row to inspect UTC settlement timestamp, stream, network, and tx hash.
        </p>
      </header>

      <div className="rounded-2xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] divide-y divide-[#e4e7ee] dark:divide-[#2b2b33]">
        {MOCK_PAYMENTS.map((p) => {
          const isOpen = expanded === p.id;
          return (
            <div key={p.id} className="p-4 sm:px-5">
              <button
                type="button"
                onClick={() => setExpanded(isOpen ? null : p.id)}
                className="flex w-full items-center justify-between gap-4 text-left text-xs cursor-pointer"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="font-mono text-[#5b6b82] dark:text-[#9aa3b2] whitespace-nowrap">
                    {p.date}
                  </span>
                  <span className="font-semibold truncate">{p.customer}</span>
                  <span className="hidden sm:inline-flex rounded-full bg-[#f1f3f7] dark:bg-[#1c1c22] px-2.5 py-0.5 text-[11px] capitalize">
                    {p.stream.replace("_", " ")}
                  </span>
                </div>
                <span className="font-mono font-semibold tabular-nums">
                  {formatUsd(p.amountUsd)}
                </span>
              </button>

              {isOpen && (
                <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-[#f7f8fa] dark:bg-[#0d0d11] p-4 text-xs">
                  <div>
                    <dt className="text-[10px] uppercase text-[#5b6b82] dark:text-[#9aa3b2]">Time</dt>
                    <dd className="mt-0.5 font-mono">{p.timestampUtc}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase text-[#5b6b82] dark:text-[#9aa3b2]">Network</dt>
                    <dd className="mt-0.5">{p.network}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase text-[#5b6b82] dark:text-[#9aa3b2]">Reference</dt>
                    <dd className="mt-0.5 font-mono">{p.reference}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase text-[#5b6b82] dark:text-[#9aa3b2]">Transaction</dt>
                    <dd className="mt-0.5 font-mono truncate">{p.txHash}</dd>
                  </div>
                </dl>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StatementsView() {
  const [from, setFrom] = useState("2026-11-01");
  const [to, setTo] = useState("2026-11-30");
  const [format, setFormat] = useState<"csv" | "pdf">("csv");
  const [generated, setGenerated] = useState(true);
  const fingerprint = "8f4e2a9c7d1b6e3f5a0c4d8e2b7f1a9c3e5d7b2f4a6c8e0d1b3f5a7c9e2d4b6f";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-1">
        <h1 className="text-[32px] leading-10 font-bold tracking-[-0.02em]">Statements</h1>
        <p className="text-sm text-[#5b6b82] dark:text-[#9aa3b2]">
          Download a deterministic CSV or A4 PDF statement for any period. Its SHA-256 fingerprint
          proves the file was not edited after it was generated.
        </p>
      </header>

      <div className="rounded-[20px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] p-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="text-xs font-medium text-[#5b6b82] dark:text-[#9aa3b2]">From</label>
            <input
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-[10px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-[#f7f8fa] dark:bg-[#0d0d11] px-3 text-xs"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[#5b6b82] dark:text-[#9aa3b2]">To</label>
            <input
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-[10px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-[#f7f8fa] dark:bg-[#0d0d11] px-3 text-xs"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[#5b6b82] dark:text-[#9aa3b2]">Format</label>
            <div className="mt-1.5 flex h-11 gap-1.5 rounded-[10px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-[#f7f8fa] dark:bg-[#0d0d11] p-1">
              {(["csv", "pdf"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFormat(f)}
                  className={`flex-1 rounded-[7px] text-xs font-semibold uppercase cursor-pointer ${
                    format === f
                      ? "bg-[#3f46fe] text-white"
                      : "text-[#5b6b82] dark:text-[#9aa3b2]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setGenerated(true)}
          className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#3f46fe] px-5 text-sm font-semibold text-white hover:bg-[#2e35e0] cursor-pointer"
        >
          Generate {format.toUpperCase()} Statement
        </button>
      </div>

      {generated && (
        <div className="space-y-4">
          <div className="rounded-[20px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold">SHA-256 Fingerprint</p>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                Checksum verified ✓
              </span>
            </div>
            <p className="break-all rounded-xl bg-[#f7f8fa] dark:bg-[#0d0d11] p-3 font-mono text-[11.5px] text-[#5b6b82] dark:text-[#9aa3b2]">
              {fingerprint}
            </p>
            <button
              type="button"
              className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-[#e4e7ee] dark:border-[#2b2b33] px-4 text-xs font-semibold hover:bg-[#f1f3f7] dark:hover:bg-[#1c1c22] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Download openrail-statement-{from}-to-{to}.{format}
            </button>
          </div>

          <div className="overflow-hidden rounded-[20px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216]">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#e4e7ee] dark:border-[#2b2b33] bg-[#f7f8fa] dark:bg-[#0d0d11] text-[#5b6b82] dark:text-[#9aa3b2]">
                <tr>
                  <th className="px-4 py-3 font-medium">Period</th>
                  <th className="px-4 py-3 font-medium">Payments</th>
                  <th className="px-4 py-3 font-medium">Gross</th>
                  <th className="px-4 py-3 font-medium">Fees (0.25%)</th>
                  <th className="px-4 py-3 text-right font-medium">Net Settled</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e7ee] dark:divide-[#2b2b33]">
                {MOCK_STATEMENTS.map((st) => (
                  <tr key={st.period}>
                    <td className="px-4 py-3 font-semibold">{st.period}</td>
                    <td className="px-4 py-3 tabular-nums">{st.paymentsCount}</td>
                    <td className="px-4 py-3 font-mono tabular-nums">{formatUsd(st.grossUsd)}</td>
                    <td className="px-4 py-3 font-mono tabular-nums text-[#5b6b82] dark:text-[#9aa3b2]">
                      {formatUsd(st.feesUsd)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-bold tabular-nums">
                      {formatUsd(st.netUsd)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function CashoutView() {
  const chains = ["Base", "Arbitrum", "Optimism", "Polygon", "Solana", "Ethereum", "NEAR"] as const;
  const [chain, setChain] = useState<(typeof chains)[number]>("Base");
  const [percent, setPercent] = useState(50);
  const [address, setAddress] = useState("0x742d35Cc6634C0532925a3b844Bc454e4438f44e");
  const [quoted, setQuoted] = useState(false);
  const [sent, setSent] = useState(false);

  const amountUsd = (MOCK_ACCOUNT.settledBalanceUsd * percent) / 100;
  const routeFee = Math.max(0.15, amountUsd * 0.002);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-1">
        <h1 className="text-[32px] leading-10 font-bold tracking-[-0.02em]">Payout</h1>
        <p className="text-sm text-[#5b6b82] dark:text-[#9aa3b2]">
          Send USDC from your settled NEAR Intents balance to any supported chain in one signature.
        </p>
      </header>

      <div className="rounded-[22px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e4e7ee] dark:border-[#2b2b33] pb-4">
          <span className="text-xs text-[#5b6b82] dark:text-[#9aa3b2]">
            Available USDC balance
          </span>
          <span className="text-2xl font-bold font-mono tabular-nums">
            {formatUsd(MOCK_ACCOUNT.settledBalanceUsd)}
          </span>
        </div>

        <div>
          <p className="mb-2 text-xs font-medium text-[#5b6b82] dark:text-[#9aa3b2]">
            Destination chain
          </p>
          <div className="flex flex-wrap gap-2">
            {chains.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setChain(c);
                  setQuoted(false);
                  setSent(false);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  chain === c
                    ? "bg-[#3f46fe] text-white"
                    : "border border-[#e4e7ee] dark:border-[#2b2b33] text-[#5b6b82] dark:text-[#9aa3b2] hover:bg-[#f1f3f7] dark:hover:bg-[#1c1c22]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#5b6b82] dark:text-[#9aa3b2]">Amount ({percent}%)</span>
            <span className="font-mono text-lg font-bold tabular-nums">{formatUsd(amountUsd)}</span>
          </div>
          <input
            type="range"
            min={5}
            max={100}
            step={5}
            value={percent}
            onChange={(e) => {
              setPercent(Number(e.target.value));
              setQuoted(false);
              setSent(false);
            }}
            className="w-full accent-[#3f46fe]"
          />
          <div className="flex justify-between gap-2">
            {[25, 50, 75, 100].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPercent(p)}
                className="flex-1 rounded-lg border border-[#e4e7ee] dark:border-[#2b2b33] py-1 text-[11px] font-semibold hover:bg-[#f1f3f7] dark:hover:bg-[#1c1c22] cursor-pointer"
              >
                {p}%
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-[#5b6b82] dark:text-[#9aa3b2]">
            Recipient address on {chain}
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="mt-1.5 h-12 w-full rounded-[12px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-[#f7f8fa] dark:bg-[#0d0d11] px-4 font-mono text-xs"
          />
        </div>

        {quoted && (
          <div className="rounded-2xl border border-[#3f46fe]/30 bg-[#ecedff] dark:bg-[#14163f] p-4 text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-[#5b6b82] dark:text-[#9aa3b2]">Route cost</span>
              <span className="font-mono font-semibold">{formatUsd(routeFee)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5b6b82] dark:text-[#9aa3b2]">Estimated receive on {chain}</span>
              <span className="font-mono font-bold">
                {formatUsd(Math.max(0, amountUsd - routeFee))} USDC
              </span>
            </div>
          </div>
        )}

        {sent ? (
          <div className="rounded-xl bg-emerald-500/15 p-4 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            Payout of {formatUsd(amountUsd)} USDC signed &amp; dispatched to {chain} ✓
          </div>
        ) : quoted ? (
          <button
            type="button"
            onClick={() => setSent(true)}
            className="w-full rounded-[12px] bg-[#3f46fe] py-3.5 text-sm font-semibold text-white hover:bg-[#2e35e0] cursor-pointer"
          >
            Sign &amp; Send {formatUsd(amountUsd)} to {chain}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setQuoted(true)}
            className="w-full rounded-[12px] bg-[#3f46fe] py-3.5 text-sm font-semibold text-white hover:bg-[#2e35e0] cursor-pointer"
          >
            Get live quote
          </button>
        )}
      </div>
    </div>
  );
}

function DevelopersView() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-[30px] leading-9 font-bold tracking-[-0.02em]">Developers</h1>
        <p className="text-xs text-[#5b6b82] dark:text-[#9aa3b2]">
          API keys and webhook endpoints for integrating hosted checkouts.
        </p>
      </header>

      <div className="rounded-2xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] p-5 space-y-4">
        <h2 className="text-sm font-semibold">API Keys</h2>
        <div className="divide-y divide-[#e4e7ee] dark:divide-[#2b2b33]">
          {MOCK_API_KEYS.map((k) => (
            <div key={k.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs">
              <div>
                <p className="font-medium">{k.label}</p>
                <p className="font-mono text-[#5b6b82] dark:text-[#9aa3b2]">{k.prefix}</p>
              </div>
              <button
                type="button"
                onClick={() => setCopiedId(k.id)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#e4e7ee] dark:border-[#2b2b33] px-2.5 py-1 text-[11px] font-medium cursor-pointer"
              >
                {copiedId === k.id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                <span>{copiedId === k.id ? "Copied" : "Copy"}</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] p-5 space-y-3">
        <h2 className="text-sm font-semibold">Webhooks</h2>
        {MOCK_WEBHOOKS.map((wh) => (
          <div
            key={wh.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e4e7ee] dark:border-[#2b2b33] bg-[#f7f8fa] dark:bg-[#0d0d11] p-3.5 text-xs"
          >
            <div>
              <p className="font-mono font-medium">{wh.url}</p>
              <p className="text-[11px] text-[#5b6b82] dark:text-[#9aa3b2]">{wh.events}</p>
            </div>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
              {wh.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsView() {
  const [tab, setTab] = useState<"general" | "payouts">("general");
  const [bizName, setBizName] = useState("");
  const [payoutAccount, setPayoutAccount] = useState("");
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-[32px] leading-10 font-bold">Settings</h1>

      {/* Folder-style Tabs matching real openrail/services/web/src/components/setup/settings-screen.tsx */}
      <div className="overflow-hidden rounded-[22px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216]">
        <div
          role="tablist"
          className="grid grid-cols-2 border-b border-[#e4e7ee] dark:border-[#2b2b33] bg-[#f1f3f7] dark:bg-[#0d0d11]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "general"}
            onClick={() => setTab("general")}
            className={`py-3.5 text-[14px] font-semibold transition cursor-pointer ${
              tab === "general"
                ? "rounded-t-[16px] bg-white dark:bg-[#121216] text-[#0f172a] dark:text-white"
                : "text-[#5b6b82] dark:text-[#9aa3b2] hover:text-[#0f172a] dark:hover:text-white"
            }`}
          >
            General
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "payouts"}
            onClick={() => setTab("payouts")}
            className={`py-3.5 text-[14px] font-semibold transition cursor-pointer ${
              tab === "payouts"
                ? "rounded-t-[16px] bg-white dark:bg-[#121216] text-[#0f172a] dark:text-white"
                : "text-[#5b6b82] dark:text-[#9aa3b2] hover:text-[#0f172a] dark:hover:text-white"
            }`}
          >
            Payouts
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {tab === "general" ? (
            <div className="rounded-[18px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-[#f7f8fa] dark:bg-[#0d0d11] p-6">
              <h2 className="text-[16px] font-bold">Business profile</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSaved(true);
                  setTimeout(() => setSaved(false), 1800);
                }}
                className="mt-5 space-y-4"
              >
                <input
                  type="text"
                  value={bizName}
                  onChange={(e) => setBizName(e.target.value)}
                  placeholder="Business name"
                  className="h-12 w-full rounded-[12px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] px-4 text-[14px] placeholder:text-[#5b6b82] dark:placeholder:text-[#9aa3b2]"
                />
                <input
                  type="text"
                  value={payoutAccount}
                  onChange={(e) => setPayoutAccount(e.target.value)}
                  placeholder="Payout account"
                  className="h-12 w-full rounded-[12px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] px-4 text-[14px] placeholder:text-[#5b6b82] dark:placeholder:text-[#9aa3b2]"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Contact email (optional)"
                  className="h-12 w-full rounded-[12px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] px-4 text-[14px] placeholder:text-[#5b6b82] dark:placeholder:text-[#9aa3b2]"
                />
                <div className="relative">
                  <span className="absolute -top-2 left-3 rounded bg-white dark:bg-[#121216] px-1.5 text-[11px] font-medium text-[#5b6b82] dark:text-[#9aa3b2]">
                    Get paid in
                  </span>
                  <div className="flex h-12 items-center justify-between rounded-[12px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-white dark:bg-[#121216] px-4 text-[14px]">
                    <span className="inline-flex items-center gap-2.5">
                      <img
                        src="/images/templates/openrail/icons/usdc.svg"
                        alt=""
                        className="size-5 rounded-full"
                      />
                      <span>USDC on NEAR</span>
                    </span>
                    <span className="text-xs text-[#5b6b82] dark:text-[#9aa3b2]">▾</span>
                  </div>
                </div>
                <p className="text-[12.5px] leading-relaxed text-[#5b6b82] dark:text-[#9aa3b2]">
                  Every payment, whatever chain your client pays from, settles to you as USDC on
                  this network. You can change it later in Settings.
                </p>
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center rounded-[12px] bg-[#3f46fe] px-6 text-[14px] font-semibold text-white hover:bg-[#2e35e0] cursor-pointer"
                  >
                    Save changes
                  </button>
                  {saved && (
                    <span className="text-xs font-semibold text-emerald-500">Saved</span>
                  )}
                </div>
              </form>
            </div>
          ) : (
            <div className="rounded-[18px] border border-[#e4e7ee] dark:border-[#2b2b33] bg-[#f7f8fa] dark:bg-[#0d0d11] p-6 space-y-3 text-sm">
              <h2 className="text-[16px] font-bold">Payout schedule &amp; confidential balance</h2>
              <p className="text-[#5b6b82] dark:text-[#9aa3b2]">
                Choose when held payments move: after each payment, daily, weekly, or monthly.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {["Instant", "Daily", "Weekly", "Monthly"].map((sched, i) => (
                  <span
                    key={sched}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                      i === 0
                        ? "bg-[#3f46fe] text-white"
                        : "border border-[#e4e7ee] dark:border-[#2b2b33] text-[#5b6b82] dark:text-[#9aa3b2]"
                    }`}
                  >
                    {sched}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
