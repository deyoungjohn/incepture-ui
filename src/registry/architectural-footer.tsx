import { ArrowUpRight } from "lucide-react";

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface ArchitecturalFooterProps {
  brand?: string;
  tagline?: string;
  columns?: FooterColumn[];
  copyright?: string;
}

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Changelog", href: "#changelog" },
      { label: "Roadmap", href: "#roadmap" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Documentation", href: "#docs" },
      { label: "Registry API", href: "#registry" },
      { label: "CLI Reference", href: "#cli" },
      { label: "Status", href: "#status" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Blog", href: "#blog" },
      { label: "Privacy", href: "#privacy" },
      { label: "Terms", href: "#terms" },
    ],
  },
];

export function ArchitecturalFooter({
  brand = "incepture.dev",
  tagline = "Small, focused software tools built for real people with real problems.",
  columns = DEFAULT_COLUMNS,
  copyright = "© Young John 2026",
}: ArchitecturalFooterProps) {
  return (
    <footer className="@container w-full bg-black text-white border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 @2xl:px-8 py-14 @2xl:py-16">
        <div className="grid grid-cols-1 @3xl:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="@3xl:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight">
              <span className="flex h-6 w-6 items-center justify-center rounded-md border border-white/20 bg-white/[0.04]">
                <span className="h-2 w-2 rounded-full bg-[#ef8a5b]" />
              </span>
              <span>{brand}</span>
            </div>
            <p className="max-w-sm text-sm text-neutral-400 leading-relaxed">
              {tagline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              All systems operational
            </div>
          </div>

          <div className="@3xl:col-span-7 grid grid-cols-2 @xl:grid-cols-3 gap-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="inline-flex items-center gap-1 transition hover:text-white"
                      >
                        <span>{link.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col @2xl:flex-row items-start @2xl:items-center justify-between gap-4 text-xs text-neutral-500">
          <p className="font-mono tabular-nums">{copyright}</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1 font-mono text-neutral-400 transition hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
