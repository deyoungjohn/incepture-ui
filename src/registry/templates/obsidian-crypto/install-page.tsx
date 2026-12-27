import { Suspense } from "react";
import type { Metadata } from "next";
import { geistMono, inter } from "./fonts";
import { ObsidianPreview } from "./obsidian-preview";

export const metadata: Metadata = { title: "Obsidian" };

type Props = { params: Promise<{ path?: string[] }> };

async function TemplateRoute({ params }: Props) {
  const { path = [] } = await params;
  return <ObsidianPreview subpath={path} />;
}

export default function TemplatePage({ params }: Props) {
  return (
    <div className={`${inter.variable} ${geistMono.variable} [font-family:var(--font-inter),ui-sans-serif,system-ui,sans-serif]`}>
      <Suspense fallback={null}>
        <TemplateRoute params={params} />
      </Suspense>
    </div>
  );
}
