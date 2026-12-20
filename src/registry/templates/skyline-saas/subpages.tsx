"use client";

import { useState } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  FolderKanban,
  Home,
  Layers,
  Play,
  Search,
  Settings,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";

interface SubpageProps {
  basePath: string;
  subpath: string[];
}

function WorkspaceMark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 font-semibold tracking-[-0.025em]">
      <span
        className={`inline-flex h-7 w-7 items-center justify-center rounded-lg ${
          light
            ? "bg-white text-[#1870ff]"
            : "bg-[#1870ff] text-white"
        }`}
      >
        <Layers className="h-4 w-4" />
      </span>
      <span className={light ? "text-white text-[15px]" : "text-slate-950 dark:text-white text-[15px]"}>
        Workspace
      </span>
    </span>
  );
}

function SubpageHeader({ basePath, active }: { basePath: string; active: string }) {
  const nav = [
    { href: basePath, label: "Overview", id: "landing" },
    { href: `${basePath}/how-it-works`, label: "How It Works", id: "how-it-works" },
    { href: `${basePath}/demo`, label: "Demo", id: "demo" },
    { href: `${basePath}/docs`, label: "Docs", id: "docs" },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#e5edf8] dark:border-white/10 bg-white/90 dark:bg-[#050811]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href={basePath}>
          <WorkspaceMark />
        </Link>

        <nav className="hidden md:flex items-center gap-1 rounded-full border border-[#e5edf8] dark:border-white/10 bg-[#f5f8ff] dark:bg-[#0b1120] p-1 text-xs font-medium">
          {nav.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`rounded-full px-3.5 py-1.5 transition ${
                active === item.id
                  ? "bg-[#1870ff] text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle
            start="bottom-up"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e5edf8] dark:border-white/15 bg-white dark:bg-[#0b1120] text-slate-600 dark:text-slate-300 transition hover:text-slate-950 dark:hover:text-white cursor-pointer"
          />
          <Link
            href={`${basePath}/app`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1870ff] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-[#0b57eb]"
          >
            <span>Open App</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SkylineAppShell({ basePath, subpath }: SubpageProps) {
  const activeTab = subpath[1] || "overview";
  const [search, setSearch] = useState("");

  const sidebarItems = [
    { id: "overview", label: "Overview", icon: Home, href: `${basePath}/app` },
    { id: "projects", label: "Projects", icon: FolderKanban, href: `${basePath}/app/projects` },
    { id: "analytics", label: "Analytics", icon: BarChart3, href: `${basePath}/app/analytics` },
    { id: "calendar", label: "Schedule", icon: Calendar, href: `${basePath}/app/calendar` },
    { id: "team", label: "Team", icon: Users, href: `${basePath}/app/team` },
    { id: "settings", label: "Settings", icon: Settings, href: `${basePath}/app/settings` },
  ];

  const rows = [
    { name: "Q4 Launch Roadmap", owner: "Elena R.", status: "In Progress", progress: "82%" },
    { name: "Billing Migration", owner: "Marcus T.", status: "Completed", progress: "100%" },
    { name: "Onboarding Funnel", owner: "Priya K.", status: "In Review", progress: "68%" },
    { name: "Mobile Sync Engine", owner: "David L.", status: "In Progress", progress: "54%" },
  ].filter((r) => r.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div
      style={{ ["--accent" as string]: "#1870ff" }}
      className="min-h-screen bg-[#f7f9fc] dark:bg-[#050811] text-slate-900 dark:text-slate-100 selection:bg-[#1870ff] selection:text-white [&_*::selection]:bg-[#1870ff] [&_*::selection]:text-white flex flex-col lg:flex-row"
    >
      {/* Sidebar */}
      <aside className="w-full lg:w-60 shrink-0 border-b lg:border-b-0 lg:border-r border-[#e5edf8] dark:border-white/10 bg-white dark:bg-[#0b1120] p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between px-2 pb-4 border-b border-[#eef3fb] dark:border-white/10">
            <Link href={basePath}>
              <WorkspaceMark />
            </Link>
            <div className="flex items-center gap-1">
              <ThemeToggle
                start="bottom-up"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:bg-[#f5f8ff] dark:hover:bg-white/10 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              />
              <Link
                href={basePath}
                title="Back to Landing"
                className="rounded-md p-1.5 text-slate-400 hover:bg-[#f5f8ff] dark:hover:bg-white/10 hover:text-slate-700 dark:hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-4 relative">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search workspace..."
              className="w-full rounded-lg border border-[#e5edf8] dark:border-white/10 bg-[#f7f9fc] dark:bg-[#080d1a] py-1.5 pl-8 pr-3 text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:border-[#1870ff] focus:outline-none"
            />
          </div>

          <nav className="mt-4 space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium transition ${
                    isActive
                      ? "bg-[#eaf2ff] dark:bg-[#1870ff]/20 text-[#1870ff] dark:text-[#60a5fa]"
                      : "text-slate-600 dark:text-slate-400 hover:bg-[#f5f8ff] dark:hover:bg-white/5 hover:text-slate-950 dark:hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 rounded-xl bg-gradient-to-br from-[#2b82ff] to-[#0d57eb] p-4 text-white">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-white/90">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Copilot Ready</span>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-white/80">
            Automate recurring updates and draft weekly team briefs in one click.
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#1870ff] dark:text-[#60a5fa]">
              /app/{activeTab}
            </p>
            <h1 className="text-2xl font-semibold tracking-[-0.025em] text-slate-950 dark:text-white capitalize">
              {activeTab}
            </h1>
          </div>
          <Link
            href={`${basePath}/demo`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1870ff] px-3.5 py-2 text-xs font-medium text-white shadow-sm hover:bg-[#0b57eb]"
          >
            <Zap className="h-3.5 w-3.5" />
            <span>New Workflow</span>
          </Link>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Monthly Output", value: "$48,290", delta: "+18.4%" },
            { label: "Active Projects", value: "24", delta: "+4 this week" },
            { label: "On-Time Rate", value: "94.2%", delta: "+2.1%" },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-[#e5edf8] dark:border-white/10 bg-white dark:bg-[#0b1120] p-5 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.06)]"
            >
              <p className="text-xs text-slate-500 dark:text-slate-400">{kpi.label}</p>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white tabular-nums">
                  {kpi.value}
                </span>
                <span className="rounded-full bg-[#eaf2ff] dark:bg-[#1870ff]/20 px-2 py-0.5 text-[11px] font-medium text-[#1870ff] dark:text-[#60a5fa]">
                  {kpi.delta}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="rounded-2xl border border-[#e5edf8] dark:border-white/10 bg-white dark:bg-[#0b1120] overflow-hidden shadow-[0_8px_24px_-12px_rgba(15,23,42,0.06)]">
          <div className="border-b border-[#eef3fb] dark:border-white/10 px-5 py-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-950 dark:text-white">Active Deliverables</h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">{rows.length} items</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f8faff] dark:bg-[#080d1a] text-slate-500 dark:text-slate-400 border-b border-[#eef3fb] dark:border-white/10">
                <tr>
                  <th className="px-5 py-3 font-medium">Initiative</th>
                  <th className="px-5 py-3 font-medium">Owner</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Progress</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef3fb] dark:divide-white/10">
                {rows.map((row) => (
                  <tr key={row.name} className="hover:bg-[#f8faff] dark:hover:bg-white/[0.03]">
                    <td className="px-5 py-3.5 font-medium text-slate-900 dark:text-white">{row.name}</td>
                    <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">{row.owner}</td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex rounded-full bg-[#eaf2ff] dark:bg-[#1870ff]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#1870ff] dark:text-[#60a5fa]">
                        {row.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {row.progress}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export function SkylineHowItWorksPage({ basePath }: SubpageProps) {
  const steps = [
    {
      num: "01",
      title: "Connect your tools",
      body: "Sync calendars, issue trackers, docs, and chat channels in under two minutes with zero custom scripts.",
    },
    {
      num: "02",
      title: "Automate routine handoffs",
      body: "Define triggers once and let the AI workflow engine route approvals, summaries, and status updates automatically.",
    },
    {
      num: "03",
      title: "Track outcomes in real time",
      body: "Spot bottlenecks early with live KPI dashboards and share executive snapshots with a single link.",
    },
  ];

  return (
    <div
      style={{ ["--accent" as string]: "#1870ff" }}
      className="min-h-screen bg-white dark:bg-[#050811] text-slate-900 dark:text-slate-100 selection:bg-[#1870ff] selection:text-white [&_*::selection]:bg-[#1870ff] [&_*::selection]:text-white"
    >
      <SubpageHeader basePath={basePath} active="how-it-works" />
      <main className="mx-auto max-w-5xl px-5 sm:px-8 py-16 sm:py-24 space-y-14">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="inline-flex rounded-full border border-[#d8e6ff] dark:border-[#1870ff]/35 bg-[#f0f6ff] dark:bg-[#1870ff]/15 px-3 py-1 text-xs font-medium text-[#1870ff] dark:text-[#60a5fa]">
            How It Works
          </span>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white">
            From setup to{" "}
            <span className="italic font-normal [font-family:var(--font-instrument-serif),Georgia,serif]">
              effortless flow
            </span>{" "}
            in three steps
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Every stage of your team&apos;s workflow stays visible, automated, and easy to audit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s, idx) => (
            <div
              key={s.num}
              className={`rounded-2xl p-7 ${
                idx === 1
                  ? "bg-gradient-to-br from-[#2b82ff] to-[#0d57eb] text-white"
                  : "border border-[#e5edf8] dark:border-white/10 bg-[#f5f8ff] dark:bg-[#0b1120] text-slate-900 dark:text-white"
              }`}
            >
              <span
                className={`font-mono text-xs ${
                  idx === 1 ? "text-white/80" : "text-[#1870ff] dark:text-[#60a5fa]"
                }`}
              >
                STEP {s.num}
              </span>
              <h2 className="mt-3 text-xl font-semibold tracking-[-0.02em]">
                {s.title}
              </h2>
              <p
                className={`mt-2.5 text-sm leading-relaxed ${
                  idx === 1 ? "text-white/85" : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export function SkylineDemoPage({ basePath }: SubpageProps) {
  const [ran, setRan] = useState(false);

  return (
    <div
      style={{ ["--accent" as string]: "#1870ff" }}
      className="min-h-screen bg-white dark:bg-[#050811] text-slate-900 dark:text-slate-100 selection:bg-[#1870ff] selection:text-white [&_*::selection]:bg-[#1870ff] [&_*::selection]:text-white"
    >
      <SubpageHeader basePath={basePath} active="demo" />
      <main className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-24 space-y-10">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d8e6ff] dark:border-[#1870ff]/35 bg-[#f0f6ff] dark:bg-[#1870ff]/15 px-3 py-1 text-xs font-medium text-[#1870ff] dark:text-[#60a5fa]">
            <Play className="h-3 w-3" />
            Interactive Demo
          </span>
          <h1 className="text-4xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white">
            Test an automated workflow live
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Click run below to simulate a cross-team intake, AI triage, and stakeholder notification.
          </p>
        </div>

        <div className="rounded-3xl border border-[#e5edf8] dark:border-white/10 bg-[#f5f8ff] dark:bg-[#0b1120] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-950 dark:text-white">
                Intake → AI Triage → Sprint Assignment
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Average execution time: 320ms</p>
            </div>
            <button
              type="button"
              onClick={() => setRan((v) => !v)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1870ff] px-4 py-2 text-xs font-medium text-white shadow-sm hover:bg-[#0b57eb] cursor-pointer"
            >
              <Play className="h-3.5 w-3.5" />
              <span>{ran ? "Reset Simulation" : "Run Simulation"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "1. Request Captured", detail: "Priority: High · Product Ops" },
              { label: "2. AI Summary Generated", detail: "3 subtasks + owner matched" },
              { label: "3. Team Notified", detail: "Synced to board & calendar" },
            ].map((node) => (
              <div
                key={node.label}
                className={`rounded-2xl border p-4 transition ${
                  ran
                    ? "border-[#1870ff]/35 bg-white dark:bg-[#0e1629] shadow-sm"
                    : "border-[#e5edf8] dark:border-white/10 bg-white/70 dark:bg-[#080d1a]"
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white">
                  <CheckCircle2
                    className={`h-4 w-4 ${ran ? "text-[#1870ff] dark:text-[#60a5fa]" : "text-slate-300 dark:text-slate-600"}`}
                  />
                  <span>{node.label}</span>
                </div>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">{node.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export function SkylineDocsPage({ basePath }: SubpageProps) {
  return (
    <div
      style={{ ["--accent" as string]: "#1870ff" }}
      className="min-h-screen bg-white dark:bg-[#050811] text-slate-900 dark:text-slate-100 selection:bg-[#1870ff] selection:text-white [&_*::selection]:bg-[#1870ff] [&_*::selection]:text-white"
    >
      <SubpageHeader basePath={basePath} active="docs" />
      <main className="mx-auto max-w-5xl px-5 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-8">
        <aside className="md:col-span-3 space-y-2 border-b md:border-b-0 md:border-r border-[#e5edf8] dark:border-white/10 pb-6 md:pb-0 md:pr-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Documentation
          </p>
          {["Quickstart", "Design Tokens", "Workflows API", "Webhooks", "Permissions"].map(
            (doc, idx) => (
              <div
                key={doc}
                className={`rounded-lg px-3 py-2 text-xs font-medium ${
                  idx === 0
                    ? "bg-[#eaf2ff] dark:bg-[#1870ff]/20 text-[#1870ff] dark:text-[#60a5fa]"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {doc}
              </div>
            )
          )}
        </aside>

        <article className="md:col-span-9 space-y-6">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf2ff] dark:bg-[#1870ff]/20 px-3 py-1 text-xs font-medium text-[#1870ff] dark:text-[#60a5fa]">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Template Docs</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white">
            Quickstart &amp; Token Reference
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            This documentation route ships as part of the multi-page template so you can port
            your marketing site, interactive demo, docs, and in-app workspace shell with identical
            typography, spacing, and color tokens.
          </p>
          <pre className="rounded-2xl border border-white/10 bg-[#0b0d12] p-5 text-xs text-slate-200 overflow-x-auto font-mono">
            <code>{`npx shadcn@latest add https://ui.incepture.dev/r/skyline-saas.json`}</code>
          </pre>
        </article>
      </main>
    </div>
  );
}
