"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CategorySlug, RegistryItemMeta } from "@/lib/registry-meta";
import { CATEGORIES } from "@/lib/registry-meta";
import { BlockPreviewCard } from "./block-preview-card";

export function CatalogExplorer({ items }: { items: RegistryItemMeta[] }) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | CategorySlug>("all");

  const filtered = useMemo(() => {
    if (selectedCategory === "all") return items;
    return items.filter((item) => item.categorySlug === selectedCategory);
  }, [items, selectedCategory]);

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of items) {
      map[item.categorySlug] = (map[item.categorySlug] || 0) + 1;
    }
    return map;
  }, [items]);

  return (
    <section id="catalog" className="scroll-mt-20 py-14 sm:py-20 border-b border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 pb-8 border-b border-[var(--line)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-[var(--accent)]">
                01 // LIVE PREVIEWS
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.035em]">
                Browse by Category
              </h2>
              <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                Explore live previews below. Click any section to open its dedicated page with full byte-identical source code.
              </p>
            </div>

            {selectedCategory !== "all" && (
              <Link
                href={`/${selectedCategory}`}
                className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-[var(--line)] bg-[var(--surface-elevated)] px-3 py-1.5 font-mono text-xs text-[var(--ink)] transition hover:border-[var(--line-strong)]"
              >
                <span>Open /{selectedCategory} page</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          {/* Category filter pills + direct page links */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter catalog by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                selectedCategory === "all"
                  ? "border-transparent bg-[var(--btn-bg)] text-[var(--btn-ink)]"
                  : "border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
              }`}
            >
              All ({items.length})
            </button>

            {CATEGORIES.map((cat) => {
              const count = counts[cat.slug] ?? 0;
              if (count === 0) return null;
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? "border-transparent bg-[var(--btn-bg)] text-[var(--btn-ink)]"
                      : "border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
                  }`}
                >
                  {cat.label} <span className="opacity-60">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Preview-only cards */}
        <div className="mt-8 space-y-10">
          {filtered.map((item) => (
            <BlockPreviewCard key={item.slug} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
