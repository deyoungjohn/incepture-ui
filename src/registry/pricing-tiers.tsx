"use client";

import { useState } from "react";
import { Check } from "lucide-react";

interface Tier {
  name: string;
  tagline: string;
  monthly: number;
  annual: number;
  featured?: boolean;
  cta: string;
  features: string[];
}

const TIERS: Tier[] = [
  {
    name: "Hobby",
    tagline: "For weekend hacks and personal experiments.",
    monthly: 0,
    annual: 0,
    cta: "Start free",
    features: [
      "Up to 3 active projects",
      "Community support",
      "Automatic preview URLs",
      "100 GB bandwidth / month",
    ],
  },
  {
    name: "Pro",
    tagline: "For indie makers shipping real products.",
    monthly: 19,
    annual: 15,
    featured: true,
    cta: "Upgrade to Pro",
    features: [
      "Unlimited projects & domains",
      "Serverless & edge functions",
      "Real-time logs & analytics",
      "Priority email support",
    ],
  },
  {
    name: "Team",
    tagline: "For small teams collaborating in production.",
    monthly: 49,
    annual: 39,
    cta: "Contact sales",
    features: [
      "Up to 10 team seats included",
      "Role-based access controls",
      "SSO / SAML authentication",
      "99.99% uptime SLA",
    ],
  },
];

export function PricingTiers() {
  const [annual, setAnnual] = useState(true);

  return (
    <section className="w-full bg-stone-50 px-6 py-16 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-stone-200 pb-8 dark:border-stone-800">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-orange-700 dark:text-orange-400">
              Pricing
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-[-0.035em]">
              Simple, predictable plans.
            </h2>
          </div>

          <div
            className="inline-flex self-start rounded-lg border border-stone-200 bg-white p-1 dark:border-stone-800 dark:bg-stone-900"
            role="group"
            aria-label="Billing interval"
          >
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition ${
                !annual
                  ? "bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-950"
                  : "text-stone-600 hover:text-stone-900 dark:text-stone-400"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition ${
                annual
                  ? "bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-950"
                  : "text-stone-600 hover:text-stone-900 dark:text-stone-400"
              }`}
            >
              Annual <span className="opacity-75">(-20%)</span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TIERS.map((tier) => {
            const price = annual ? tier.annual : tier.monthly;
            return (
              <div
                key={tier.name}
                className={`flex flex-col justify-between rounded-xl border p-6 transition ${
                  tier.featured
                    ? "border-stone-900 bg-white shadow-md dark:border-stone-200 dark:bg-stone-900"
                    : "border-stone-200 bg-white/70 dark:border-stone-800 dark:bg-stone-900/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold tracking-tight">
                      {tier.name}
                    </h3>
                    {tier.featured && (
                      <span className="font-mono text-[11px] uppercase tracking-wider text-orange-700 dark:text-orange-400">
                        Recommended
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
                    {tier.tagline}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-4xl font-semibold tracking-tight tabular-nums">
                      ${price}
                    </span>
                    <span className="text-sm text-stone-500">/ month</span>
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-stone-200 pt-6 dark:border-stone-800">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-stone-700 dark:text-stone-300"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-600 dark:text-orange-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  className={`mt-8 w-full rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                    tier.featured
                      ? "bg-stone-900 text-stone-50 hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-white"
                      : "border border-stone-300 text-stone-900 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-100 dark:hover:bg-stone-800"
                  }`}
                >
                  {tier.cta}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
