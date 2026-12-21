import {
  buildEmptyHeatmap,
  getInitialOverviewSnapshot,
  getInitialPayoutsSnapshot,
  type OverviewSnapshot,
  type PaymentRow,
  type PayoutsSnapshot,
} from "@ct/lib/dashboard/mock-data";

// Matches live cartly.incepture.dev demo workspace numbers verbatim (no duplicate asset units).
const DEMO_PAYMENTS: PaymentRow[] = [
  {
    id: "ord_475e44a87f8c94099175706e90d8c5df",
    productTitle: "Fiber Commerce Playbook",
    productType: "DIGITAL",
    asset: "CUSD",
    amountDisplay: "5.00",
    status: "PAID",
    fulfillmentStatus: "DELIVERED_CRYPTOGRAPHICALLY",
    paymentHash: "0x4f5d3228d960e81c4392aa11bb22cc33dd44ee55ff6677889900aabb746bf533",
    explorerUrl: "https://pudge.explorer.nervos.org/transaction/0x4f5d3228d960e81c4392aa11bb22cc33dd44ee55ff6677889900aabb746bf533",
    buyerName: "Demo Buyer",
    buyerEmail: null,
    createdAt: "2026-12-18T21:18:00Z",
  },
  {
    id: "ord_81bc19a3d2e441098a3f9c02d71f6612",
    productTitle: "SEA Fintech UI Kit",
    productType: "DIGITAL",
    asset: "CKB",
    amountDisplay: "10.00",
    status: "PAID",
    fulfillmentStatus: "DELIVERED_CRYPTOGRAPHICALLY",
    paymentHash: "0x2bd80b4df770fc7c1f3caa11bb22cc33dd44ee55ff6677889900aabbccddeeff",
    explorerUrl: "https://pudge.explorer.nervos.org/transaction/0x2bd80b4df770fc7c1f3caa11bb22cc33dd44ee55ff6677889900aabbccddeeff",
    buyerName: "Demo Buyer",
    buyerEmail: null,
    createdAt: "2026-12-17T15:04:00Z",
  },
  {
    id: "ord_c902a1f4b8e74c519b71c6f820aa3319",
    productTitle: "SEA Fintech UI Kit",
    productType: "DIGITAL",
    asset: "CKB",
    amountDisplay: "10.00",
    status: "PAID",
    fulfillmentStatus: "DELIVERED_CRYPTOGRAPHICALLY",
    paymentHash: "0x7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d",
    explorerUrl: "https://pudge.explorer.nervos.org/transaction/0x7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d",
    buyerName: "Demo Buyer",
    buyerEmail: null,
    createdAt: "2026-12-15T11:22:00Z",
  },
  {
    id: "ord_d441b8e2f1a943c79e0f123456789abc",
    productTitle: "SEA Fintech UI Kit",
    productType: "DIGITAL",
    asset: "CKB",
    amountDisplay: "10.00",
    status: "PAID",
    fulfillmentStatus: "DELIVERED_CRYPTOGRAPHICALLY",
    paymentHash: "0x9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    explorerUrl: "https://pudge.explorer.nervos.org/transaction/0x9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    buyerName: "Demo Buyer",
    buyerEmail: null,
    createdAt: "2026-12-13T09:10:00Z",
  },
  {
    id: "ord_f981c7a4e3b240d68a1f987654321def",
    productTitle: "SEA Fintech UI Kit",
    productType: "DIGITAL",
    asset: "CKB",
    amountDisplay: "10.00",
    status: "PAID",
    fulfillmentStatus: "DELIVERED_CRYPTOGRAPHICALLY",
    paymentHash: "0x3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a2b",
    explorerUrl: "https://pudge.explorer.nervos.org/transaction/0x3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a2b",
    buyerName: "Demo Buyer",
    buyerEmail: null,
    createdAt: "2026-12-11T16:45:00Z",
  },
];

export function getPopulatedOverviewSnapshot(): OverviewSnapshot {
  const base = getInitialOverviewSnapshot();
  const heat = buildEmptyHeatmap(new Date());
  // Only mark 5 completed sales in the most recent week column (matches live).
  const lastWeek = heat.weeks[heat.weeks.length - 1];
  if (lastWeek) {
    let placed = 0;
    for (let d = 0; d < lastWeek.length && placed < 3; d++) {
      if (lastWeek[d]) {
        const level = (placed === 0 ? 5 : placed === 1 ? 3 : 2) as 2 | 3 | 5;
        lastWeek[d] = { level, title: `${placed === 0 ? 2 : 1} settled sale` };
        placed++;
      }
    }
  }
  const prevWeek = heat.weeks[heat.weeks.length - 2];
  if (prevWeek) {
    for (let d = 1; d < prevWeek.length; d += 3) {
      if (prevWeek[d]) prevWeek[d] = { level: 2, title: "1 settled sale" };
    }
  }
  heat.total = 5;

  const assets = [
    {
      asset: "CKB" as const,
      rail: "Fiber native CKB",
      amount: 40,
      amountDisplay: "40 CKB",
      revenueUsd: 0.4,
      payments: 4,
    },
    {
      asset: "CUSD" as const,
      rail: "Fiber xUDT CUSD",
      amount: 5,
      amountDisplay: "5 CUSD",
      revenueUsd: 5.0,
      payments: 1,
    },
  ];

  const stats = {
    checkouts: 5,
    finished: 5,
    checkoutsPaid: 5,
    paidFirstTry: 5,
    refunds: 0,
    expiredOrFailed: 0,
    revenueUsd: 5.4,
    revenueByAsset: { CKB: 40, RUSD: 0, CUSD: 5, SUSD: 0 },
    previousRevenueUsd: 0,
    previousCheckoutsPaid: 0,
    assets,
  };

  return {
    ...base,
    heatmap: heat,
    kpis: {
      revenueUsd: 5.4,
      revenueByAsset: { CKB: 40, RUSD: 0, CUSD: 5, SUSD: 0 },
      paidPayments: 5,
      digitalUnlocks: 5,
      activeProducts: 2,
    },
    assets,
    latestPayments: DEMO_PAYMENTS,
    allOrders: DEMO_PAYMENTS,
    periods: {
      "7d": {
        ...base.periods["7d"],
        ...stats,
        series: base.periods["7d"].series.map((p, i, arr) =>
          i === arr.length - 2
            ? { ...p, ckb: 20, cusd: 5, paid: 3, created: 3, revenueUsd: 5.2 }
            : i === arr.length - 1
              ? { ...p, ckb: 20, cusd: 0, paid: 2, created: 2, revenueUsd: 0.2 }
              : p,
        ),
      },
      "30d": {
        ...base.periods["30d"],
        ...stats,
        series: base.periods["30d"].series.map((p, i, arr) =>
          i === arr.length - 3
            ? { ...p, ckb: 20, cusd: 0, paid: 2, created: 2, revenueUsd: 0.2 }
            : i === arr.length - 2
              ? { ...p, ckb: 10, cusd: 5, paid: 2, created: 2, revenueUsd: 5.1 }
              : i === arr.length - 1
                ? { ...p, ckb: 10, cusd: 0, paid: 1, created: 1, revenueUsd: 0.1 }
                : p,
        ),
      },
      "12m": {
        ...base.periods["12m"],
        ...stats,
        series: base.periods["12m"].series.map((p, i, arr) =>
          i === arr.length - 1
            ? { ...p, ckb: 40, cusd: 5, paid: 5, created: 5, revenueUsd: 5.4 }
            : p,
        ),
      },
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
