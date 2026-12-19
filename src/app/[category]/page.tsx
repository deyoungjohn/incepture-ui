import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { LiquidGlassSearch } from "@/components/liquid-glass-search";
import { BlockPreviewCard } from "@/components/block-preview-card";
import {
  CATEGORIES,
  getCategoryMeta,
  getRegistryItemsByCategory,
  REGISTRY_ITEMS,
} from "@/lib/registry";

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const meta = getCategoryMeta(category);
  if (!meta) return { title: "Category Not Found" };
  return {
    title: meta.title,
    description: meta.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const meta = getCategoryMeta(category);
  if (!meta) notFound();

  const items = getRegistryItemsByCategory(meta.slug);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <SiteHeader />

      <main className="flex-1 py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
          <div className="space-y-6 border-b border-[var(--line)] pb-10">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--ink-secondary)] transition hover:text-[var(--ink)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All categories</span>
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
                  Category // /{meta.slug}
                </p>
                <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-[-0.035em]">
                  {meta.title}
                </h1>
                <p className="mt-2 text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                  {meta.description}
                </p>
              </div>

              <p className="font-mono text-xs text-[var(--ink-muted)] shrink-0">
                {items.length} {items.length === 1 ? "section" : "sections"} · Previews only — click any item for code
              </p>
            </div>

            <LiquidGlassSearch
              items={REGISTRY_ITEMS}
              defaultCategory={meta.slug}
              placeholder={`Search in ${meta.label} or press Backspace for all...`}
            />

            {/* Quick category switcher */}
            <nav aria-label="Categories" className="flex flex-wrap items-center gap-2 pt-1">
              {CATEGORIES.map((cat) => {
                const count = getRegistryItemsByCategory(cat.slug).length;
                if (count === 0) return null;
                const active = cat.slug === meta.slug;
                return (
                  <Link
                    key={cat.slug}
                    href={`/${cat.slug}`}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? "border-transparent bg-[var(--btn-bg)] text-[var(--btn-ink)]"
                        : "border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {cat.label} <span className="opacity-60">({count})</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="space-y-10">
            {items.map((item) => (
              <BlockPreviewCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
