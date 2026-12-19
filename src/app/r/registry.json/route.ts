import { NextResponse } from "next/server";
import { getBlockHref, REGISTRY_BASE_URL, REGISTRY_ITEMS } from "@/lib/registry";

export async function GET() {
  const payload = {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "incepture-ui",
    homepage: REGISTRY_BASE_URL,
    items: REGISTRY_ITEMS.map((item) => ({
      name: item.slug,
      type: item.categorySlug === "components" ? "registry:component" : "registry:block",
      title: item.title,
      description: item.summary,
      category: item.categorySlug,
      runtime: item.runtime,
      dependencies: item.dependencies,
      pageUrl: `${REGISTRY_BASE_URL}${getBlockHref(item)}`,
      url: `${REGISTRY_BASE_URL}/r/${item.slug}.json`,
    })),
  };

  return NextResponse.json(payload, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
