import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowUpRight, ChevronRight, FileCode2, Package } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { BlockWorkbench } from "@/components/block-workbench";
import {
  getBlockHref,
  getCategoryMeta,
  getRegistryItem,
  getRegistryItemsByCategory,
  REGISTRY_ITEMS,
} from "@/lib/registry";
import { buildInstall } from "@/lib/registry-install";

async function getInstallSummary(slug: string) {
  "use cache";
  const item = getRegistryItem(slug);
  if (!item) return { fileCount: 0, dependencies: [] };
  const { files, dependencies } = buildInstall(item);
  return { fileCount: files.length, dependencies };
}

export function generateStaticParams() {
  return REGISTRY_ITEMS.map((item) => ({
    category: item.categorySlug,
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { slug } = await params;
  const item = getRegistryItem(slug);
  if (!item) return { title: "Section Not Found" };
  return {
    title: `${item.title} (${item.category})`,
    description: item.summary,
  };
}

export default async function SectionDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const item = getRegistryItem(slug);
  if (!item) notFound();

  // Canonicalize aliases or mismatched category URLs to /{categorySlug}/{slug}
  if (category !== item.categorySlug || slug !== item.slug) {
    permanentRedirect(getBlockHref(item));
  }

  const install = await getInstallSummary(item.slug);
  const moreFiles = install.fileCount - item.sources.length;

  const categoryMeta = getCategoryMeta(item.categorySlug);
  const siblings = getRegistryItemsByCategory(item.categorySlug).filter(
    (s) => s.slug !== item.slug
  );

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <SiteHeader />

      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-8">
          {/* Breadcrumbs + raw JSON link */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-[var(--ink-secondary)]"
            >
              <Link href="/" className="transition hover:text-[var(--ink)]">
                Catalog
              </Link>
              <ChevronRight className="h-3.5 w-3.5 opacity-50" />
              <Link
                href={`/${item.categorySlug}`}
                className="transition hover:text-[var(--ink)]"
              >
                {categoryMeta?.label ?? item.category}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 opacity-50" />
              <span className="text-[var(--ink)]">{item.slug}</span>
            </nav>

            <a
              href={`/r/${item.slug}.json`}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-secondary)] underline underline-offset-4 hover:text-[var(--ink)]"
            >
              <span>/r/{item.slug}.json</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Interactive Preview + Byte-Identical Source Code */}
          <BlockWorkbench item={item} />

          {/* Metadata Cards */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-6">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <FileCode2 className="h-4 w-4 text-[var(--accent)]" />
                <h2>Installed Files</h2>
              </div>
              <ul className="mt-4 space-y-2.5">
                {item.sources.map((src) => (
                  <li
                    key={src.targetPath}
                    className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 border-b border-[var(--line)] pb-2 last:border-b-0 last:pb-0 font-mono text-xs"
                  >
                    <span className="min-w-0 break-words text-[var(--ink)]">{src.targetPath}</span>
                    <span className="shrink-0 text-[var(--ink-muted)]">{src.type}</span>
                  </li>
                ))}
              </ul>
              {moreFiles > 0 && (
                <p className="mt-4 text-xs text-[var(--ink-secondary)]">
                  Plus {moreFiles} supporting {moreFiles === 1 ? "file" : "files"} (components, styles, and
                  assets), all included in the install command.
                </p>
              )}
            </div>

            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-6">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Package className="h-4 w-4 text-[var(--accent)]" />
                <h2>Dependencies</h2>
              </div>
              {install.dependencies.length === 0 ? (
                <p className="mt-4 text-sm text-[var(--ink-secondary)]">
                  Zero external npm dependencies required — pure React + Tailwind CSS.
                </p>
              ) : (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {install.dependencies.map((dep) => (
                    <li
                      key={dep}
                      className="rounded-md border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs"
                    >
                      {dep}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          {/* More in this category */}
          {siblings.length > 0 && (
            <section className="pt-4 border-t border-[var(--line)]">
              <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                More in /{item.categorySlug}
              </h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {siblings.map((sib) => (
                  <Link
                    key={sib.slug}
                    href={getBlockHref(sib)}
                    className="group rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-4 transition hover:border-[var(--line-strong)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[var(--accent)]">
                        {sib.index}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)] transition group-hover:text-[var(--ink)]" />
                    </div>
                    <p className="mt-2 text-sm font-semibold text-[var(--ink)]">
                      {sib.title}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-[var(--ink-secondary)]">
                      {sib.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
