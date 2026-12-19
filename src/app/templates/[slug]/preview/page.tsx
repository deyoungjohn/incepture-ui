import { notFound } from "next/navigation";
import { findRegistryMeta, REGISTRY_ITEMS } from "@/lib/registry";
import { TemplatePreviewRouter } from "@/registry/templates/template-router";

export function generateStaticParams() {
  return REGISTRY_ITEMS.filter((i) => i.categorySlug === "templates").map(
    (item) => ({ slug: item.slug })
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = findRegistryMeta(slug);
  if (!item || item.categorySlug !== "templates") {
    return { title: "Template Not Found" };
  }
  return {
    title: `${item.title} — Live Preview`,
    description: item.summary,
  };
}

export default async function TemplatePreviewRootPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = findRegistryMeta(slug);
  if (!item || item.categorySlug !== "templates") {
    notFound();
  }

  return (
    <TemplatePreviewRouter
      slug={item.slug}
      subpath={[]}
      pages={item.templatePages ?? []}
    />
  );
}
