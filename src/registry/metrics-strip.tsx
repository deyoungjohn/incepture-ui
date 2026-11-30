export interface MetricItem {
  index: string;
  value: string;
  label: string;
  detail: string;
}

export interface MetricsStripProps {
  items?: MetricItem[];
}

const DEFAULT_METRICS: MetricItem[] = [
  {
    index: "01",
    value: "< 50ms",
    label: "Edge latency",
    detail: "Globally cached responses with instant regional routing.",
  },
  {
    index: "02",
    value: "0 KB",
    label: "Runtime bloat",
    detail: "Server Components ship zero client JavaScript by default.",
  },
  {
    index: "03",
    value: "100%",
    label: "Type-safe",
    detail: "End-to-end TypeScript props with clean defaults.",
  },
  {
    index: "04",
    value: "1 cmd",
    label: "CLI import",
    detail: "Drop directly into any Next.js + Tailwind repository.",
  },
];

export function MetricsStrip({ items = DEFAULT_METRICS }: MetricsStripProps) {
  return (
    <section className="w-full bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100 border-y border-stone-200 dark:border-stone-800">
      <div className="mx-auto max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-200 dark:divide-stone-800">
        {items.map((item) => (
          <div key={item.index} className="p-6 lg:p-8">
            <span className="font-mono text-xs text-orange-700 dark:text-orange-400">
              {item.index}
            </span>
            <p className="mt-4 text-3xl font-semibold tracking-[-0.03em] tabular-nums">
              {item.value}
            </p>
            <p className="mt-1 text-sm font-medium text-stone-900 dark:text-stone-100">
              {item.label}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
