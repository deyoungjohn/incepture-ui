import { CATEGORIES, getBlockHref, REGISTRY_BASE_URL, REGISTRY_ITEMS } from "@/lib/registry";

/** Catalog guide for language models, generated from the registry so it is always current. */
export function GET() {
  const sections = CATEGORIES.map((category) => {
    const items = REGISTRY_ITEMS.filter((item) => item.categorySlug === category.slug);
    if (items.length === 0) return null;
    const lines = items.map(
      (item) =>
        `- [${item.title}](${REGISTRY_BASE_URL}${getBlockHref(item)}): ${item.summary} Install name: \`${item.slug}\`.`
    );
    return `## ${category.title}\n\n${lines.join("\n")}`;
  }).filter(Boolean);

  const body = `# Incepture UI

> A catalog of React and Tailwind CSS v4 page sections, UI components, full-page templates, and full-stack Next.js blocks. Every item has a live preview and installs with one command.

## Install

Run this in a Next.js project that uses Tailwind CSS v4 and has been set up with \`npx shadcn@latest init\`:

\`\`\`bash
npx shadcn@latest add ${REGISTRY_BASE_URL}/r/<install-name>.json
\`\`\`

- Each install includes the source files, npm dependencies, styles, and images the item uses.
- Sections and components are added under \`components/incepture/\`.
- Templates also add a working route at \`/<install-name>\`, with all of their pages under it. They run on mock data, with no backend needed.

## Machine-readable catalog

- [Registry index](${REGISTRY_BASE_URL}/r/registry.json): every item with its category, dependencies, page URL, and install URL.
- \`${REGISTRY_BASE_URL}/r/<install-name>.json\`: one item's full source. Templates also include their design tokens and page list.

${sections.join("\n\n")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
