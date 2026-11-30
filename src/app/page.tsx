import Link from "next/link";
import { ArrowDown, ArrowUpRight, Server, Terminal } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { CatalogExplorer } from "@/components/catalog-explorer";
import { getAllRegistryItemsWithCode, REGISTRY_BASE_URL } from "@/lib/registry";

export default function HomePage() {
  const items = getAllRegistryItemsWithCode();
  const fullStackCount = items.filter((i) => i.runtime === "fullstack").length;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-[var(--line)] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
                Incepture Component &amp; Block Registry
              </p>
              <h1 className="mt-4 max-w-[16ch] text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.045em] leading-[0.98] text-balance">
                Reusable UI blocks built to ship fast.
              </h1>
              <p className="mt-5 max-w-2xl text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
                Copy-paste and CLI-importable React + Tailwind sections, components, and
                server-backed Next.js blocks. Built for hackathons and weekend launches—so you
                never rebuild the same boilerplate twice.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#catalog"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--btn-bg)] px-5 text-sm font-medium text-[var(--btn-ink)] transition hover:bg-[var(--btn-bg-hover)]"
                >
                  <span>Browse {items.length} blocks</span>
                  <ArrowDown className="h-4 w-4" />
                </a>
                <a
                  href="/r/registry.json"
                  className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface-elevated)] px-4 font-mono text-xs text-[var(--ink)] transition hover:border-[var(--line-strong)]"
                >
                  <span>/r/registry.json</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Quick Import
                  </span>
                  <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" />
                </div>
                <pre className="overflow-x-auto rounded-lg bg-[var(--code-bg)] px-3.5 py-3 font-mono text-[11px] leading-relaxed text-[var(--code-ink)]">
                  <code>{`npx shadcn@latest add \\\n  ${REGISTRY_BASE_URL}/r/hero-split.json`}</code>
                </pre>
                <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-xs">
                  <div className="border-r border-[var(--line)] pr-2">
                    <p className="text-lg font-semibold text-[var(--ink)] tabular-nums">
                      {items.length}
                    </p>
                    <p className="text-[10px] uppercase text-[var(--ink-muted)]">Blocks</p>
                  </div>
                  <div className="border-r border-[var(--line)] pr-2">
                    <p className="text-lg font-semibold text-[var(--ink)] tabular-nums">
                      {fullStackCount}
                    </p>
                    <p className="text-[10px] uppercase text-[var(--ink-muted)]">SSR / API</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-[var(--ink)] tabular-nums">v4</p>
                    <p className="text-[10px] uppercase text-[var(--ink-muted)]">Tailwind</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Catalog */}
        <CatalogExplorer items={items} />

        {/* Architecture & Workflow */}
        <section id="how-it-works" className="scroll-mt-20 py-14 sm:py-20 border-b border-[var(--line)]">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <span className="font-mono text-xs text-[var(--accent)]">
                02 // HOW IT WORKS
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.035em]">
                Static UI and Server-Rendered Blocks on One Vercel App
              </h2>
              <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed">
                Unlike a static-only HTML host, running Next.js App Router on Vercel lets
                client-only sections and full-stack server blocks live side by side under{" "}
                <code className="font-mono text-xs">ui.incepture.dev</code>.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 border-t border-[var(--line)]">
              <div className="py-6 md:pr-8 md:border-r border-b md:border-b-0 border-[var(--line)]">
                <span className="font-mono text-xs text-[var(--ink-muted)]">01</span>
                <h3 className="mt-3 text-base font-semibold tracking-tight">
                  Single-source JSON registry
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed">
                  Every file under <code className="font-mono text-xs">src/registry/</code> renders
                  both the live preview and its <code className="font-mono text-xs">/r/[slug].json</code>{" "}
                  payload—code snippets can never drift out of sync.
                </p>
              </div>

              <div className="py-6 md:px-8 md:border-r border-b md:border-b-0 border-[var(--line)]">
                <span className="font-mono text-xs text-[var(--ink-muted)]">02</span>
                <h3 className="mt-3 flex items-center gap-2 text-base font-semibold tracking-tight">
                  <Server className="h-4 w-4 text-[var(--accent)]" />
                  <span>Full-stack blocks included</span>
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed">
                  Blocks like <strong>Streaming AI Chat</strong> and{" "}
                  <strong>Waitlist Capture</strong> run live against real Vercel Route Handlers and
                  export both the client component and <code className="font-mono text-xs">route.ts</code>.
                </p>
              </div>

              <div className="py-6 md:pl-8">
                <span className="font-mono text-xs text-[var(--ink-muted)]">03</span>
                <h3 className="mt-3 text-base font-semibold tracking-tight">
                  Zero lock-in ownership
                </h3>
                <p className="mt-2 text-sm text-[var(--ink-secondary)] leading-relaxed">
                  Importing via CLI copies clean TypeScript + Tailwind files straight into your
                  hackathon repo—edit, restyle, or strip anything in seconds.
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
            <Link href="/r/registry.json" className="font-mono hover:text-[var(--ink)]">
              registry.json
            </Link>
            <a href="https://incepture.dev" className="hover:text-[var(--ink)]">
              incepture.dev
            </a>
            <a
              href="https://github.com/deyoungjohn/incepture-ui"
              className="hover:text-[var(--ink)]"
            >
              github.com/deyoungjohn/incepture-ui
            </a>
            <span>&copy; Young John 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
