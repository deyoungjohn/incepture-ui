import { NextRequest, NextResponse } from "next/server";
import { findRegistryMeta, REGISTRY_ITEMS } from "@/lib/registry";
import { buildInstall } from "@/lib/registry-install";

export function generateStaticParams() {
  return REGISTRY_ITEMS.map((item) => ({ slug: `${item.slug}.json` }));
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const item = findRegistryMeta(slug);

  if (!item) {
    return NextResponse.json(
      { error: `Registry item "${slug}" not found.` },
      { status: 404 }
    );
  }

  const install = buildInstall(item);
  const payload = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: item.slug,
    type: item.category === "Components" ? "registry:component" : "registry:block",
    title: item.title,
    description: item.summary,
    dependencies: install.dependencies,
    ...(item.designSystem ? { designSystem: item.designSystem } : {}),
    ...(item.templatePages ? { templatePages: item.templatePages } : {}),
    ...(install.cssVars ? { cssVars: install.cssVars } : {}),
    files: install.files,
  };

  return NextResponse.json(payload, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
