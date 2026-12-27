"use client";

import { SkylineSaasLanding } from "./landing-page";
import {
  SkylineAppShell,
  SkylineDemoPage,
  SkylineDocsPage,
  SkylineHowItWorksPage,
} from "./subpages";

const BASE_PATH = "/templates/skyline-saas/preview";

export function SkylinePreview({ subpath }: { subpath: string[] }) {
  const props = { basePath: BASE_PATH, subpath };
  switch (subpath[0]) {
    case "app":
      return <SkylineAppShell {...props} />;
    case "how-it-works":
      return <SkylineHowItWorksPage {...props} />;
    case "demo":
      return <SkylineDemoPage {...props} />;
    case "docs":
      return <SkylineDocsPage {...props} />;
    default:
      return <SkylineSaasLanding basePath={BASE_PATH} />;
  }
}
