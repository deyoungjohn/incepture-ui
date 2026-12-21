import { DOCS_CONTENT } from "./docs-content";
import { DOC_ORDER } from "./nav";

/** A page's Markdown, bundled verbatim from openrail origin/main content/docs/*.md. */
export function readDoc(slug: string): string | null {
  if (!DOC_ORDER.some((d) => d.slug === slug)) return null;
  return DOCS_CONTENT[slug] ?? null;
}

/** Plain text of every page, for the search box (title, headings and body). */
export function searchIndex(): { slug: string; title: string; text: string }[] {
  return DOC_ORDER.map((d) => {
    const src = readDoc(d.slug) ?? "";
    const text = src
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/[#>*`|[\]()_-]/g, " ")
      .replace(/\s+/g, " ")
      .slice(0, 4000);
    return { slug: d.slug, title: d.title, text };
  });
}
