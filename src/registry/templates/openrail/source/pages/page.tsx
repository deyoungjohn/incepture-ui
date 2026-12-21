import type { Metadata } from "next";
import { ChainsMarquee, Faq, Features, Showcase } from "@or/components/landing/more";
import { LandingNav } from "@or/components/landing/nav";
import { Reveal } from "@or/components/motion/reveal";
import { Stats } from "@or/components/landing/stats";
import { PROOF_ROWS } from "@or/lib/proof-data";
import {
  Band,
  DashboardShot,
  Global,
  Growth,
  Hero,
  LandingFooter,
  OnChain,
  TwoCards,
} from "@or/components/landing/sections";



// The onchain strip reads the Proof data again at most once a minute.
export default function Landing() {
  const rows = PROOF_ROWS;
  return (
    <div className="min-h-dvh bg-bg text-text">
      <LandingNav />
      <main>
        <Hero />
        <Reveal>
          <ChainsMarquee />
        </Reveal>
        <DashboardShot />
        <TwoCards />
        <Reveal>
          <Global />
        </Reveal>
        <Growth />
        <Features />
        <Showcase />
        <Reveal>
          <Band />
        </Reveal>
        <Stats proof={rows} />
        <Reveal>
          <OnChain proof={rows} />
        </Reveal>
        <Faq />
      </main>
      <LandingFooter />
    </div>
  );
}
