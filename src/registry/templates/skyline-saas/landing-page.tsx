"use client";

import { useState } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Cloud,
  Cpu,
  FileText,
  FolderKanban,
  Globe,
  HelpCircle,
  Home,
  Layers,
  LayoutGrid,
  Mail,
  MessageSquare,
  PieChart,
  Search,
  Settings,
  Shield,
  Sparkles,
  Star,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

export interface SkylineSaasLandingProps {
  /** Base URL for internal template links (e.g. "/templates/skyline-saas/preview" or "") */
  basePath?: string;
}

const TRUST_LOGOS = [
  { name: "MetricLab", icon: BarChart3 },
  { name: "Gridline", icon: LayoutGrid },
  { name: "Corestack", icon: Layers },
  { name: "Fieldwork", icon: Globe },
  { name: "Baseline", icon: Shield },
  { name: "Waypoint", icon: Workflow },
];

const AI_CARDS = [
  {
    id: "tasks",
    title: "Smart Task Automation",
    description:
      "Turn raw notes and recurring requests into prioritized checklists automatically.",
    icon: Zap,
  },
  {
    id: "assistant",
    title: "AI Workflow Assistant",
    description:
      "Draft briefs, summarize threads, and unblock handoffs without leaving your workspace.",
    icon: Sparkles,
  },
  {
    id: "collab",
    title: "Real-Time Collaboration",
    description:
      "Keep product, design, and operations synced with live comments and instant status updates.",
    icon: Users,
  },
  {
    id: "analytics",
    title: "Unified Analytics & KPIs",
    description:
      "Track delivery velocity, capacity, and milestones across every department in one view.",
    icon: BarChart3,
  },
];

const INTEGRATION_CATEGORIES = [
  "All",
  "Communication",
  "Design",
  "CRM",
  "Analytics",
  "Finance",
  "Engineering",
] as const;

const LEFT_CONNECTORS = [
  { label: "Mail", bg: "#1870ff", category: "Communication", icon: Mail },
  { label: "Docs", bg: "#f59e0b", category: "Design", icon: FileText },
  { label: "Sheets", bg: "#16a34a", category: "Finance", icon: BarChart3 },
  { label: "Cloud", bg: "#0ea5e9", category: "Engineering", icon: Cloud },
];

const RIGHT_CONNECTORS = [
  { label: "Chat", bg: "#06b6d4", category: "Communication", icon: MessageSquare },
  { label: "CRM", bg: "#ef4444", category: "CRM", icon: Users },
  { label: "Flows", bg: "#6366f1", category: "Engineering", icon: Workflow },
  { label: "Metrics", bg: "#f97316", category: "Analytics", icon: PieChart },
];

const FAQS = [
  {
    q: "How quickly can our team get started?",
    a: "Most teams connect their existing tools and launch their first automated workspace in under ten minutes—no engineering sprint required.",
  },
  {
    q: "Can we import existing projects and spreadsheets?",
    a: "Yes. Built-in importers map CSVs, project boards, and calendar schedules directly into structured views with full history preserved.",
  },
  {
    q: "How does the AI workflow assistant protect our data?",
    a: "All workspace data is encrypted in transit and at rest, scoped strictly to your organization, and never used to train external models.",
  },
  {
    q: "Can we switch between monthly and annual billing anytime?",
    a: "Yes. Upgrade, downgrade, or adjust seat counts directly from workspace settings with automatic prorated billing.",
  },
  {
    q: "Do all plans include custom permissions and audit logs?",
    a: "Role-based access controls are included on Pro, while Enterprise adds SSO, SAML, dedicated audit trails, and custom data residency.",
  },
  {
    q: "Is there a live sandbox or guided demo available?",
    a: "Every workspace includes an interactive demo environment so stakeholders can test automations before rolling out to the whole company.",
  },
  {
    q: "What kind of customer support is included?",
    a: "Pro includes priority email and in-app chat support, and Enterprise teams receive a dedicated onboarding specialist and 24/7 SLA.",
  },
];

export function SkylineSaasLanding({
  basePath = "/templates/skyline-saas/preview",
}: SkylineSaasLandingProps) {
  const [activeAiCard, setActiveAiCard] = useState(1);
  const [activeCategory, setActiveCategory] =
    useState<(typeof INTEGRATION_CATEGORIES)[number]>("All");
  const [annualBilling, setAnnualBilling] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [autoSyncEnabled, setAutoSyncEnabled] = useState(true);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const linkTo = (sub: string) =>
    basePath ? `${basePath}${sub ? `/${sub}` : ""}` : `/${sub}`;

  return (
    <div
      style={{ ["--accent" as string]: "#1870ff" }}
      className="@container w-full bg-white dark:bg-[#050811] text-slate-900 dark:text-slate-100 selection:bg-[#1870ff] selection:text-white [&_*::selection]:bg-[#1870ff] [&_*::selection]:text-white transition-colors"
    >
      {/* =====================================================================
          SECTION 1: ATMOSPHERIC SKY-BLUE CLOUD HERO + FLOATING GLASS NAVBAR
         ===================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0b63f6] via-[#2b87ff] to-white dark:from-[#04143d] dark:via-[#0b2c78] dark:to-[#050811] pb-20 @3xl:pb-28">
        {/* Bespoke atmospheric sky-blue to white clouds backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-bottom bg-no-repeat opacity-95 dark:opacity-35"
          style={{
            backgroundImage: "url(/images/templates/skyline-saas/hero-clouds.jpg)",
          }}
        />
        {/* Soft legibility tint behind the left hero copy in light mode only (no glow in dark mode) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_44%,rgba(11,99,246,0.52),transparent_62%)] dark:hidden"
        />
        {/* Smooth bottom fade into pure #ffffff / #050811 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/80 to-transparent dark:from-[#050811] dark:via-[#050811]/85 dark:to-transparent"
        />

        {/* Navbar */}
        <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 @2xl:px-8 pt-5 pb-4">
          <Link
            href={linkTo("")}
            className="inline-flex items-center gap-2 text-white font-semibold tracking-[-0.025em]"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#1870ff] shadow-sm">
              <Layers className="h-4 w-4" />
            </span>
            <span className="text-[15px]">Workspace</span>
          </Link>

          <nav
            aria-label="Template navigation"
            className="hidden @3xl:flex items-center gap-6 rounded-full border border-white/25 bg-white/15 px-6 py-2 text-xs font-medium text-white/95 backdrop-blur-md"
          >
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <Link href={linkTo("how-it-works")} className="transition hover:text-white">
              How It Works
            </Link>
            <a href="#integrations" className="transition hover:text-white">
              Integrations
            </a>
            <a href="#pricing" className="transition hover:text-white">
              Pricing
            </a>
            <Link href={linkTo("docs")} className="transition hover:text-white">
              Docs
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle
              start="bottom-up"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25 cursor-pointer"
            />
            <Link
              href={linkTo("app")}
              className="rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:bg-blue-50"
            >
              Get Started
            </Link>
            <Link
              href={linkTo("demo")}
              className="hidden @xl:inline-flex rounded-lg border border-white/30 bg-white/12 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Book Demo
            </Link>
          </div>
        </header>

        {/* Hero Split Grid */}
        <div className="relative z-10 mx-auto max-w-6xl px-5 @2xl:px-8 pt-10 @3xl:pt-14">
          <div className="grid grid-cols-1 @4xl:grid-cols-12 items-start gap-10 @4xl:gap-8">
            {/* Left Copy */}
            <div className="@4xl:col-span-5 pt-2 @4xl:pt-6">
              <h1 className="text-4xl @2xl:text-5xl @4xl:text-[3.15rem] font-medium tracking-[-0.035em] leading-[1.08] text-white drop-shadow-[0_2px_18px_rgba(9,63,173,0.22)]">
                From Chaos to
                <br />
                <span className="whitespace-nowrap">
                  Control{" "}
                  <span className="italic font-normal [font-family:var(--font-instrument-serif),Georgia,serif] tracking-[-0.01em]">
                    One Platform
                  </span>
                </span>
                <br />
                for Everything
              </h1>

              <p className="mt-5 max-w-md text-sm @2xl:text-[15px] leading-relaxed text-white/95 drop-shadow-[0_1px_12px_rgba(9,63,173,0.32)]">
                Unify projects, automate repetitive handoffs, and keep every team aligned from
                planning to launch in one calm, fast workspace.
              </p>

              <div className="mt-8 flex flex-col @xl:flex-row @xl:flex-wrap items-stretch @xl:items-center gap-3.5">
                <Link
                  href={linkTo("app")}
                  className="inline-flex w-full @xl:w-auto items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_10px_25px_rgba(9,63,173,0.18)] transition hover:bg-blue-50"
                >
                  <span>Start Free Trial</span>
                </Link>
                <Link
                  href={linkTo("demo")}
                  className="inline-flex w-full @xl:w-auto items-center justify-center gap-2 rounded-xl border border-white/35 bg-[#1268f6]/75 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-[#0c56d4]"
                >
                  <span>Watch Demo</span>
                </Link>
              </div>
            </div>

            {/* Right Interactive SaaS App Window Mockup */}
            <div className="@4xl:col-span-7">
              <div className="rounded-2xl border border-white/80 dark:border-white/15 bg-white/95 dark:bg-[#0b1120]/95 p-1.5 shadow-[0_30px_75px_-18px_rgba(11,56,145,0.28)] dark:shadow-[0_30px_80px_-18px_rgba(0,0,0,0.75)] backdrop-blur-md">
                <div className="grid grid-cols-1 @2xl:grid-cols-12 overflow-hidden rounded-xl border border-[#e6eef9] dark:border-white/10 bg-white dark:bg-[#0b1120]">
                  {/* App Sidebar */}
                  <div className="hidden @2xl:flex @2xl:col-span-4 flex-col justify-between border-r border-[#eef3fb] dark:border-white/10 bg-[#fbfdff] dark:bg-[#080d1a] p-3.5">
                    <div>
                      <div className="flex items-center justify-between pb-3 border-b border-[#eef3fb] dark:border-white/10">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-white">
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#1870ff] text-white">
                            <Layers className="h-3 w-3" />
                          </span>
                          Workspace
                        </span>
                        <span className="rounded bg-slate-100 dark:bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-slate-500 dark:text-slate-300">
                          ⌘K
                        </span>
                      </div>

                      <div className="mt-3 flex items-center gap-1.5 rounded-md border border-[#e7eef8] dark:border-white/10 bg-white dark:bg-[#0e1629] px-2 py-1.5 text-[11px] text-slate-400">
                        <Search className="h-3 w-3" />
                        <span>Search...</span>
                      </div>

                      <ul className="mt-3 space-y-0.5 text-[11px]">
                        {[
                          { label: "Overview", icon: Home, active: true },
                          { label: "Projects", icon: FolderKanban },
                          { label: "Analytics", icon: BarChart3 },
                          { label: "Schedule", icon: Calendar },
                          { label: "Automations", icon: Workflow },
                          { label: "Notifications", icon: Bell },
                          { label: "Team", icon: Users },
                          { label: "Settings", icon: Settings },
                        ].map((nav) => {
                          const Icon = nav.icon;
                          return (
                            <li
                              key={nav.label}
                              className={`flex items-center gap-2 rounded-md px-2 py-1.5 font-medium ${
                                nav.active
                                  ? "bg-[#eaf2ff] dark:bg-[#1870ff]/20 text-[#1870ff] dark:text-[#60a5fa]"
                                  : "text-slate-600 dark:text-slate-400"
                              }`}
                            >
                              <Icon className="h-3.5 w-3.5" />
                              <span>{nav.label}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div className="mt-4 border-t border-[#eef3fb] dark:border-white/10 pt-2.5 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
                      <span>Pro Workspace</span>
                      <span className="text-[#1870ff] dark:text-[#60a5fa] font-medium">Live</span>
                    </div>
                  </div>

                  {/* App Main Panel */}
                  <div className="@2xl:col-span-8 p-4 space-y-4">
                    <div className="flex items-center justify-between border-b border-[#eef3fb] dark:border-white/10 pb-2.5">
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">Overview</p>
                        <p className="text-[10px] text-slate-400">
                          Updated moments ago
                        </p>
                      </div>
                      <Link
                        href={linkTo("app")}
                        className="rounded-md bg-[#eaf2ff] dark:bg-[#1870ff]/20 px-2.5 py-1 text-[10px] font-semibold text-[#1870ff] dark:text-[#60a5fa] hover:bg-[#dcebff] dark:hover:bg-[#1870ff]/30"
                      >
                        Open Live Shell ↗
                      </Link>
                    </div>

                    {/* Revenue / Output Grouped Bar Chart */}
                    <div className="rounded-xl border border-[#eef3fb] dark:border-white/10 bg-[#fbfdff] dark:bg-[#0e1629] p-3.5">
                      <div className="flex items-baseline justify-between">
                        <div>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400">Monthly Output</p>
                          <p className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white tabular-nums">
                            $48,290
                          </p>
                        </div>
                        <span className="rounded-full bg-emerald-50 dark:bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
                          +18.4%
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-4 items-end gap-3 h-28 px-2">
                        {[
                          { label: "Q1", a: 54, b: 38 },
                          { label: "Q2", a: 74, b: 48 },
                          { label: "Q3", a: 94, b: 68 },
                          { label: "Q4", a: 80, b: 44 },
                        ].map((group) => (
                          <div key={group.label} className="flex flex-col items-center gap-1.5 h-full justify-end">
                            <div className="flex items-end gap-1.5 h-22 w-full justify-center">
                              <div
                                style={{ height: `${group.a}%` }}
                                className="w-3.5 rounded-t bg-gradient-to-t from-[#9ec2ff] to-[#1870ff]"
                              />
                              <div
                                style={{ height: `${group.b}%` }}
                                className="w-3.5 rounded-t bg-[#dbe8ff] dark:bg-white/15"
                              />
                            </div>
                            <span className="text-[9px] text-slate-400">{group.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Two Mini KPI Tiles */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl border border-[#eef3fb] dark:border-white/10 dark:bg-[#0e1629] p-3">
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">Active Projects</p>
                        <p className="mt-1 text-base font-semibold text-slate-950 dark:text-white tabular-nums">
                          24
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#eef3fb] dark:border-white/10 dark:bg-[#0e1629] p-3">
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">On-Time Delivery</p>
                        <p className="mt-1 text-base font-semibold text-slate-950 dark:text-white tabular-nums">
                          94.2%
                        </p>
                      </div>
                    </div>

                    {/* Mini Recent Table */}
                    <div className="rounded-xl border border-[#eef3fb] dark:border-white/10 overflow-hidden text-[10px]">
                      <div className="grid grid-cols-3 bg-[#f8faff] dark:bg-[#0e1629] px-3 py-1.5 font-medium text-slate-500 dark:text-slate-400">
                        <span>Deliverable</span>
                        <span>Status</span>
                        <span className="text-right">Progress</span>
                      </div>
                      {[
                        { name: "Launch Ops", status: "Active", pct: "84%" },
                        { name: "Q4 Billing", status: "Done", pct: "100%" },
                      ].map((row) => (
                        <div
                          key={row.name}
                          className="grid grid-cols-3 border-t border-[#eef3fb] dark:border-white/10 px-3 py-2 text-slate-700 dark:text-slate-300"
                        >
                          <span className="font-medium text-slate-900 dark:text-white">{row.name}</span>
                          <span className="text-[#1870ff] dark:text-[#60a5fa] font-medium">{row.status}</span>
                          <span className="text-right font-mono tabular-nums">{row.pct}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: TRUSTED TEAMS LOGO STRIP
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-5 @2xl:px-8 py-10">
        <p className="text-center font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400">
          Trusted by fast-moving product teams everywhere
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-slate-500 dark:text-slate-400">
          {TRUST_LOGOS.map(({ name, icon: Icon }) => (
            <div
              key={name}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-tight text-slate-500/90 dark:text-slate-400"
            >
              <Icon className="h-4 w-4 text-slate-400 dark:text-slate-500" />
              <span>{name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: 4-CARD AI WORKFLOW SHOWCASE
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-5 @2xl:px-8 py-16 @3xl:py-20">
        <div className="flex flex-col @3xl:flex-row @3xl:items-end justify-between gap-6">
          <div className="max-w-md">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#1870ff] dark:text-[#60a5fa]">
              AI-Native Engine
            </span>
            <h2 className="mt-2 text-3xl @3xl:text-4xl font-semibold tracking-[-0.03em] leading-[1.12] text-slate-950 dark:text-white">
              Smarter Way to Manage Work Powered by AI
            </h2>
          </div>
          <p className="max-w-sm text-xs @2xl:text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            Replace scattered tabs and manual status meetings with intelligent automations that
            adapt to how your team ships.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 @xl:grid-cols-2 @4xl:grid-cols-4 gap-5">
          {AI_CARDS.map((card, idx) => {
            const Icon = card.icon;
            const isActive = idx === activeAiCard;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveAiCard(idx)}
                className={`group text-left rounded-2xl p-6 transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[225px] ${
                  isActive
                    ? "bg-gradient-to-br from-[#2b82ff] to-[#0d57eb] text-white -translate-y-0.5"
                    : "border border-[#e5edf8] dark:border-white/10 bg-[#f5f8ff] dark:bg-[#0b1120] text-slate-900 dark:text-white hover:border-[#c8dcfb] dark:hover:border-white/20 hover:bg-[#eef4ff] dark:hover:bg-[#10192e]"
                }`}
              >
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${
                    isActive
                      ? "bg-white text-[#1870ff] shadow-sm"
                      : "bg-white dark:bg-[#131d33] text-slate-700 dark:text-slate-200 border border-[#e5edf8] dark:border-white/10"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>

                <div className="mt-10">
                  <h3 className="text-[15px] font-semibold tracking-[-0.015em]">
                    {card.title}
                  </h3>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isActive ? "text-white/85" : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {card.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: 5-CARD PRODUCTIVITY BENTO GRID
         ===================================================================== */}
      <section id="features" className="mx-auto max-w-6xl px-5 @2xl:px-8 py-16 @3xl:py-20">
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-flex rounded-full border border-[#d9e7ff] dark:border-[#1870ff]/35 bg-[#f0f6ff] dark:bg-[#1870ff]/15 px-3 py-1 text-[11px] font-medium text-[#1870ff] dark:text-[#60a5fa]">
            Features
          </span>
          <h2 className="mt-3 text-3xl @3xl:text-4xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white">
            Features To Boost Your Productivity
          </h2>
          <p className="mt-3 text-xs @2xl:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Built-in controls, visual timelines, and zero-code workflows designed to remove
            friction at every step.
          </p>
        </div>

        {/* Row 1: 2 Wide Bento Cards */}
        <div className="mt-12 grid grid-cols-1 @3xl:grid-cols-2 gap-6">
          {/* Card A: Live Control & Visibility Table */}
          <div className="rounded-3xl border border-[#e5edf8] dark:border-white/10 bg-[#f5f8ff] dark:bg-[#0b1120] p-6 flex flex-col justify-between gap-6">
            <div className="rounded-2xl border border-[#e5edf8] dark:border-white/10 bg-white dark:bg-[#080d1a] p-4 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)]">
              <div className="flex items-center justify-between pb-3 border-b border-[#eef3fb] dark:border-white/10">
                <span className="text-xs font-semibold text-slate-900 dark:text-white">Active Workflows</span>
                <span className="text-[10px] font-medium text-[#1870ff] dark:text-[#60a5fa]">Auto-sync</span>
              </div>
              <div className="divide-y divide-[#eef3fb] dark:divide-white/10 text-[11px]">
                {[
                  { task: "Design QA", owner: "Elena", status: "Active" },
                  { task: "Release Notes", owner: "Marcus", status: "Queued" },
                ].map((r) => (
                  <div key={r.task} className="flex items-center justify-between py-2.5">
                    <span className="font-medium text-slate-900 dark:text-white">{r.task}</span>
                    <span className="text-slate-500 dark:text-slate-400">{r.owner}</span>
                    <span className="rounded-full bg-[#eaf2ff] dark:bg-[#1870ff]/20 px-2 py-0.5 text-[10px] font-medium text-[#1870ff] dark:text-[#60a5fa]">
                      {r.status}
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-3">
                  <span className="font-medium text-slate-700 dark:text-slate-300">Live Status Broadcast</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={autoSyncEnabled}
                    onClick={() => setAutoSyncEnabled((v) => !v)}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition cursor-pointer ${
                      autoSyncEnabled ? "bg-[#1870ff]" : "bg-slate-300 dark:bg-slate-700"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition ${
                        autoSyncEnabled ? "translate-x-4.5" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                Live Control &amp; Visibility
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Monitor every milestone, toggle automations on the fly, and keep stakeholders
                informed without manual check-ins.
              </p>
            </div>
          </div>

          {/* Card B: Visual Timeline Planning */}
          <div className="rounded-3xl border border-[#e5edf8] dark:border-white/10 bg-[#f5f8ff] dark:bg-[#0b1120] p-6 flex flex-col justify-between gap-6">
            <div className="rounded-2xl border border-[#e5edf8] dark:border-white/10 bg-white dark:bg-[#080d1a] p-5 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)] space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1870ff] px-2.5 py-1 text-[10px] font-medium text-white">
                  <Clock className="h-3 w-3" />
                  Sprint 14
                </span>
                <span className="text-[10px] font-mono text-slate-400">Mon → Fri</span>
              </div>

              <div className="space-y-3">
                {[
                  { label: "Architecture Spec", left: "4%", width: "52%", tone: "bg-[#dbe8ff] dark:bg-[#1870ff]/25 text-[#0b57eb] dark:text-[#93c5fd]" },
                  { label: "UI Polish & QA", left: "28%", width: "58%", tone: "bg-[#1870ff] text-white" },
                  { label: "Production Rollout", left: "58%", width: "38%", tone: "bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200" },
                ].map((bar) => (
                  <div key={bar.label} className="relative h-7 rounded-lg bg-[#f6f9fe] dark:bg-[#0e1629]">
                    <div
                      style={{ left: bar.left, width: bar.width }}
                      className={`absolute top-0.5 bottom-0.5 rounded-md px-2.5 flex items-center text-[10px] font-medium ${bar.tone}`}
                    >
                      <span className="truncate">{bar.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                Visual Timeline Planning
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Map dependencies across teams with drag-free schedule bars that automatically
                rebalance when dates shift.
              </p>
            </div>
          </div>
        </div>

        {/* Row 2: 3 Compact Bento Cards */}
        <div className="mt-6 grid grid-cols-1 @3xl:grid-cols-3 gap-6">
          {/* Card C: Global Team & Multi-Currency */}
          <div className="rounded-3xl border border-[#e5edf8] dark:border-white/10 bg-[#f5f8ff] dark:bg-[#0b1120] p-6 flex flex-col justify-between gap-6">
            <div className="flex flex-col items-center justify-center py-3">
              <div className="w-full max-w-[220px] rounded-xl border border-[#e5edf8] dark:border-white/10 bg-white dark:bg-[#080d1a] p-3 shadow-sm space-y-2 text-[11px]">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-700 dark:text-slate-300">USD Budget</span>
                  <span className="font-mono font-semibold text-slate-950 dark:text-white">$12,400</span>
                </div>
                <div className="flex items-center justify-between border-t border-[#f0f4fa] dark:border-white/10 pt-2">
                  <span className="font-medium text-slate-700 dark:text-slate-300">EUR Reserve</span>
                  <span className="font-mono font-semibold text-slate-950 dark:text-white">€9,850</span>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2">
                {["US", "EU", "UK", "JP", "CA"].map((code, i) => (
                  <span
                    key={code}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-bold shadow-sm ${
                      i === 2
                        ? "h-10 w-10 bg-[#1870ff] text-white"
                        : "bg-white dark:bg-[#131d33] text-slate-700 dark:text-slate-200 border border-[#e5edf8] dark:border-white/10"
                    }`}
                  >
                    {code}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                Global Team Ready
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Multi-timezone schedules and localized budgets keep distributed teams in sync.
              </p>
            </div>
          </div>

          {/* Card D: Instant Approvals */}
          <div className="rounded-3xl border border-[#e5edf8] dark:border-white/10 bg-[#f5f8ff] dark:bg-[#0b1120] p-6 flex flex-col justify-between gap-6">
            <div className="flex flex-col items-center justify-center py-3">
              <div className="relative w-full max-w-[230px]">
                <div className="rounded-xl border border-[#e5edf8] dark:border-white/10 bg-white dark:bg-[#080d1a] p-3.5 shadow-sm">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-900 dark:text-white">Design Sign-off</span>
                    <span className="rounded bg-emerald-50 dark:bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
                      Approved
                    </span>
                  </div>
                  <p className="mt-1.5 text-[10px] text-slate-500 dark:text-slate-400">
                    All 4 checklist items verified by Engineering &amp; Product.
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-center gap-2">
                  <span className="rounded-md bg-[#1870ff] px-2.5 py-1 text-[10px] font-medium text-white">
                    Approve
                  </span>
                  <span className="rounded-md border border-[#dde7f7] dark:border-white/15 bg-white dark:bg-[#131d33] px-2.5 py-1 text-[10px] font-medium text-slate-600 dark:text-slate-200">
                    Request Edit
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                Instant Approvals
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Route sign-offs with clear context and one-click decisions—no buried email threads.
              </p>
            </div>
          </div>

          {/* Card E: No-Code Automations */}
          <div className="rounded-3xl border border-[#e5edf8] dark:border-white/10 bg-[#f5f8ff] dark:bg-[#0b1120] p-6 flex flex-col justify-between gap-6">
            <div className="flex flex-col items-center justify-center py-3 gap-4">
              <div className="flex items-center gap-3">
                {[
                  { bg: "#6366f1", icon: Cpu },
                  { bg: "#0ea5e9", icon: Workflow },
                  { bg: "#f97316", icon: Zap },
                ].map(({ bg, icon: Icon }, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span
                      style={{ backgroundColor: bg }}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-sm"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    {i < 2 && <span className="h-0.5 w-4 bg-[#cddcf2] dark:bg-white/15" />}
                  </div>
                ))}
              </div>
              <span className="rounded-lg bg-[#1870ff] px-3.5 py-1.5 text-[11px] font-medium text-white">
                Deploy Automation
              </span>
            </div>

            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-slate-950 dark:text-white">
                No-Code Automations
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Chain triggers and actions across your stack visually in seconds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: INTEGRATIONS HUB
         ===================================================================== */}
      <section id="integrations" className="mx-auto max-w-6xl px-5 @2xl:px-8 py-16 @3xl:py-20">
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-flex rounded-full border border-[#d9e7ff] dark:border-[#1870ff]/35 bg-[#f0f6ff] dark:bg-[#1870ff]/15 px-3 py-1 text-[11px] font-medium text-[#1870ff] dark:text-[#60a5fa]">
            Integrations
          </span>
          <h2 className="mt-3 text-3xl @3xl:text-4xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white">
            Connect with your existing tools
          </h2>
          <p className="mt-3 text-xs @2xl:text-sm text-slate-500 dark:text-slate-400">
            Two-way native connectors keep data fresh across chat, docs, finance, and engineering.
          </p>
        </div>

        {/* Category Filter Pill Bar (horizontally scrollable on mobile with hidden scrollbar) */}
        <div className="mt-8 flex flex-nowrap items-center justify-start @2xl:justify-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-2xl border border-[#e5edf8] dark:border-white/10 bg-[#f8faff] dark:bg-[#0b1120] p-1.5 max-w-2xl mx-auto">
          {INTEGRATION_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                  active
                    ? "bg-[#1870ff] text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Symmetrical Connector Hub Diagram with Soft Tracks */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 @3xl:gap-4">
          <div className="flex items-center gap-3 @3xl:gap-4 rounded-2xl border border-[#e5edf8] dark:border-white/10 bg-[#f8faff]/90 dark:bg-[#0b1120] px-4 py-3">
            {LEFT_CONNECTORS.map(({ label, bg, category, icon: Icon }) => {
              const highlighted =
                activeCategory === "All" || activeCategory === category;
              return (
                <div
                  key={label}
                  title={label}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border border-[#e5edf8] dark:border-white/10 bg-white dark:bg-[#0e1629] shadow-sm transition-all ${
                    highlighted ? "opacity-100 scale-100" : "opacity-35 scale-95"
                  }`}
                >
                  <span
                    style={{ backgroundColor: bg }}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-white"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                </div>
              );
            })}
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 44 24"
            className="hidden @3xl:block h-6 w-11 text-[#b9d0f6] dark:text-white/20"
            fill="none"
          >
            <path d="M0 12 H44" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>

          {/* Center Hub */}
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2b82ff] to-[#0b57eb] text-white border border-white/15">
            <Layers className="h-7 w-7" />
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 44 24"
            className="hidden @3xl:block h-6 w-11 text-[#b9d0f6] dark:text-white/20"
            fill="none"
          >
            <path d="M0 12 H44" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>

          <div className="flex items-center gap-3 @3xl:gap-4 rounded-2xl border border-[#e5edf8] dark:border-white/10 bg-[#f8faff]/90 dark:bg-[#0b1120] px-4 py-3">
            {RIGHT_CONNECTORS.map(({ label, bg, category, icon: Icon }) => {
              const highlighted =
                activeCategory === "All" || activeCategory === category;
              return (
                <div
                  key={label}
                  title={label}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border border-[#e5edf8] dark:border-white/10 bg-white dark:bg-[#0e1629] shadow-sm transition-all ${
                    highlighted ? "opacity-100 scale-100" : "opacity-35 scale-95"
                  }`}
                >
                  <span
                    style={{ backgroundColor: bg }}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-white"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: PRICING PLANS
         ===================================================================== */}
      <section id="pricing" className="mx-auto max-w-5xl px-5 @2xl:px-8 py-16 @3xl:py-20">
        <div className="text-center max-w-lg mx-auto">
          <span className="inline-flex rounded-full border border-[#d9e7ff] dark:border-[#1870ff]/35 bg-[#f0f6ff] dark:bg-[#1870ff]/15 px-3 py-1 text-[11px] font-medium text-[#1870ff] dark:text-[#60a5fa]">
            Pricing
          </span>
          <h2 className="mt-3 text-3xl @3xl:text-4xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white">
            Pricing plans
          </h2>
          <p className="mt-2.5 text-xs @2xl:text-sm text-slate-500 dark:text-slate-400">
            Simple, predictable pricing built to scale with your team.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="mt-6 inline-flex items-center rounded-full border border-[#e5edf8] dark:border-white/10 bg-[#f5f8ff] dark:bg-[#0b1120] p-1 text-xs font-medium">
            <button
              type="button"
              onClick={() => setAnnualBilling(false)}
              className={`rounded-full px-4 py-1.5 transition cursor-pointer ${
                !annualBilling
                  ? "bg-[#1870ff] text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnualBilling(true)}
              className={`rounded-full px-4 py-1.5 transition cursor-pointer ${
                annualBilling
                  ? "bg-[#1870ff] text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              Annual
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 @3xl:grid-cols-2 gap-6">
          {/* Pro Plan (Clean two-tone card, no blue shadow) */}
          <div className="relative overflow-hidden rounded-3xl border border-[#b8d4ff] dark:border-[#1870ff]/45 bg-white dark:bg-[#0b1120] flex flex-col justify-between">
            <div className="relative p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1870ff] text-white">
                  <Sparkles className="h-4 w-4" />
                </span>
                <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Pro Plan</h3>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Everything growing teams need to automate workflows and ship faster.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href={linkTo("app")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1870ff] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0b57eb]"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white tabular-nums">
                    ${annualBilling ? 24 : 29}
                  </span>
                  <span className="text-xs text-slate-400">/mo</span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#e8f0fc] dark:border-white/10 bg-[#f5f9ff] dark:bg-[#080d1a] px-7 py-6">
              <ul className="grid grid-cols-2 gap-3 text-xs text-slate-600 dark:text-slate-300">
                {[
                  "Unlimited workflows",
                  "AI assistant included",
                  "Real-time analytics",
                  "50+ native connectors",
                  "Role permissions",
                  "Priority chat support",
                ].map((feat) => (
                  <li key={feat} className="flex items-center gap-2">
                    <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1870ff] text-white">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Enterprise Plan (Clean two-tone card) */}
          <div className="overflow-hidden rounded-3xl border border-[#e5edf8] dark:border-white/10 bg-white dark:bg-[#0b1120] flex flex-col justify-between">
            <div className="p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#eaf2ff] dark:bg-[#1870ff]/20 text-[#1870ff] dark:text-[#60a5fa]">
                  <Shield className="h-4 w-4" />
                </span>
                <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Enterprise</h3>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Custom governance, dedicated onboarding, and tailored SLAs for large orgs.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href={linkTo("demo")}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#d5e3f8] dark:border-white/15 bg-white dark:bg-[#131d33] px-5 py-2.5 text-xs font-semibold text-slate-900 dark:text-white transition hover:bg-[#f5f8ff] dark:hover:bg-[#1a2744]"
                >
                  <span>Contact Sales</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#1870ff] dark:text-[#60a5fa]" />
                </Link>
                <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Custom</span>
              </div>
            </div>

            <div className="border-t border-[#eef3fb] dark:border-white/10 bg-[#f7faff] dark:bg-[#080d1a] px-7 py-6">
              <ul className="grid grid-cols-2 gap-3 text-xs text-slate-600 dark:text-slate-300">
                {[
                  "SSO & SAML 2.0",
                  "Dedicated SLA",
                  "Audit log exports",
                  "Custom data residency",
                  "Dedicated CSM",
                  "Volume seat discounts",
                ].map((feat) => (
                  <li key={feat} className="flex items-center gap-2">
                    <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1870ff] text-white">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: 3-COLUMN ASYMMETRIC TESTIMONIALS MASONRY
         ===================================================================== */}
      <section className="mx-auto max-w-6xl px-5 @2xl:px-8 py-16 @3xl:py-20">
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-flex rounded-full border border-[#d9e7ff] dark:border-[#1870ff]/35 bg-[#f0f6ff] dark:bg-[#1870ff]/15 px-3 py-1 text-[11px] font-medium text-[#1870ff] dark:text-[#60a5fa]">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl @3xl:text-4xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white">
            Trusted by teams worldwide
          </h2>
          <p className="mt-2.5 text-xs @2xl:text-sm text-slate-500 dark:text-slate-400">
            Hear how high-velocity teams cut status overhead and deliver on schedule.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 @3xl:grid-cols-3 gap-5 items-stretch">
          {/* Column 1: Jet-Black Card + Light/Dark Card */}
          <div className="flex flex-col gap-5">
            <div className="rounded-2xl bg-[#0b0d12] dark:border dark:border-white/12 p-6 text-white flex-1 flex flex-col justify-between shadow-lg">
              <div>
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate-200">
                  &ldquo;We replaced four disconnected tools in one afternoon. Our weekly release
                  prep dropped from three hours to fifteen minutes, and every stakeholder finally
                  sees the same live truth.&rdquo;
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-xs font-semibold">
                  ER
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">Elena Rostova</p>
                  <p className="text-[11px] text-slate-400">VP of Operations</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e5edf8] dark:border-white/10 bg-[#f8faff] dark:bg-[#0b1120] p-5">
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                &ldquo;Onboarding new teammates used to take a full week. Now every runbook and
                approval flow lives right inside the workspace.&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#dbe8ff] dark:bg-[#1870ff]/20 text-[10px] font-semibold text-[#1870ff] dark:text-[#60a5fa]">
                  MT
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">Marcus Thorne</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Engineering Lead</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Tall Center Portrait Showcase Card */}
          <div className="rounded-2xl border border-[#e5edf8] dark:border-white/10 bg-white dark:bg-[#0b1120] p-6 flex flex-col justify-between overflow-hidden shadow-[0_12px_32px_-16px_rgba(15,23,42,0.08)]">
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              &ldquo;The cleanest operating system we have ever rolled out. Our designers,
              engineers, and finance leads actually enjoy opening it every morning.&rdquo;
            </p>

            <div className="my-4 flex justify-center">
              <img
                src="/images/templates/skyline-saas/testimonial-lead.jpg"
                alt="Portrait of a team lead"
                className="h-64 w-64 rounded-2xl object-cover object-top mix-blend-multiply dark:mix-blend-normal [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)]"
              />
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-950 dark:text-white">Daniel Mercer</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Head of Product Delivery</p>
            </div>
          </div>

          {/* Column 3: Light/Dark Card + Vibrant Cobalt Blue Gradient Card */}
          <div className="flex flex-col gap-5">
            <div className="rounded-2xl border border-[#e5edf8] dark:border-white/10 bg-[#f8faff] dark:bg-[#0b1120] p-5">
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                &ldquo;Automated summaries alone saved our leadership team over ten hours every
                single week.&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#dbe8ff] dark:bg-[#1870ff]/20 text-[10px] font-semibold text-[#1870ff] dark:text-[#60a5fa]">
                  PK
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">Priya Kapoor</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Director of Strategy</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#237bff] to-[#0a51e2] p-6 text-white flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-white">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-white/90">
                  &ldquo;Having live KPIs, approvals, and zero-code automations under one roof
                  transformed how fast we move from idea to production.&rdquo;
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-xs font-semibold">
                  DL
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">David Lin</p>
                  <p className="text-[11px] text-white/80">Chief Operating Officer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: FAQ SPLIT SECTION
         ===================================================================== */}
      <section id="faq" className="mx-auto max-w-6xl px-5 @2xl:px-8 py-16 @3xl:py-20">
        <div className="text-center max-w-lg mx-auto">
          <span className="inline-flex rounded-full border border-[#d9e7ff] dark:border-[#1870ff]/35 bg-[#f0f6ff] dark:bg-[#1870ff]/15 px-3 py-1 text-[11px] font-medium text-[#1870ff] dark:text-[#60a5fa]">
            FAQ
          </span>
          <h2 className="mt-3 text-3xl @3xl:text-4xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white">
            Your questions answered
          </h2>
          <p className="mt-2.5 text-xs @2xl:text-sm text-slate-500 dark:text-slate-400">
            Everything you need to know about setup, security, and plans.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 @3xl:grid-cols-12 gap-6 items-stretch">
          {/* Left Cobalt Support Card */}
          <div className="@3xl:col-span-4 relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0057ff] via-[#3d74ff] to-[#97b1ff] p-8 text-center text-white flex flex-col justify-between min-h-[380px]">
            {/* Subtle top-right botanical/leaf accent */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="pointer-events-none absolute -top-3 -right-3 h-32 w-32 opacity-30"
              fill="none"
            >
              <path
                d="M118 22C94 26 78 39 68 56c18-1 36-11 50-34Z"
                fill="white"
                fillOpacity="0.28"
              />
              <path
                d="M116 40C96 54 90 73 94 94c15-12 24-31 22-54Z"
                fill="white"
                fillOpacity="0.22"
              />
              <path
                d="M118 14C96 14 78 18 62 28c16 8 36 4 56-14Z"
                fill="white"
                fillOpacity="0.18"
              />
              <path
                d="M118 16C98 30 88 52 88 86"
                stroke="white"
                strokeOpacity="0.55"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 my-auto py-4">
              {/* Double speech bubble icon with blue question mark */}
              <svg
                aria-hidden="true"
                viewBox="0 0 96 84"
                className="mx-auto h-20 w-24 drop-shadow-sm"
                fill="none"
              >
                {/* Back bubble */}
                <path
                  d="M58 24c14.36 0 26 9.85 26 22 0 5.02-1.99 9.65-5.34 13.35L81 71l-12.1-4.88A29.3 29.3 0 0 1 58 68c-14.36 0-26-9.85-26-22 0-1.1.1-2.18.28-3.23"
                  fill="#ffffff"
                  fillOpacity="0.95"
                />
                {/* Subtle shadow separation between bubbles */}
                <circle cx="38" cy="34" r="24" fill="#2f6bff" />
                {/* Front bubble */}
                <path
                  d="M36 10c14.36 0 26 10.3 26 23 0 12.7-11.64 23-26 23a28.4 28.4 0 0 1-10.76-2.08L13 59l2.48-11.42C11.98 43.76 10 38.62 10 33c0-12.7 11.64-23 26-23Z"
                  fill="#ffffff"
                />
                {/* Bold blue question mark */}
                <path
                  d="M29.4 26.8c.35-3.65 3.1-5.8 6.85-5.8 3.9 0 6.7 2.2 6.7 5.55 0 2.65-1.45 4.25-3.8 5.55-1.95 1.08-2.55 1.85-2.55 3.45v.8h-3.95v-1.2c0-2.45.8-3.85 3.15-5.2 1.75-1 2.75-1.85 2.75-3.3 0-1.5-1.1-2.45-2.5-2.45-1.65 0-2.65 1.05-2.85 2.6h-3.8Z"
                  fill="#1f63ff"
                />
                <circle cx="34.6" cy="41.4" r="2.55" fill="#1f63ff" />
              </svg>

              <h3 className="mt-5 text-[28px] leading-[1.12] font-semibold tracking-[-0.03em] text-white">
                Do you have more
                <br />
                questions?
              </h3>
              <p className="mt-3 mx-auto max-w-[26ch] text-xs leading-relaxed text-white/85">
                Have more questions? We&apos;re here to help with answers, guidance, and tips for
                your workspace needs.
              </p>
            </div>

            <Link
              href={linkTo("demo")}
              className="relative z-10 mt-6 inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-3.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-blue-50"
            >
              Email Us
            </Link>
          </div>

          {/* Right Smooth Accordion */}
          <div className="@3xl:col-span-8 rounded-2xl border border-[#e5edf8] dark:border-white/10 bg-[#f7f9fc] dark:bg-[#0b1120] divide-y divide-[#e5edf8] dark:divide-white/10">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="px-5 py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left text-xs @2xl:text-sm font-medium text-slate-900 dark:text-white cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#1870ff] dark:text-[#60a5fa]" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                      isOpen ? "grid-rows-[1fr] opacity-100 mt-2.5" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: FULL-WIDTH COBALT BOTTOM CTA WITH ARCHITECTURAL RETICLES
         ===================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0057ff] via-[#2677ff] to-[#7ba9ff] py-20 @3xl:py-24 text-center text-white">
        {/* Corner Bracket Reticles */}
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto max-w-3xl relative px-6 py-8"
        >
          <span className="absolute top-0 left-4 h-5 w-5 border-t border-l border-white/40 rounded-tl-md" />
          <span className="absolute top-0 right-4 h-5 w-5 border-t border-r border-white/40 rounded-tr-md" />
          <span className="absolute bottom-0 left-4 h-5 w-5 border-b border-l border-white/40 rounded-bl-md" />
          <span className="absolute bottom-0 right-4 h-5 w-5 border-b border-r border-white/40 rounded-br-md" />

          <span className="inline-flex rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1870ff]">
            Get Started Today
          </span>
          <h2 className="mt-4 text-3xl @2xl:text-4xl @3xl:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
            Start Managing Your Work
            <br />
            Faster &amp; Efficiently
          </h2>
          <p className="mt-4 max-w-md mx-auto text-xs @2xl:text-sm text-white/85">
            Launch your unified workspace in minutes—no credit card required for the 14-day trial.
          </p>
          <div className="mt-7 pointer-events-auto">
            <Link
              href={linkTo("app")}
              className="inline-flex items-center gap-2 rounded-xl bg-white/20 border border-white/35 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-[#0b57eb]"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10: CLEAN WHITE / DARK 4-COLUMN FOOTER
         ===================================================================== */}
      <footer className="border-t border-[#e5edf8] dark:border-white/10 bg-white dark:bg-[#050811] pt-14 pb-8">
        <div className="mx-auto max-w-6xl px-5 @2xl:px-8">
          <div className="grid grid-cols-1 @3xl:grid-cols-12 gap-10 pb-12 border-b border-[#eef3fb] dark:border-white/10">
            {/* Brand + Newsletter */}
            <div className="@3xl:col-span-4 space-y-4">
              <Link
                href={linkTo("")}
                className="inline-flex items-center gap-2 font-semibold tracking-[-0.025em] text-slate-950 dark:text-white"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#1870ff] text-white">
                  <Layers className="h-4 w-4" />
                </span>
                <span className="text-[15px]">Workspace</span>
              </Link>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 max-w-xs">
                One platform to plan, automate, and ship work across every team.
              </p>

              {/* 4 Rounded Community Icon Links */}
              <div className="flex items-center gap-2">
                {[
                  { label: "Community", icon: Globe },
                  { label: "Updates", icon: Bell },
                  { label: "Messages", icon: MessageSquare },
                  { label: "Contact", icon: Mail },
                ].map(({ label, icon: Icon }) => (
                  <a
                    key={label}
                    href="#faq"
                    aria-label={label}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#dce6f5] dark:border-white/12 bg-[#f5f8ff] dark:bg-[#0b1120] text-[#1870ff] dark:text-[#60a5fa] transition hover:bg-[#eaf2ff] dark:hover:bg-[#131d33]"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setSubscribed(true);
                }}
                className="flex items-center gap-2 pt-1 max-w-xs"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Newsletter email"
                  className="w-full rounded-lg border border-[#dce6f5] dark:border-white/12 bg-[#f8faff] dark:bg-[#0b1120] px-3 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#1870ff] focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-lg bg-[#1870ff] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#0b57eb] cursor-pointer"
                >
                  {subscribed ? "Joined" : "Subscribe"}
                </button>
              </form>
            </div>

            {/* 4 Link Columns */}
            <div className="@3xl:col-span-8 grid grid-cols-2 @xl:grid-cols-4 gap-8 text-xs">
              <div>
                <h3 className="font-semibold text-slate-950 dark:text-white">Product</h3>
                <ul className="mt-3 space-y-2.5 text-slate-500 dark:text-slate-400">
                  <li>
                    <a href="#features" className="hover:text-[#1870ff] dark:hover:text-[#60a5fa]">
                      Features
                    </a>
                  </li>
                  <li>
                    <Link href={linkTo("how-it-works")} className="hover:text-[#1870ff] dark:hover:text-[#60a5fa]">
                      How It Works
                    </Link>
                  </li>
                  <li>
                    <a href="#pricing" className="hover:text-[#1870ff] dark:hover:text-[#60a5fa]">
                      Pricing
                    </a>
                  </li>
                  <li>
                    <Link href={linkTo("app")} className="hover:text-[#1870ff] dark:hover:text-[#60a5fa]">
                      App Shell
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-slate-950 dark:text-white">Resources</h3>
                <ul className="mt-3 space-y-2.5 text-slate-500 dark:text-slate-400">
                  <li>
                    <Link href={linkTo("docs")} className="hover:text-[#1870ff] dark:hover:text-[#60a5fa]">
                      Documentation
                    </Link>
                  </li>
                  <li>
                    <Link href={linkTo("demo")} className="hover:text-[#1870ff] dark:hover:text-[#60a5fa]">
                      Interactive Demo
                    </Link>
                  </li>
                  <li>
                    <a href="#integrations" className="hover:text-[#1870ff] dark:hover:text-[#60a5fa]">
                      Integrations
                    </a>
                  </li>
                  <li>
                    <a href="#faq" className="hover:text-[#1870ff] dark:hover:text-[#60a5fa]">
                      Help Center
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-slate-950 dark:text-white">Company</h3>
                <ul className="mt-3 space-y-2.5 text-slate-500 dark:text-slate-400">
                  <li>About</li>
                  <li>Careers</li>
                  <li>Changelog</li>
                  <li>Security</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-slate-950 dark:text-white">Legal</h3>
                <ul className="mt-3 space-y-2.5 text-slate-500 dark:text-slate-400">
                  <li>Privacy Policy</li>
                  <li>Terms of Service</li>
                  <li>Cookie Policy</li>
                  <li>Status</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-[11px] text-slate-400 dark:text-slate-500">
            <p>© 2026 Workspace. All rights reserved.</p>
            <p>Built with locked design tokens &amp; zero dependencies.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
