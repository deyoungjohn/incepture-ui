import type { Metadata } from "next";
import { templateFonts } from "../template-fonts";
import { SignalStudioLanding } from "./landing-page";

export const metadata: Metadata = { title: "Signal Studio" };

export default function TemplatePage() {
  return (
    <div className={templateFonts}>
      <SignalStudioLanding />
    </div>
  );
}
