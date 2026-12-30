import { Cascadia_Mono } from "next/font/google";

const cascadiaMono = Cascadia_Mono({
  variable: "--font-cascadia-mono",
  subsets: ["latin"],
  display: "swap",
});

export const culvertFont = cascadiaMono.variable;
