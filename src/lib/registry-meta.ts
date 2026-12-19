export type CategorySlug =
  | "templates"
  | "hero"
  | "cta"
  | "features"
  | "carousel"
  | "footer"
  | "dashboard"
  | "navigation"
  | "pricing"
  | "components"
  | "fullstack";

export type BlockRuntime = "client" | "fullstack";

export interface CategoryMeta {
  slug: CategorySlug;
  label: string;
  title: string;
  description: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "templates",
    label: "Templates",
    title: "Full-Page Templates",
    description:
      "Complete multi-page product templates with locked design tokens, typography specs, frameless previews, and in-app shells ready to port on demand.",
  },
  {
    slug: "hero",
    label: "Hero",
    title: "Hero Sections",
    description:
      "Above-the-fold landing heroes with fluted aurora lighting, interactive 3D globes, split layouts, and responsive navigation.",
  },
  {
    slug: "cta",
    label: "CTA",
    title: "Call to Action Sections",
    description:
      "High-converting closing CTA cards and vibrant accent bands with icon flow strips, fanned cards, and floating notices.",
  },
  {
    slug: "features",
    label: "Features",
    title: "Features & Showcases",
    description:
      "Interactive 3D logo spheres, auto-advancing trust showcases, isometric prism accordions, smooth FAQs, and architectural metric bands.",
  },
  {
    slug: "carousel",
    label: "Carousel",
    title: "Carousels",
    description:
      "3D cylindrical momentum rings and smooth spotlight carousels with drag, keyboard, and arrow controls.",
  },
  {
    slug: "footer",
    label: "Footer",
    title: "Footers",
    description:
      "Clean multi-column AMOLED footers with status indicators, navigation columns, and colophon bars.",
  },
  {
    slug: "dashboard",
    label: "Dashboard",
    title: "Dashboards",
    description:
      "Full-featured portfolio and exchange workspaces with charts, watchlists, and mobile bottom docks.",
  },
  {
    slug: "navigation",
    label: "Navigation",
    title: "Navigation",
    description:
      "Sticky frosted headers with command triggers, mobile drawers, and keyboard-first search.",
  },
  {
    slug: "pricing",
    label: "Pricing",
    title: "Pricing",
    description:
      "Predictable multi-tier pricing tables with interactive billing interval toggles.",
  },
  {
    slug: "components",
    label: "Components",
    title: "UI Components",
    description:
      "Focused interactive primitives like auth cards and instant-filter command palettes.",
  },
  {
    slug: "fullstack",
    label: "Full-Stack",
    title: "Full-Stack (SSR / API)",
    description:
      "End-to-end client components paired with real Next.js Route Handlers ready for Vercel.",
  },
];

export function getCategoryMeta(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export interface RegistryFileSpec {
  /** Path relative to src/ to read source from */
  srcRelativePath: string;
  /** Target path installed into a consumer project via CLI */
  targetPath: string;
  /** File display label in the UI */
  label: string;
  /** shadcn registry file type */
  type: "registry:component" | "registry:block" | "registry:page";
}

export interface AccentColorConfig {
  defaultColor: string;
  presets: { label: string; value: string }[];
}

export interface DesignSystemFont {
  role: string;
  family: string;
  weights: string;
  usage: string;
}

export interface DesignSystemColor {
  name: string;
  value: string;
  usage: string;
}

export interface DesignSystemSpec {
  aesthetic: string;
  themeMode: "light" | "dark" | "dual";
  fonts: DesignSystemFont[];
  colors: DesignSystemColor[];
  radii: { token: string; value: string }[];
  edgeCasesHandled: string[];
}

export interface TemplatePageSpec {
  /** Subpath under /templates/[slug]/preview ("" for landing page, "app" for /preview/app, etc.) */
  subpath: string;
  label: string;
  description: string;
}

export interface RegistryItemMeta {
  slug: string;
  aliases?: string[];
  index: string;
  title: string;
  categorySlug: CategorySlug;
  category: string;
  runtime: BlockRuntime;
  summary: string;
  keywords?: string[];
  dependencies: string[];
  accentConfig?: AccentColorConfig;
  designSystem?: DesignSystemSpec;
  templatePages?: TemplatePageSpec[];
  files: RegistryFileSpec[];
}

export interface RegistryItemWithCode extends RegistryItemMeta {
  sources: {
    label: string;
    targetPath: string;
    type: RegistryFileSpec["type"];
    content: string;
  }[];
}

export const REGISTRY_BASE_URL = "https://ui.incepture.dev";

export function getBlockHref(item: Pick<RegistryItemMeta, "categorySlug" | "slug">): string {
  return `/${item.categorySlug}/${item.slug}`;
}
