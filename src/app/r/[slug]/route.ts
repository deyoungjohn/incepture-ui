import { NextRequest, NextResponse } from "next/server";
import { getRegistryItem } from "@/lib/registry";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const item = getRegistryItem(slug);

  if (!item) {
    return NextResponse.json(
      { error: `Registry item "${slug}" not found.` },
      { status: 404 }
    );
  }

  const payload = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: item.slug,
    type: item.category === "Components" ? "registry:component" : "registry:block",
    title: item.title,
    description: item.summary,
    dependencies: item.dependencies,
    ...(item.designSystem ? { designSystem: item.designSystem } : {}),
    ...(item.templatePages ? { templatePages: item.templatePages } : {}),
    files: item.sources.map((file) => ({
      path: file.targetPath,
      type: file.type,
      target: file.targetPath,
      content: file.content,
    })),
  };

  return NextResponse.json(payload, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
