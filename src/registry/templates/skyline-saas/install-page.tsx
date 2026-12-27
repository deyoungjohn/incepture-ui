import { Suspense } from "react";
import type { Metadata } from "next";
import { geistMono, instrumentSerif, inter } from "./fonts";
import { SkylinePreview } from "./skyline-preview";

export const metadata: Metadata = { title: "Skyline" };

type Props = { params: Promise<{ path?: string[] }> };

async function TemplateRoute({ params }: Props) {
  const { path = [] } = await params;
  return <SkylinePreview subpath={path} />;
}

export default function TemplatePage({ params }: Props) {
  return (
    <div className={`${inter.variable} ${instrumentSerif.variable} ${geistMono.variable} [font-family:var(--font-inter),ui-sans-serif,system-ui,sans-serif]`}>
      <Suspense fallback={null}>
        <TemplateRoute params={params} />
      </Suspense>
    </div>
  );
}
