import { Suspense } from "react";
import { notFound } from "next/navigation";
import { findRegistryMeta, REGISTRY_ITEMS } from "@/lib/registry";
import { TemplatePreviewRouter } from "@/registry/templates/template-router";

export function generateStaticParams() {
  const params: { slug: string; path: string[] }[] = [];
  for (const item of REGISTRY_ITEMS) {
    if (item.categorySlug !== "templates" || !item.templatePages) continue;
    for (const pg of item.templatePages) {
      if (!pg.subpath) continue;
      params.push({
        slug: item.slug,
        path: pg.subpath.split("/"),
      });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; path: string[] }>;
}) {
  const { slug, path } = await params;
  const item = findRegistryMeta(slug);
  if (!item || item.categorySlug !== "templates") {
    return { title: "Template Not Found" };
  }
  const routeLabel = path.join("/");
  return {
    title: `${item.title} / ${routeLabel} — Live Preview`,
    description: item.summary,
  };
}

async function TemplateSubPageContent({
  params,
}: {
  params: Promise<{ slug: string; path: string[] }>;
}) {
  const { slug, path } = await params;
  const item = findRegistryMeta(slug);
  if (!item || item.categorySlug !== "templates") {
    notFound();
  }

  return (
    <TemplatePreviewRouter
      slug={item.slug}
      subpath={path}
      pages={item.templatePages ?? []}
    />
  );
}

export default function TemplatePreviewSubPage({
  params,
}: {
  params: Promise<{ slug: string; path: string[] }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--bg)]" />}>
      <TemplateSubPageContent params={params} />
    </Suspense>
  );
}
