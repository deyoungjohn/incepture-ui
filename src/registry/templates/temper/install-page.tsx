import { Suspense } from "react";
import type { Metadata } from "next";
import { templateFonts } from "../template-fonts";
import { TemperRealPreview } from "./temper-preview";

export const metadata: Metadata = { title: "Temper" };

type Props = { params: Promise<{ path?: string[] }> };

async function TemplateRoute({ params }: Props) {
  const { path = [] } = await params;
  return <TemperRealPreview subpath={path} />;
}

export default function TemplatePage({ params }: Props) {
  return (
    <div className={templateFonts}>
      <Suspense fallback={null}>
        <TemplateRoute params={params} />
      </Suspense>
    </div>
  );
}
