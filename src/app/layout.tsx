import type { Metadata } from "next";
import { Inter, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ui.incepture.dev"),
  title: {
    default: "Incepture UI — Reusable Sections, Components & Server Blocks",
    template: "%s — Incepture UI",
  },
  description:
    "Copy-paste and CLI-importable React + Tailwind sections, UI components, and full-stack Next.js server blocks built for rapid shipping and hackathons.",
  authors: [{ name: "Young John", url: "https://incepture.dev" }],
  icons: {
    icon: [
      { url: "/incepture.svg", type: "image/svg+xml" },
      { url: "/incepture.png", type: "image/png" },
    ],
    apple: "/incepture.png",
  },
  openGraph: {
    type: "website",
    url: "https://ui.incepture.dev",
    title: "Incepture UI — Reusable Sections, Components & Server Blocks",
    description:
      "Copy-paste and CLI-importable React + Tailwind sections, UI components, and full-stack Next.js server blocks.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} ${instrumentSerif.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--ink)]">
        {children}
      </body>
    </html>
  );
}
