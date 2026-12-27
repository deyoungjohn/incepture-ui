"use client";

import { useState } from "react";
import { Check, CreditCard, Database, Gift, Mail, MessageCircle, Send, ShoppingBag, Smartphone, Zap } from "lucide-react";
import { ActionLink } from "./shared";

const TILES = [
  { Icon: Mail, color: "#f4633a", x: -135, y: -54 },
  { Icon: MessageCircle, color: "#3aa7e0", x: -54, y: -135 },
  { Icon: Send, color: "#1c5a70", x: -135, y: 27 },
  { Icon: Gift, color: "#d6a800", x: -54, y: -54 },
  { Icon: ShoppingBag, color: "#e3262e", x: -54, y: 27 },
  { Icon: CreditCard, color: "#f0705c", x: 27, y: -54 },
  { Icon: Smartphone, color: "#6c3cf0", x: -54, y: 108 },
  { Icon: Database, color: "#8420cc", x: 27, y: 27 },
];

const LAYERS = [
  {
    name: "Signal Studio",
    marker: "bg-[var(--ss-ink)]",
    body: "Agents that research, plan, build, and check each campaign, working across the channels and tools you already run and handing each step to the right person.",
  },
  {
    name: "Signal Decisioning",
    marker: "bg-[var(--ss-cobalt)]",
    body: "Ranks the next best message for each visitor the moment something changes, so every touchpoint feels considered no matter how many people you reach.",
  },
  {
    name: "Data & Context",
    marker: "bg-[#8f8f86]",
    body: "Profiles, events, and warehouse tables joined into one shared memory that knows your business and is refreshed on every run.",
  },
];

const PRODUCTS = [
  {
    name: "Signal Studio",
    tone: "bg-[var(--ss-band)]",
    bolt: "text-[#232323]",
    body: "The workspace where growth teams and agents plan, build, and ship campaigns together.",
    pricing: "Usage-based pricing",
    capabilities: ["Ready-made connections", "Playbooks & workflows", "Scheduled runs for recurring work", "Approval loops", "Limits & audit history"],
    included: ["Onboarding & integrations", "Role-based access", "Enterprise grade security & uptime", "A dedicated team of product experts"],
  },
  {
    name: "Signal Decisioning",
    tone: "bg-[var(--ss-cobalt)]",
    bolt: "text-[var(--ss-cobalt)]",
    body: "The engine that works out what each customer needs next and delivers it as it happens.",
    pricing: "Priced by the decisions you make",
    capabilities: ["Feature store", "Model library", "Live personalization", "Multi-model testing", "Adjustable goals & weights", "Built-in global holdout group", "Limits & audit history"],
    included: ["Onboarding & integrations", "Role-based access", "Enterprise grade security & uptime", "A dedicated team of product experts", "Unlimited seats", "Custom service levels"],
  },
];

function PlaneLabel({ children }: { children: string }) {
  return (
    <span className="absolute top-1/2 left-[346px] flex h-0 w-0 items-center justify-center">
      <span className="-rotate-90 text-[21px] tracking-[-0.02em] whitespace-nowrap">{children}</span>
    </span>
  );
}

function LayerStack({ active }: { active: number | null }) {
  const lift = (index: number) => ({ translate: active === index ? "0 -16px" : "0 0" });
  return (
    <div className="relative h-[330px] @lg:h-[520px]" aria-hidden="true">
      <div className="absolute top-0 left-1/2 h-[560px] w-[560px] origin-top -translate-x-1/2 scale-[0.56] @lg:scale-100">
        <div className="ss-layer absolute inset-x-0 top-[200px]" style={lift(2)}>
          <div className="ss-plane bg-[#efeee4] text-[#232323] shadow-[7px_7px_0_#e2e1d6,40px_40px_40px_rgb(35_35_20_/_0.16)]">
            <PlaneLabel>Data &amp; Context</PlaneLabel>
          </div>
        </div>
        <div className="ss-layer absolute inset-x-0 top-[100px]" style={lift(1)}>
          <div className="ss-plane ss-plane-dots [--ss-plane-fill:linear-gradient(#2f4fff,#2f4fff)] text-white shadow-[7px_7px_0_#7f95ff,24px_24px_40px_rgb(20_20_10_/_0.22)]">
            <PlaneLabel>Decisioning</PlaneLabel>
          </div>
        </div>
        <div className="ss-layer absolute inset-x-0 top-0" style={lift(0)}>
          <div className="ss-plane ss-plane-dots [--ss-plane-fill:linear-gradient(135deg,rgb(90_90_88_/_0.97),rgb(74_74_72_/_0.95)_45%,rgb(24_30_66_/_0.92))] text-white shadow-[7px_7px_0_rgb(60_60_58_/_0.95)]">
            {TILES.map(({ Icon, color, x, y }) => (
              <span
                key={color}
                className="absolute flex h-16 w-16 items-center justify-center rounded-2xl shadow-[4px_4px_8px_rgb(0_0_0_/_0.35)]"
                style={{ background: color, left: 167 + x, top: 167 + y }}
              >
                <Icon className="h-8 w-8 -rotate-45" />
              </span>
            ))}
            <PlaneLabel>Signal Studio</PlaneLabel>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Platform() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section id="platform" className="py-12 @5xl:pt-[128px] @5xl:pb-[60px]">
      <div className="ss-wrap space-y-4">
        <div className="rounded-3xl border-2 border-[var(--ss-line)] bg-[var(--ss-surface)] px-5 py-8 @5xl:px-10 @5xl:pt-[48px] @5xl:pb-[90px]">
          <div className="grid gap-x-10 gap-y-6 @5xl:grid-cols-[1fr_442px]">
            <h2 className="ss-title @5xl:pt-1.5">
              The growth stack,
              <br />
              rebuilt
            </h2>
            <p className="text-lg leading-6 tracking-[-0.01em] text-[var(--ss-muted)] @5xl:text-2xl @5xl:leading-[31px]">
              Signal Studio and Signal Decisioning take over the handoffs, bring scattered teams into one place,
              and leave people with the strategy while each customer gets their own experience.
            </p>
            <div className="@5xl:mt-[74px]">
              <LayerStack active={active} />
            </div>
            <div className="@5xl:pt-[96px]">
              <p className="font-mono text-sm leading-[18px] text-[var(--ss-muted)] uppercase">
                One platform, three layers
                <br />— made for growth teams
              </p>
              <ul className="mt-8 space-y-8 @5xl:mt-[36px] @5xl:space-y-[33px]">
                {LAYERS.map((layer, index) => (
                  <li
                    key={layer.name}
                    className="relative pl-4"
                    onPointerEnter={() => setActive(index)}
                    onPointerLeave={() => setActive(null)}
                  >
                    <span className={`absolute top-2 left-0 h-1.5 w-1.5 ${layer.marker}`} />
                    <h3 className="text-2xl leading-7 tracking-[-0.02em]">{layer.name}</h3>
                    <p className="mt-1.5 text-base leading-[21px] tracking-[-0.01em] text-[var(--ss-muted)]">{layer.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {PRODUCTS.map((product) => (
          <article
            key={product.name}
            className={`grid gap-x-8 gap-y-8 rounded-3xl px-4 py-9 text-[var(--ss-cream)] @5xl:grid-cols-[1fr_253px_245px] @5xl:p-10 ${product.tone}`}
          >
            <div>
              <h3 className="text-[32px] leading-none tracking-[-0.04em] @5xl:text-[clamp(48px,5cqw,64px)]">{product.name}</h3>
              <p className="mt-5 max-w-[510px] text-lg leading-6 tracking-[-0.01em] @5xl:mt-7 @5xl:text-xl @5xl:leading-[26px]">
                {product.body}
              </p>
              <p className="mt-6 font-mono text-sm uppercase">{product.pricing}</p>
              <ActionLink href="#cta" tone="white" className="mt-6">
                Request a Demo
              </ActionLink>
            </div>
            <div>
              <h4 className="font-mono text-sm uppercase">Capabilities</h4>
              <ul className="mt-4 space-y-3 text-base leading-[21px] tracking-[-0.01em]">
                {product.capabilities.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#efefe3] ${product.bolt}`}>
                      <Zap className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-sm uppercase">Included</h4>
              <ul className="mt-4 space-y-3 text-base leading-[21px] tracking-[-0.01em]">
                {product.included.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--ss-green)] text-[#14351b]">
                      <Check className="h-2.5 w-2.5 stroke-[4]" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
