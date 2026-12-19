import { notFound, permanentRedirect } from "next/navigation";
import { findRegistryMeta, getBlockHref, REGISTRY_ITEMS } from "@/lib/registry";

export function generateStaticParams() {
  const slugs = REGISTRY_ITEMS.flatMap((item) => [
    item.slug,
    ...(item.aliases ?? []),
  ]);
  return slugs.map((slug) => ({ slug }));
}

export default async function LegacyBlockRedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = findRegistryMeta(slug);
  if (!item) notFound();
  permanentRedirect(getBlockHref(item));
}
