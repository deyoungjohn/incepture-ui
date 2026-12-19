import { readFileSync } from "node:fs";
import path from "node:path";
import type {
  CategorySlug,
  RegistryItemMeta,
  RegistryItemWithCode,
} from "./registry-meta";

export * from "./registry-meta";

export const REGISTRY_ITEMS: RegistryItemMeta[] = [
  {
    slug: "how-it-works-flip",
    index: "01",
    title: "3D Flip How It Works",
    categorySlug: "features",
    category: "Features",
    runtime: "client",
    summary:
      "Scroll-driven 3D split-and-flip workflow showcase that transforms a unified panoramic banner into three fanned gradient step cards with sculpted metallic emblems and click-to-flip controls.",
    keywords: [
      "how-it-works",
      "steps",
      "flip",
      "3d",
      "scroll",
      "cards",
      "workflow",
      "process",
    ],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/how-it-works-flip.tsx",
        targetPath: "components/incepture/how-it-works-flip.tsx",
        label: "how-it-works-flip.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "openrail-globe-hero",
    index: "01",
    title: "OpenRail 3D Globe Hero",
    categorySlug: "hero",
    category: "Hero",
    runtime: "client",
    summary:
      "1:1 OpenRail landing hero featuring a masked grid backdrop, dual pill CTAs, and an interactive Three.js dotted globe with orbiting chain icons and tap-to-settle chips.",
    keywords: ["openrail", "globe", "hero", "threejs", "stablecoin", "near", "3d"],
    dependencies: ["lucide-react", "three"],
    files: [
      {
        srcRelativePath: "registry/openrail-globe-hero.tsx",
        targetPath: "components/incepture/openrail-globe-hero.tsx",
        label: "openrail-globe-hero.tsx",
        type: "registry:block",
      },
      {
        srcRelativePath: "registry/openrail-globe/world.js",
        targetPath: "components/incepture/openrail-globe/world.js",
        label: "openrail-globe/world.js",
        type: "registry:component",
      },
      {
        srcRelativePath: "registry/openrail-globe/world.d.ts",
        targetPath: "components/incepture/openrail-globe/world.d.ts",
        label: "openrail-globe/world.d.ts",
        type: "registry:component",
      },
    ],
  },
  {
    slug: "openrail-ring-carousel",
    index: "02",
    title: "OpenRail 3D Ring Carousel",
    categorySlug: "carousel",
    category: "Carousel",
    runtime: "client",
    summary:
      "1:1 OpenRail cylindrical 3D momentum ring showcase of app screens with speed-sensitive motion blur, pointer drag inertia, auto-rotation, and keyboard arrows.",
    keywords: ["openrail", "ring", "carousel", "3d", "screens", "showcase", "momentum"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/openrail-ring-carousel.tsx",
        targetPath: "components/incepture/openrail-ring-carousel.tsx",
        label: "openrail-ring-carousel.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "temper-closing-cta",
    index: "03",
    title: "Temper Closing CTA Card",
    categorySlug: "cta",
    category: "CTA",
    runtime: "client",
    summary:
      "Byte-identical Temper closing CTA card with an overlapping token flow strip, brand mark, subtle atmospheric bottom glow, and dual action buttons.",
    keywords: ["temper", "cta", "closing", "tokens", "card", "banner"],
    dependencies: [],
    files: [
      {
        srcRelativePath: "registry/temper-closing-cta.tsx",
        targetPath: "components/incepture/temper-closing-cta.tsx",
        label: "temper-closing-cta.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "openrail-band-cta",
    index: "04",
    title: "OpenRail Accent Band CTA",
    categorySlug: "cta",
    category: "CTA",
    runtime: "client",
    summary:
      "Byte-identical OpenRail cobalt accent CTA band with decorative squiggle, dual pill CTAs, fanned gradient CoinCards, and floating payment toast notices.",
    keywords: ["openrail", "cta", "band", "cards", "toast", "payments"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/openrail-band-cta.tsx",
        targetPath: "components/incepture/openrail-band-cta.tsx",
        label: "openrail-band-cta.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "temper-trust-showcase",
    index: "05",
    title: "Temper Trust Showcase (Ash)",
    categorySlug: "features",
    category: "Features",
    runtime: "client",
    summary:
      "Temper's auto-advancing 4-point trust & features showcase with ash progress sweep fill, dot-grid stage, ash bottom glow, and tilted rising visual cards.",
    keywords: ["temper", "trust", "features", "ash", "progress", "showcase", "timeline"],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        srcRelativePath: "registry/temper-trust-showcase.tsx",
        targetPath: "components/incepture/temper-trust-showcase.tsx",
        label: "temper-trust-showcase.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "aurora-fluted-hero",
    aliases: ["aurora-hero"],
    index: "06",
    title: "Aurora Fluted Hero",
    categorySlug: "hero",
    category: "Hero",
    runtime: "client",
    summary:
      "Responsive dark SaaS hero with fluted vertical light beams, navigation bar, feature pills, floating angled cards, and a logo strip. Includes live color picker.",
    keywords: ["aurora", "green", "fluted", "saas", "landing", "synthchat", "beams"],
    dependencies: ["lucide-react"],
    accentConfig: {
      defaultColor: "#42b84a",
      presets: [
        { label: "Emerald", value: "#42b84a" },
        { label: "Cyan", value: "#06b6d4" },
        { label: "Electric Blue", value: "#3b82f6" },
        { label: "Amber", value: "#f59e0b" },
        { label: "Crimson", value: "#ef4444" },
      ],
    },
    files: [
      {
        srcRelativePath: "registry/aurora-hero.tsx",
        targetPath: "components/incepture/aurora-fluted-hero.tsx",
        label: "aurora-fluted-hero.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "rotating-logo-sphere",
    index: "02",
    title: "Rotating 3D Logo Sphere",
    categorySlug: "features",
    category: "Features",
    runtime: "client",
    summary:
      "Interactive Fibonacci 3D sphere of integration logos that conform to the spherical surface with auto-rotation, pointer drag momentum, and depth perspective.",
    keywords: ["sphere", "3d", "logos", "integrations", "orbit", "globe", "toolcraft"],
    dependencies: [],
    files: [
      {
        srcRelativePath: "registry/rotating-logo-sphere.tsx",
        targetPath: "components/incepture/rotating-logo-sphere.tsx",
        label: "rotating-logo-sphere.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "exchange-dashboard",
    index: "03",
    title: "Portfolio & Exchange Dashboard",
    categorySlug: "dashboard",
    category: "Dashboard",
    runtime: "client",
    summary:
      "Full 3-column AMOLED crypto & tokenized-stocks portfolio dashboard with watchlist, interactive swap card, glowing bar chart, sparklines, holdings donut, and bottom mobile dock.",
    keywords: ["crypto", "trading", "stocks", "wallet", "bento", "charts", "fintech"],
    dependencies: ["lucide-react"],
    accentConfig: {
      defaultColor: "#f6e83a",
      presets: [
        { label: "Solar Yellow", value: "#f6e83a" },
        { label: "Mint", value: "#4ade80" },
        { label: "Sky", value: "#38bdf8" },
        { label: "Ember", value: "#f97316" },
        { label: "Rose", value: "#fb7185" },
      ],
    },
    files: [
      {
        srcRelativePath: "registry/exchange-dashboard.tsx",
        targetPath: "components/incepture/exchange-dashboard.tsx",
        label: "exchange-dashboard.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "prism-pillars",
    index: "04",
    title: "3D Isometric Accordion Pillars",
    categorySlug: "features",
    category: "Features",
    runtime: "client",
    summary:
      "Interactive 3D beveled isometric cuboid accordion on pure AMOLED black—retains 3D cuboid geometry on both desktop pillars and stacked mobile slabs.",
    keywords: ["3d", "isometric", "accordion", "cuboid", "pillars", "tracks"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/prism-pillars.tsx",
        targetPath: "components/incepture/prism-pillars.tsx",
        label: "prism-pillars.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "spotlight-carousel",
    index: "05",
    title: "Spotlight Carousel",
    categorySlug: "carousel",
    category: "Carousel",
    runtime: "client",
    summary:
      "Smooth AMOLED spotlight carousel with spring slide transitions, metric callout panel, arrow navigation, and interactive dot indicators.",
    keywords: ["slider", "slides", "carousel", "showcase", "metrics"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/spotlight-carousel.tsx",
        targetPath: "components/incepture/spotlight-carousel.tsx",
        label: "spotlight-carousel.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "faq-accordion",
    index: "06",
    title: "Smooth FAQ Accordion",
    categorySlug: "features",
    category: "Features",
    runtime: "client",
    summary:
      "AMOLED jet-black FAQ accordion using CSS Grid row transitions (0fr → 1fr) and rotating plus triggers for jank-free expand/collapse motion.",
    keywords: ["faq", "questions", "accordion", "help", "support"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/faq-accordion.tsx",
        targetPath: "components/incepture/faq-accordion.tsx",
        label: "faq-accordion.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "architectural-footer",
    index: "07",
    title: "Architectural Footer",
    categorySlug: "footer",
    category: "Footer",
    runtime: "client",
    summary:
      "Multi-column AMOLED footer with brand mark, live system status pill, structured navigation columns, and colophon strip.",
    keywords: ["footer", "links", "colophon", "sitemap", "bottom"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/architectural-footer.tsx",
        targetPath: "components/incepture/architectural-footer.tsx",
        label: "architectural-footer.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "hero-split",
    index: "08",
    title: "Editorial Split Hero",
    categorySlug: "hero",
    category: "Hero",
    runtime: "client",
    summary:
      "Asymmetric two-column hero with eyebrow, tight-tracked display headline, dual CTAs, checklist highlights, and a live telemetry card.",
    keywords: ["hero", "split", "editorial", "cta", "landing"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/hero-split.tsx",
        targetPath: "components/incepture/hero-split.tsx",
        label: "hero-split.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "navbar-command",
    index: "09",
    title: "Command Navbar",
    categorySlug: "navigation",
    category: "Navigation",
    runtime: "client",
    summary:
      "Sticky frosted navigation bar with keyboard search trigger (⌘K), CTA button, and accessible mobile menu drawer.",
    keywords: ["navbar", "header", "menu", "navigation", "drawer"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/navbar-command.tsx",
        targetPath: "components/incepture/navbar-command.tsx",
        label: "navbar-command.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "pricing-tiers",
    index: "10",
    title: "Pricing Tiers",
    categorySlug: "pricing",
    category: "Pricing",
    runtime: "client",
    summary:
      "Three-tier pricing layout with an interactive Monthly / Annual billing switch and highlighted recommended plan.",
    keywords: ["pricing", "plans", "billing", "tiers", "saas"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/pricing-tiers.tsx",
        targetPath: "components/incepture/pricing-tiers.tsx",
        label: "pricing-tiers.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "metrics-strip",
    index: "11",
    title: "Architectural Metrics Strip",
    categorySlug: "features",
    category: "Features",
    runtime: "client",
    summary:
      "Hairline-divided four-column KPI band with tabular numerals and zero client JavaScript — renders as a pure Server Component.",
    keywords: ["metrics", "kpi", "stats", "numbers", "strip"],
    dependencies: [],
    files: [
      {
        srcRelativePath: "registry/metrics-strip.tsx",
        targetPath: "components/incepture/metrics-strip.tsx",
        label: "metrics-strip.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "auth-card",
    index: "12",
    title: "Auth Card",
    categorySlug: "components",
    category: "Components",
    runtime: "client",
    summary:
      "Sign-in and sign-up card with OAuth buttons, email/password validation, and instant mode switching.",
    keywords: ["auth", "login", "signup", "form", "oauth"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/auth-card.tsx",
        targetPath: "components/incepture/auth-card.tsx",
        label: "auth-card.tsx",
        type: "registry:component",
      },
    ],
  },
  {
    slug: "command-palette",
    index: "13",
    title: "Command Palette",
    categorySlug: "components",
    category: "Components",
    runtime: "client",
    summary:
      "Instant-filter command menu with keyboard shortcut badges and action feedback for power-user hackathon apps.",
    keywords: ["command", "palette", "search", "cmdk", "shortcuts"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/command-palette.tsx",
        targetPath: "components/incepture/command-palette.tsx",
        label: "command-palette.tsx",
        type: "registry:component",
      },
    ],
  },
  {
    slug: "ai-chat-stream",
    index: "14",
    title: "Streaming AI Chat",
    categorySlug: "fullstack",
    category: "Full-Stack",
    runtime: "fullstack",
    summary:
      "End-to-end streaming chat panel paired with a Next.js Route Handler using ReadableStream. Deployable straight to Vercel.",
    keywords: ["ai", "chat", "stream", "sse", "llm", "server", "api"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/ai-chat-stream.tsx",
        targetPath: "components/incepture/ai-chat-stream.tsx",
        label: "ai-chat-stream.tsx",
        type: "registry:block",
      },
      {
        srcRelativePath: "app/api/demo/chat/route.ts",
        targetPath: "app/api/demo/chat/route.ts",
        label: "api/demo/chat/route.ts",
        type: "registry:page",
      },
    ],
  },
  {
    slug: "waitlist-action",
    index: "15",
    title: "Waitlist Capture + API",
    categorySlug: "fullstack",
    category: "Full-Stack",
    runtime: "fullstack",
    summary:
      "Email waitlist form wired to a server-validated Next.js POST Route Handler with loading, success, and error states.",
    keywords: ["waitlist", "email", "signup", "api", "server", "form"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/waitlist-action.tsx",
        targetPath: "components/incepture/waitlist-action.tsx",
        label: "waitlist-action.tsx",
        type: "registry:block",
      },
      {
        srcRelativePath: "app/api/demo/waitlist/route.ts",
        targetPath: "app/api/demo/waitlist/route.ts",
        label: "api/demo/waitlist/route.ts",
        type: "registry:page",
      },
    ],
  },
];

export function findRegistryMeta(slug: string): RegistryItemMeta | undefined {
  const cleanSlug = slug.replace(/\.json$/, "");
  return REGISTRY_ITEMS.find(
    (item) => item.slug === cleanSlug || item.aliases?.includes(cleanSlug)
  );
}

export function getRegistryItem(slug: string): RegistryItemWithCode | null {
  const meta = findRegistryMeta(slug);
  if (!meta) return null;

  const sources = meta.files.map((file) => {
    const absPath = path.join(process.cwd(), "src", file.srcRelativePath);
    const content = readFileSync(absPath, "utf8");
    return {
      label: file.label,
      targetPath: file.targetPath,
      type: file.type,
      content,
    };
  });

  return { ...meta, sources };
}

export function getAllRegistryItemsWithCode(): RegistryItemWithCode[] {
  return REGISTRY_ITEMS.map((meta) => getRegistryItem(meta.slug)!);
}

export function getRegistryItemsByCategory(categorySlug: CategorySlug): RegistryItemMeta[] {
  return REGISTRY_ITEMS.filter((item) => item.categorySlug === categorySlug);
}
