import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, FileCode2, Package } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { BlockWorkbench } from "@/components/block-workbench";
import { getRegistryItem, REGISTRY_ITEMS } from "@/lib/registry";

export function generateStaticParams() {
  return REGISTRY_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getRegistryItem(slug);
  if (!item) return { title: "Not Found" };
  return {
    title: item.title,
    description: item.summary,
  };
}

export default async function BlockDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getRegistryItem(slug);
  if (!item) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <SiteHeader />

      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#catalog"
              className="inline-flex items-center gap-1.5 text-sm text-[var(--ink-secondary)] transition hover:text-[var(--ink)]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to catalog</span>
            </Link>

            <a
              href={`/r/${item.slug}.json`}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-secondary)] underline underline-offset-4 hover:text-[var(--ink)]"
            >
              <span>Raw registry JSON</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <BlockWorkbench item={item} showDetailLink={false} />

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
                    className="flex items-center justify-between border-b border-[var(--line)] pb-2 last:border-b-0 last:pb-0 font-mono text-xs"
                  >
                    <span className="text-[var(--ink)]">{src.targetPath}</span>
                    <span className="text-[var(--ink-muted)]">{src.type}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-6">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Package className="h-4 w-4 text-[var(--accent)]" />
                <h2>Dependencies</h2>
              </div>
              {item.dependencies.length === 0 ? (
                <p className="mt-4 text-sm text-[var(--ink-secondary)]">
                  Zero external npm dependencies required — pure React + Tailwind CSS.
                </p>
              ) : (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {item.dependencies.map((dep) => (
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
        </div>
      </main>
    </div>
  );
}
