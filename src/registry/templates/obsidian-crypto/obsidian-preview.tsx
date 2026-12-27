"use client";

import { ObsidianCryptoLanding } from "./landing-page";
import {
  ObsidianAppShell,
  ObsidianDemoPage,
  ObsidianDocsPage,
  ObsidianHowItWorksPage,
} from "./subpages";

const BASE_PATH = "/templates/obsidian-crypto/preview";

export function ObsidianPreview({ subpath }: { subpath: string[] }) {
  const props = { basePath: BASE_PATH, subpath };
  switch (subpath[0]) {
    case "app":
      return <ObsidianAppShell {...props} />;
    case "how-it-works":
      return <ObsidianHowItWorksPage {...props} />;
    case "demo":
      return <ObsidianDemoPage {...props} />;
    case "docs":
      return <ObsidianDocsPage {...props} />;
    default:
      return <ObsidianCryptoLanding basePath={BASE_PATH} />;
  }
}
