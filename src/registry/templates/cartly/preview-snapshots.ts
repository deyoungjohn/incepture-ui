import {
  buildEmptyHeatmap,
  getInitialOverviewSnapshot,
  getInitialPayoutsSnapshot,
  type OverviewSnapshot,
  type PaymentRow,
  type PayoutsSnapshot,
} from "@ct/lib/dashboard/mock-data";

const DEMO_PAYMENTS: PaymentRow[] = [
  {
    id: "ord_475e44a87f8c94099175706e90d8c5df",
    productTitle: "SEA Fintech UI Kit",
    productType: "DIGITAL",
    asset: "CKB",
    amountDisplay: "10.00 CKB",
    status: "PAID",
    fulfillmentStatus: "DELIVERED_CRYPTOGRAPHICALLY",
    paymentHash: "0x9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    explorerUrl: "https://pudge.explorer.nervos.org/transaction/0x9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    buyerName: "Raka Pratama",
    buyerEmail: "raka@example.com",
    createdAt: "2026-12-19T14:22:10Z",
  },
  {
    id: "ord_81bc19a3d2e441098a3f9c02d71f6612",
    productTitle: "Fiber Commerce Playbook",
    productType: "DIGITAL",
    asset: "CUSD",
    amountDisplay: "5.00 CUSD",
    status: "PAID",
    fulfillmentStatus: "DELIVERED_CRYPTOGRAPHICALLY",
    paymentHash: "0x4a5b6c7d8e9f0123456789abcdef0123456789abcdef0123456789abcdef0123",
    explorerUrl: "https://pudge.explorer.nervos.org/transaction/0x4a5b6c7d8e9f0123456789abcdef0123456789abcdef0123456789abcdef0123",
    buyerName: "Siti Rahma",
    buyerEmail: "siti@example.com",
    createdAt: "2026-12-17T09:15:40Z",
  },
  {
    id: "ord_c902a1f4b8e74c519b71c6f820aa3319",
    productTitle: "SEA Fintech UI Kit",
    productType: "DIGITAL",
    asset: "CKB",
    amountDisplay: "80.00 CKB",
    status: "PAID",
    fulfillmentStatus: "DELIVERED_CRYPTOGRAPHICALLY",
    paymentHash: "0x7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d",
    explorerUrl: "https://pudge.explorer.nervos.org/transaction/0x7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d",
    buyerName: "Darma Wijaya",
    buyerEmail: "darma@example.com",
    createdAt: "2026-12-14T16:45:00Z",
  },
];

export function getPopulatedOverviewSnapshot(): OverviewSnapshot {
  const base = getInitialOverviewSnapshot();
  const heat = buildEmptyHeatmap(new Date());
  // Light up a handful of realistic activity cells across the 52-week grid
  let total = 0;
  for (let w = Math.max(0, heat.weeks.length - 16); w < heat.weeks.length; w++) {
    const col = heat.weeks[w];
    if (!col) continue;
    for (let d = 0; d < col.length; d++) {
      const cell = col[d];
      if (!cell) continue;
      if ((w + d) % 3 === 0) {
        const level = (((w * 3 + d) % 5) + 1) as 1 | 2 | 3 | 4 | 5;
        col[d] = { level, title: `${level} settled sale${level > 1 ? "s" : ""}` };
        total += level;
      }
    }
  }
  heat.total = total;

  const assets = [
    { asset: "CKB" as const, rail: "Fiber Pudge", amount: 90, amountDisplay: "90 CKB", revenueUsd: 0.9, payments: 2 },
    { asset: "CUSD" as const, rail: "Fiber Pudge", amount: 5, amountDisplay: "5 CUSD", revenueUsd: 5.0, payments: 1 },
  ];

  const stats = {
    checkouts: 6,
    finished: 3,
    checkoutsPaid: 3,
    paidFirstTry: 3,
    refunds: 0,
    expiredOrFailed: 1,
    revenueUsd: 5.9,
    revenueByAsset: { CKB: 90, RUSD: 0, CUSD: 5, SUSD: 0 },
    previousRevenueUsd: 2.5,
    previousCheckoutsPaid: 1,
    assets,
  };

  return {
    ...base,
    heatmap: heat,
    kpis: {
      revenueUsd: 5.9,
      revenueByAsset: { CKB: 90, RUSD: 0, CUSD: 5, SUSD: 0 },
      paidPayments: 3,
      digitalUnlocks: 3,
      activeProducts: 2,
    },
    assets,
    latestPayments: DEMO_PAYMENTS,
    allOrders: DEMO_PAYMENTS,
    periods: {
      "7d": { ...base.periods["7d"], ...stats, series: base.periods["7d"].series.map((p, i) => ({ ...p, ckb: i === 2 ? 10 : i === 5 ? 80 : 0, cusd: i === 4 ? 5 : 0, paid: i === 2 || i === 4 || i === 5 ? 1 : 0, created: i % 2 === 0 ? 1 : 0, revenueUsd: i === 4 ? 5 : i === 2 ? 0.1 : i === 5 ? 0.8 : 0 })) },
      "30d": { ...base.periods["30d"], ...stats, series: base.periods["30d"].series.map((p, i) => ({ ...p, ckb: i === 4 ? 80 : i === 8 ? 10 : 0, cusd: i === 6 ? 5 : 0, paid: i === 4 || i === 6 || i === 8 ? 1 : 0, created: i % 3 === 0 ? 1 : 0, revenueUsd: i === 6 ? 5 : i === 4 ? 0.8 : i === 8 ? 0.1 : 0 })) },
      "12m": { ...base.periods["12m"], ...stats, series: base.periods["12m"].series.map((p, i) => ({ ...p, ckb: i === base.periods["12m"].series.length - 1 ? 90 : 0, cusd: i === base.periods["12m"].series.length - 1 ? 5 : 0, paid: i === base.periods["12m"].series.length - 1 ? 3 : 0, created: i === base.periods["12m"].series.length - 1 ? 6 : 0, revenueUsd: i === base.periods["12m"].series.length - 1 ? 5.9 : 0 })) },
    },
  };
}

export function getPopulatedPayoutsSnapshot(): PayoutsSnapshot {
  const base = getInitialPayoutsSnapshot();
  return {
    ...base,
    pending: 0,
    completed: 0,
    failed: 0,
    sentTotalUsd: 0,
    availableByAsset: {
      CUSD: 5,
      CKB: 90,
      RUSD: 0,
      SUSD: 0,
    },
    usingCustomFnn: false,
  };
}
