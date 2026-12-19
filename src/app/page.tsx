import Link from "next/link";
import { ArrowUpRight, Link2, Server } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { LiquidGlassSearch } from "@/components/liquid-glass-search";
import { CatalogExplorer } from "@/components/catalog-explorer";
import { CATEGORIES, REGISTRY_ITEMS } from "@/lib/registry";

export default function HomePage() {
  const fullStackCount = REGISTRY_ITEMS.filter((i) => i.runtime === "fullstack").length;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero with Liquid Glass Search */}
        <section className="relative border-b border-[var(--line)] py-14 sm:py-20">
          {/* Subtle atmospheric backdrop behind the Liquid Glass Search so the glass bends light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-45"
            style={{
              background:
                "radial-gradient(60% 70% at 30% 10%, rgba(239, 138, 91, 0.22) 0%, transparent 70%), radial-gradient(50% 60% at 75% 25%, rgba(56, 189, 248, 0.14) 0%, transparent 70%)",
            }}
          />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
                Incepture Component &amp; Block Registry
              </p>
              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.045em] leading-[0.98] text-balance">
                Paste a link. Wire byte-identical UI.
              </h1>
              <p className="mt-5 max-w-2xl text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
                Every section on <code className="font-mono text-sm">ui.incepture.dev</code> has
                its own categorized URL (like{" "}
                <Link
                  href="/hero/aurora-fluted-hero"
                  className="font-mono text-sm text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
                >
                  /hero/aurora-fluted-hero
                </Link>
                ). Grab the link, paste it into your coding agent, and ship identical code and
                behavior in seconds.
              </p>
            </div>

            {/* Liquid Glass Search Bar */}
            <div className="space-y-3">
              <LiquidGlassSearch items={REGISTRY_ITEMS} />
              <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                Focus or hover the search field to bud category droplets · Press{" "}
                <kbd className="rounded border border-[var(--line)] px-1 py-0.5 text-[10px]">
                  ⌘K
                </kbd>{" "}
                anywhere to jump straight to a section
              </p>
            </div>

            {/* Category Directory Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 pt-2">
              {CATEGORIES.map((cat) => {
                const count = REGISTRY_ITEMS.filter(
                  (i) => i.categorySlug === cat.slug
                ).length;
                if (count === 0) return null;
                return (
                  <Link
                    key={cat.slug}
                    href={`/${cat.slug}`}
                    className="group flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] px-3.5 py-2.5 transition hover:border-[var(--line-strong)] hover:bg-[var(--surface)]"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[var(--ink)]">
                        {cat.label}
                      </p>
                      <p className="font-mono text-[10px] text-[var(--ink-muted)]">
                        /{cat.slug} · {count}
                      </p>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink)]" />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Preview-Only Catalog */}
        <CatalogExplorer items={REGISTRY_ITEMS} />

        {/* Agent Workflow & Architecture */}
        <section id="how-it-works" className="scroll-mt-20 py-14 sm:py-20 border-b border-[var(--line)]">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <span className="font-mono text-xs text-[var(--accent)]">
                02 // AGENT-FIRST WORKFLOW
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.035em]">
                Built for Humans and Coding Agents Alike
              </h2>
              <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed">
                Browse clean, distraction-free previews on the catalog and category pages. Click
                into any section for its dedicated URL with byte-identical source code, CLI
                command, and JSON manifest.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 border-t border-[var(--line)]">
              <div className="py-6 md:pr-8 md:border-r border-b md:border-b-0 border-[var(--line)]">
                <span className="font-mono text-xs text-[var(--ink-muted)]">01</span>
                <h3 className="mt-3 flex items-center gap-2 text-base font-semibold tracking-tight">
                  <Link2 className="h-4 w-4 text-[var(--accent)]" />
                  <span>Paste-a-link wiring</span>
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed">
                  Every dedicated page (<code className="font-mono text-xs">/{`{category}`}/{`{slug}`}</code>)
                  server-renders the full TypeScript file directly in HTML alongside its{" "}
                  <code className="font-mono text-xs">/r/{`{slug}`}.json</code> endpoint.
                </p>
              </div>

              <div className="py-6 md:px-8 md:border-r border-b md:border-b-0 border-[var(--line)]">
                <span className="font-mono text-xs text-[var(--ink-muted)]">02</span>
                <h3 className="mt-3 flex items-center gap-2 text-base font-semibold tracking-tight">
                  <Server className="h-4 w-4 text-[var(--accent)]" />
                  <span>{fullStackCount} Full-stack SSR blocks</span>
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed">
                  Server-backed blocks export both the client component and its Vercel Next.js
                  Route Handler (<code className="font-mono text-xs">route.ts</code>) in one import.
                </p>
              </div>

              <div className="py-6 md:pl-8">
                <span className="font-mono text-xs text-[var(--ink-muted)]">03</span>
                <h3 className="mt-3 text-base font-semibold tracking-tight">
                  100% source ownership
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed">
                  Clean React + Tailwind CSS v4 with container queries and AMOLED dark grounds—zero
                  wrapper libraries to fight during a hackathon.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold tracking-tight">Incepture UI</p>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">
              Next.js App Router, Tailwind CSS v4 &amp; shadcn-compatible JSON registry.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs text-[var(--ink-muted)]">
            <Link href="/hero" className="hover:text-[var(--ink)]">/hero</Link>
            <Link href="/features" className="hover:text-[var(--ink)]">/features</Link>
            <Link href="/carousel" className="hover:text-[var(--ink)]">/carousel</Link>
            <Link href="/footer" className="hover:text-[var(--ink)]">/footer</Link>
            <Link href="/r/registry.json" className="font-mono hover:text-[var(--ink)]">
              registry.json
            </Link>
            <a href="https://incepture.dev" className="hover:text-[var(--ink)]">
              incepture.dev
            </a>
            <span>&copy; Young John 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
