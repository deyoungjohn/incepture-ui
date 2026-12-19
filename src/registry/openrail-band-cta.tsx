"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

export interface OpenrailBandCtaProps {
  heading?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

const COIN_CARDS = [
  { chain: "near", label: "NEAR", coin: "USDC", icon: "/icons/near.svg", gradient: "from-[#00c08b] to-[#3f46fe]" },
  { chain: "base", label: "Base", coin: "USDC", icon: "/icons/base.svg", gradient: "from-[#0052ff] to-[#7b8bff]" },
  { chain: "solana", label: "Solana", coin: "USDT", icon: "/icons/solana.svg", gradient: "from-[#9945ff] to-[#14f195]" },
] as const;

function PaymentToast({
  title,
  sub,
  amount,
  iconSrc,
  className = "",
}: {
  title: string;
  sub: string;
  amount: string;
  iconSrc: string;
  className?: string;
}) {
  return (
    <div
      className={`flex w-[270px] @2xl:w-[290px] items-center gap-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121216] px-3.5 py-3 text-left text-slate-900 dark:text-white shadow-xl ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={iconSrc}
        alt=""
        aria-hidden
        width={28}
        height={28}
        className="block size-7 shrink-0 rounded-full"
      />
      <div className="min-w-0 flex-1">
        <p className="text-[12.5px] font-semibold">{title}</p>
        <p className="text-[11.5px] text-slate-500 dark:text-neutral-400">{sub}</p>
      </div>
      <span className="font-mono text-[13px] font-medium text-emerald-600 dark:text-emerald-400 tabular-nums">
        {amount}
      </span>
    </div>
  );
}

export function OpenrailBandCta({
  heading = "Stablecoin Payments For Growing Businesses",
  description = "Start with an invoice, add a store when you are ready. No card fees, no chargebacks, no custody: the money moves only as the contract allows.",
  primaryCtaLabel = "Open the app",
  primaryCtaHref = "#app",
  secondaryCtaLabel = "Read the code",
  secondaryCtaHref = "https://github.com/deyoungjohn/openrail",
}: OpenrailBandCtaProps) {
  return (
    <section className="@container bg-white dark:bg-black py-10 @2xl:py-16">
      <div className="mx-auto max-w-[1240px] px-4 @2xl:px-6">
        <div className="relative isolate overflow-hidden rounded-[32px] bg-[#3f46fe] px-5 pt-14 text-center text-white @2xl:px-10 @2xl:pt-16">
          <svg
            aria-hidden
            viewBox="0 0 200 80"
            className="absolute top-40 left-8 hidden w-40 text-white/70 @3xl:block"
          >
            <path
              d="M2 60 C 40 10, 70 90, 100 40 S 160 0, 198 50"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>

          <h2 className="mx-auto max-w-[18ch] text-[clamp(28px,4vw,44px)] leading-[1.05] font-extrabold tracking-[-0.03em]">
            {heading}
          </h2>

          <p className="mx-auto mt-5 max-w-[50ch] text-[15px] @2xl:text-[18px] leading-6 @2xl:leading-7 font-normal text-white/85">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={primaryCtaHref}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-[#3f46fe] transition hover:bg-white/90"
            >
              {primaryCtaLabel} <ArrowRight aria-hidden size={16} />
            </Link>
            <a
              href={secondaryCtaHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/40 px-6 text-[15px] font-medium text-white transition hover:bg-white/10"
            >
              {secondaryCtaLabel}
            </a>
          </div>

          <div className="relative mx-auto mt-12 flex h-[230px] @2xl:h-[250px] max-w-[760px] items-end justify-center">
            {/* Fanned CoinCards */}
            <div className="relative h-[220px] @2xl:h-[240px] w-[320px] @2xl:w-[380px] translate-y-6 scale-[0.86] @2xl:scale-100 origin-bottom">
              {COIN_CARDS.map((card, i) => (
                <div
                  key={card.chain}
                  className={`absolute top-0 h-[200px] w-[150px] rounded-2xl bg-gradient-to-br p-4 text-left text-white shadow-lg ${card.gradient}`}
                  style={{
                    left: i * 112,
                    top: i * 12,
                    transform: `rotate(${(i - 1) * 6}deg)`,
                  }}
                >
                  <span className="inline-block rounded-full bg-white/90 p-0.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.icon}
                      alt=""
                      aria-hidden
                      width={22}
                      height={22}
                      className="block size-[22px] rounded-full"
                    />
                  </span>
                  <p className="mt-16 text-[26px] leading-none font-extrabold tracking-tight">
                    {card.coin}
                  </p>
                  <p className="mt-1 text-[11px] font-medium opacity-90">
                    on {card.label}
                  </p>
                </div>
              ))}
            </div>

            <PaymentToast
              className="absolute top-2 right-0 hidden @3xl:flex"
              title="Order #47 paid"
              sub="Shopify · from Polygon"
              amount="$112.00"
              iconSrc="/icons/polygon.svg"
            />
            <PaymentToast
              className="absolute bottom-10 left-0 hidden @3xl:flex"
              title="Invoice paid"
              sub="from NEAR"
              amount="$74.50"
              iconSrc="/icons/near.svg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
