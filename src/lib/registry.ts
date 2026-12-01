import { readFileSync } from "node:fs";
import path from "node:path";
import type { RegistryItemMeta, RegistryItemWithCode } from "./registry-meta";

export * from "./registry-meta";

export const REGISTRY_ITEMS: RegistryItemMeta[] = [
  {
    slug: "aurora-hero",
    index: "01",
    title: "Aurora Fluted Hero",
    category: "Sections",
    runtime: "client",
    summary:
      "Responsive dark SaaS hero with fluted vertical light beams, navigation bar, feature pills, floating angled cards, and a logo strip. Includes live color picker.",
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
        targetPath: "components/incepture/aurora-hero.tsx",
        label: "aurora-hero.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "exchange-dashboard",
    index: "02",
    title: "Portfolio & Exchange Dashboard",
    category: "Sections",
    runtime: "client",
    summary:
      "Full 3-column AMOLED crypto & tokenized-stocks portfolio dashboard with watchlist, interactive swap card, glowing bar chart, sparklines, holdings donut, and filterable activity table.",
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
    index: "03",
    title: "3D Isometric Accordion Pillars",
    category: "Sections",
    runtime: "client",
    summary:
      "Interactive 3D beveled isometric pillar accordion on pure AMOLED black—click any staggered gradient pillar to smoothly expand its detail card.",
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
    slug: "faq-accordion",
    index: "04",
    title: "Smooth FAQ Accordion",
    category: "Sections",
    runtime: "client",
    summary:
      "AMOLED jet-black FAQ accordion using CSS Grid row transitions (0fr → 1fr) and rotating plus triggers for jank-free expand/collapse motion.",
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
    slug: "hero-split",
    index: "05",
    title: "Editorial Split Hero",
    category: "Sections",
    runtime: "client",
    summary:
      "Asymmetric two-column hero with eyebrow, tight-tracked display headline, dual CTAs, checklist highlights, and a live telemetry card.",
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
    index: "06",
    title: "Command Navbar",
    category: "Sections",
    runtime: "client",
    summary:
      "Sticky frosted navigation bar with keyboard search trigger (⌘K), CTA button, and accessible mobile menu drawer.",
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
    index: "07",
    title: "Pricing Tiers",
    category: "Sections",
    runtime: "client",
    summary:
      "Three-tier pricing layout with an interactive Monthly / Annual billing switch and highlighted recommended plan.",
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
    index: "08",
    title: "Architectural Metrics Strip",
    category: "Sections",
    runtime: "client",
    summary:
      "Hairline-divided four-column KPI band with tabular numerals and zero client JavaScript — renders as a pure Server Component.",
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
    index: "09",
    title: "Auth Card",
    category: "Components",
    runtime: "client",
    summary:
      "Sign-in and sign-up card with OAuth buttons, email/password validation, and instant mode switching.",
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
    index: "10",
    title: "Command Palette",
    category: "Components",
    runtime: "client",
    summary:
      "Instant-filter command menu with keyboard shortcut badges and action feedback for power-user hackathon apps.",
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
    index: "11",
    title: "Streaming AI Chat",
    category: "Full-Stack",
    runtime: "fullstack",
    summary:
      "End-to-end streaming chat panel paired with a Next.js Route Handler using ReadableStream. Deployable straight to Vercel.",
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
    index: "12",
    title: "Waitlist Capture + API",
    category: "Full-Stack",
    runtime: "fullstack",
    summary:
      "Email waitlist form wired to a server-validated Next.js POST Route Handler with loading, success, and error states.",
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

export function getRegistryItem(slug: string): RegistryItemWithCode | null {
  const cleanSlug = slug.replace(/\.json$/, "");
  const meta = REGISTRY_ITEMS.find((item) => item.slug === cleanSlug);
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
