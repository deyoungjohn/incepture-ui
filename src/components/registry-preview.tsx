"use client";

import { OpenRailEmbeddedPreview } from "@/registry/templates/openrail/openrail-preview";
import { CartlyEmbeddedPreview } from "@/registry/templates/cartly/cartly-preview";
import { TemperEmbeddedPreview } from "@/registry/templates/temper/temper-preview";
import { SignalStudioLanding } from "@/registry/templates/signal-studio/landing-page";
import { CulvertLanding } from "@/registry/templates/culvert-devtool/landing-page";
import { PlumbLanding } from "@/registry/templates/plumb-agentic/landing-page";
import { ObsidianCryptoLanding } from "@/registry/templates/obsidian-crypto/landing-page";
import { SkylineSaasLanding } from "@/registry/templates/skyline-saas/landing-page";
import { SupportAlwaysOnCta } from "@/registry/support-always-on-cta";
import { HowItWorksFlip } from "@/registry/how-it-works-flip";
import { OpenrailGlobeHero } from "@/registry/openrail-globe-hero";
import { OpenrailRingCarousel } from "@/registry/openrail-ring-carousel";
import { TemperClosingCta } from "@/registry/temper-closing-cta";
import { OpenrailBandCta } from "@/registry/openrail-band-cta";
import { TemperTrustShowcase } from "@/registry/temper-trust-showcase";
import { AuroraHero } from "@/registry/aurora-hero";
import { RotatingLogoSphere } from "@/registry/rotating-logo-sphere";
import { ExchangeDashboard } from "@/registry/exchange-dashboard";
import { PrismPillars } from "@/registry/prism-pillars";
import { SpotlightCarousel } from "@/registry/spotlight-carousel";
import { FaqAccordion } from "@/registry/faq-accordion";
import { ArchitecturalFooter } from "@/registry/architectural-footer";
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
  heroOnly = false,
}: {
  slug: string;
  accentColor?: string;
  heroOnly?: boolean;
}) {
  switch (slug) {
    case "openrail":
      return <OpenRailEmbeddedPreview heroOnly={heroOnly} />;
    case "cartly":
      return <CartlyEmbeddedPreview />;
    case "temper":
      return <TemperEmbeddedPreview heroOnly={heroOnly} />;
    case "signal-studio":
      return <SignalStudioLanding embedded />;
    case "culvert-devtool":
      return <CulvertLanding embedded />;
    case "plumb-agentic":
      return <PlumbLanding embedded />;
    case "obsidian-crypto":
      return <ObsidianCryptoLanding />;
    case "skyline-saas":
      return <SkylineSaasLanding />;
    case "support-always-on-cta":
      return <SupportAlwaysOnCta />;
    case "how-it-works-flip":
      return <HowItWorksFlip />;
    case "openrail-globe-hero":
      return <OpenrailGlobeHero />;
    case "openrail-ring-carousel":
      return <OpenrailRingCarousel />;
    case "temper-closing-cta":
      return <TemperClosingCta />;
    case "openrail-band-cta":
      return <OpenrailBandCta />;
    case "temper-trust-showcase":
      return <TemperTrustShowcase />;
    case "aurora-fluted-hero":
    case "aurora-hero":
      return <AuroraHero accentColor={accentColor} />;
    case "rotating-logo-sphere":
      return <RotatingLogoSphere />;
    case "exchange-dashboard":
      return <ExchangeDashboard accentColor={accentColor} />;
    case "prism-pillars":
      return <PrismPillars />;
    case "spotlight-carousel":
      return <SpotlightCarousel />;
    case "faq-accordion":
      return <FaqAccordion />;
    case "architectural-footer":
      return <ArchitecturalFooter />;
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
