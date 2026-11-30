import { readFileSync } from "node:fs";
import path from "node:path";
import type { RegistryItemMeta, RegistryItemWithCode } from "./registry-meta";

export * from "./registry-meta";

export const REGISTRY_ITEMS: RegistryItemMeta[] = [
  {
    slug: "prism-pillars",
    index: "01",
    title: "3D Isometric Accordion Pillars",
    category: "Sections",
    runtime: "client",
    summary:
      "Interactive 3D beveled isometric pillar accordion on pure AMOLED black—click any staggered gradient pillar to smoothly expand its detail card.",
    dependencies: [],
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
    index: "02",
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
    index: "03",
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
    index: "04",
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
    index: "05",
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
    index: "06",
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
    index: "07",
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
    index: "08",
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
    index: "09",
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
    index: "10",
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
