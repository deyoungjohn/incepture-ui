"use client";

import { useState } from "react";
import { plumbFonts } from "./fonts";
import { Header, Hero } from "./hero";
import { Closing, Coordination, Footer, Integrations, Roles } from "./people";
import { Bottleneck, HowItWorks, Results, Systems } from "./story";
import "./tokens.css";

export function PlumbLanding({ embedded = false }: { embedded?: boolean }) {
  const [paused, setPaused] = useState(false);
  return (
    <div
      id="top"
      data-embedded={embedded || undefined}
      data-paused={paused}
      className={`pl-root @container ${plumbFonts}`}
    >
      <Header />
      <main>
        <Hero paused={paused} onToggle={() => setPaused(!paused)} />
        <Bottleneck />
        <HowItWorks />
        <Systems />
        <Results />
        <Coordination />
        <Roles />
        <Integrations />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
