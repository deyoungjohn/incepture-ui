import type { Metadata } from "next";
import { templateFonts } from "../template-fonts";
import { PlumbLanding } from "./landing-page";

export const metadata: Metadata = { title: "Plumb" };

export default function TemplatePage() {
  return (
    <div className={templateFonts}>
      <PlumbLanding />
    </div>
  );
}
