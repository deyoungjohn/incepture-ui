import { Instrument_Sans, Kode_Mono } from "next/font/google";

const instrumentSans = Instrument_Sans({ variable: "--font-instrument-sans", subsets: ["latin"], display: "swap" });
const kodeMono = Kode_Mono({ variable: "--font-kode-mono", subsets: ["latin"], display: "swap" });

export const plumbFonts = `${instrumentSans.variable} ${kodeMono.variable}`;
