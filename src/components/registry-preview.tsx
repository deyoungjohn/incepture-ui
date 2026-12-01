"use client";

import { AuroraHero } from "@/registry/aurora-hero";
import { ExchangeDashboard } from "@/registry/exchange-dashboard";
import { PrismPillars } from "@/registry/prism-pillars";
import { FaqAccordion } from "@/registry/faq-accordion";
import { HeroSplit } from "@/registry/hero-split";
import { NavbarCommand } from "@/registry/navbar-command";
import { PricingTiers } from "@/registry/pricing-tiers";
import { MetricsStrip } from "@/registry/metrics-strip";
import { AuthCard } from "@/registry/auth-card";
import { CommandPalette } from "@/registry/command-palette";
import { AiChatStream } from "@/registry/ai-chat-stream";
import { WaitlistAction } from "@/registry/waitlist-action";

export function RegistryPreview({
  slug,
  accentColor,
}: {
  slug: string;
  accentColor?: string;
}) {
  switch (slug) {
    case "aurora-hero":
      return <AuroraHero accentColor={accentColor} />;
    case "exchange-dashboard":
      return <ExchangeDashboard accentColor={accentColor} />;
    case "prism-pillars":
      return <PrismPillars />;
    case "faq-accordion":
      return <FaqAccordion />;
    case "hero-split":
      return <HeroSplit />;
    case "navbar-command":
      return (
        <div className="w-full min-h-[220px] bg-stone-100/60 dark:bg-stone-950/60">
          <NavbarCommand />
          <div className="mx-auto max-w-6xl px-6 py-12 text-center text-xs font-mono text-stone-500">
            Page content scrolls smoothly beneath the sticky header.
          </div>
        </div>
      );
    case "pricing-tiers":
      return <PricingTiers />;
    case "metrics-strip":
      return <MetricsStrip />;
    case "auth-card":
      return (
        <div className="w-full py-10 px-4 bg-stone-100/70 dark:bg-stone-950/70">
          <AuthCard />
        </div>
      );
    case "command-palette":
      return (
        <div className="w-full py-10 px-4 bg-stone-100/70 dark:bg-stone-950/70">
          <CommandPalette />
        </div>
      );
    case "ai-chat-stream":
      return (
        <div className="w-full py-10 px-4 bg-stone-100/70 dark:bg-stone-950/70">
          <AiChatStream />
        </div>
      );
    case "waitlist-action":
      return (
        <div className="w-full py-10 px-4 bg-stone-100/70 dark:bg-stone-950/70">
          <WaitlistAction />
        </div>
      );
    default:
      return (
        <div className="p-10 text-center text-sm text-[var(--ink-muted)]">
          Preview unavailable for {slug}.
        </div>
      );
  }
}
