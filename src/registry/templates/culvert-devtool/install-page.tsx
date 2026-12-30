import type { Metadata } from "next";
import { templateFonts } from "../template-fonts";
import { CulvertLanding } from "./landing-page";

export const metadata: Metadata = { title: "Culvert" };

export default function TemplatePage() {
  return (
    <div className={templateFonts}>
      <CulvertLanding />
    </div>
  );
}
