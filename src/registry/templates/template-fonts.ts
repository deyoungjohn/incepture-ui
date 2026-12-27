import { Geist_Mono, Inter } from "next/font/google";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const templateFonts = `${inter.variable} ${geistMono.variable}`;
