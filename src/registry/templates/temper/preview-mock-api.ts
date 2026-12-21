import { CURATED_EQUITY_POOLS, type OhlcvBar, type BasisSnapshot } from "@temper/core";

export function buildDemoBars(basePrice = 142.5, count = 120): OhlcvBar[] {
  const nowSec = 1797600000;
  const startSec = nowSec - count * 3600;
  const bars: OhlcvBar[] = [];
  let price = basePrice;
  for (let i = 0; i < count; i++) {
    const wave = Math.sin(i * 0.23) * 1.4 + Math.cos(i * 0.09) * 0.8;
    const open = Number(price.toFixed(2));
    const close = Number((price + wave * 0.45).toFixed(2));
    const high = Number((Math.max(open, close) + 0.65 + Math.abs(Math.sin(i)) * 0.5).toFixed(2));
    const low = Number((Math.min(open, close) - 0.6 - Math.abs(Math.cos(i)) * 0.45).toFixed(2));
    price = Math.max(20, close);
    bars.push({
      timestampSec: startSec + i * 3600,
      open,
      high,
      low,
      close,
      volumeUsd: Math.round(12000 + Math.abs(Math.sin(i * 0.7)) * 28000),
      regime: i % 24 < 8 ? "off-hours" : "regular",
    } as unknown as OhlcvBar);
  }
  return bars;
}

export function buildDemoBasis(bars: OhlcvBar[]): BasisSnapshot {
  const last = bars[bars.length - 1];
  return {
    poolAddress: CURATED_EQUITY_POOLS[0]?.poolAddress ?? "",
    dexPriceUsd: last?.close ?? 142.5,
    referencePriceUsd: Number(((last?.close ?? 142.5) * 0.9982).toFixed(2)),
    basisBps: 18,
    marketStatus: "open",
    isOffHours: false,
    updatedAt: "2026-12-18T14:00:00.000Z",
  } as unknown as BasisSnapshot;
}

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

export function handleTemperApiRequest(urlStr: string): Response | null {
  let pathname = urlStr;
  try {
    pathname = new URL(urlStr, window.location.origin).pathname;
  } catch {
    pathname = urlStr.split("?")[0] ?? urlStr;
  }
  if (!pathname.startsWith("/api/")) return null;

  if (pathname === "/api/stats") {
    return json(200, {
      totalTransactions: 91,
      guardedSwaps: 70,
      policyPdas: 15,
      blockedPct: 0,
      swaps: [],
      pdas: [],
    });
  }
  if (pathname.startsWith("/api/ohlcv") || pathname.startsWith("/api/market")) {
    const bars = buildDemoBars();
    return json(200, { bars, basis: buildDemoBasis(bars), pools: CURATED_EQUITY_POOLS });
  }
  if (pathname.startsWith("/api/pools")) {
    return json(200, { pools: CURATED_EQUITY_POOLS });
  }
  if (pathname.startsWith("/api/bots")) {
    return json(200, { bots: [] });
  }
  if (pathname.startsWith("/api/passports")) {
    return json(200, { passports: [] });
  }
  return json(200, { ok: true });
}
