"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { BlockCategory, RegistryItemWithCode } from "@/lib/registry-meta";
import { BlockWorkbench } from "./block-workbench";

const CATEGORIES: ("All" | BlockCategory)[] = [
  "All",
  "Sections",
  "Components",
  "Full-Stack",
];

export function CatalogExplorer({ items }: { items: RegistryItemWithCode[] }) {
  const [category, setCategory] = useState<"All" | BlockCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCat = category === "All" || item.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [items, category, query]);

  return (
    <section id="catalog" className="scroll-mt-20 py-14 sm:py-20 border-b border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--line)]">
          <div>
            <span className="font-mono text-xs text-[var(--accent)]">01 // CATALOG</span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.035em]">
              Sections, Components &amp; Server Blocks
            </h2>
            <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
              Every block is live-interactive below. Copy the file directly or pull it via the JSON registry.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
              <input
                type="search"
                id="catalog-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter blocks..."
                aria-label="Filter blocks"
                className="h-9 w-full sm:w-56 rounded-lg border border-[var(--line)] bg-[var(--surface-elevated)] pl-9 pr-3 text-sm outline-none transition focus:border-[var(--line-strong)]"
              />
            </div>

            <div
              className="inline-flex rounded-lg border border-[var(--line)] bg-[var(--surface-elevated)] p-0.5"
              role="tablist"
              aria-label="Filter by category"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition ${
                    category === cat
                      ? "bg-[var(--btn-bg)] text-[var(--btn-ink)]"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-10">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-12 text-center">
              <p className="text-sm font-medium">No matching blocks found.</p>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                Try clearing your search or switching back to All categories.
              </p>
            </div>
          ) : (
            filtered.map((item) => <BlockWorkbench key={item.slug} item={item} />)
          )}
        </div>
      </div>
    </section>
  );
}
