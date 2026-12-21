/**
 * Cartly Template — Static / Mock Frontend Data Adapter
 * Replace these exports with your API / database queries when wiring a backend.
 */

export interface CartlyProduct {
  id: string;
  slug: string;
  title: string;
  price: number;
  asset: "CUSD" | "SUSD" | "CKB";
  sales: number;
  status: "Active" | "Paused";
  e2ee: boolean;
}

export interface CartlyOrder {
  id: string;
  date: string;
  buyer: string;
  email: string;
  product: string;
  amount: string;
  rail: string;
  status: "Settled" | "Pending";
}

export interface CartlyPayout {
  id: string;
  date: string;
  destination: string;
  amount: string;
  status: "Dispatched" | "Queued";
}

export const CARTLY_STORE = {
  merchantName: "Atelier Press",
  handle: "atelier.cartly.shop",
  totalRevenueUsd: 1000.0,
  revenueCusd: "640.00 CUSD",
  revenueSusd: "360.00 SUSD",
  revenueCkb: "14,200 CKB",
  ordersCount: 18,
  conversionRate: "4.8%",
};

export const CARTLY_PRODUCTS: CartlyProduct[] = [
  {
    id: "prod-01",
    slug: "fintech-ui-kit",
    title: "Fintech Design System Kit",
    price: 79,
    asset: "CUSD",
    sales: 8,
    status: "Active",
    e2ee: true,
  },
  {
    id: "prod-02",
    slug: "saas-motion-pack",
    title: "SaaS Motion Primitives Pack",
    price: 49,
    asset: "SUSD",
    sales: 6,
    status: "Active",
    e2ee: true,
  },
  {
    id: "prod-03",
    slug: "checkout-playbook",
    title: "Global Checkout Playbook (PDF)",
    price: 29,
    asset: "CUSD",
    sales: 4,
    status: "Paused",
    e2ee: true,
  },
];

export const CARTLY_ORDERS: CartlyOrder[] = [
  {
    id: "ORD-7821",
    date: "Dec 20, 2026",
    buyer: "Clara Vance",
    email: "clara@northstudio.co",
    product: "Fintech Design System Kit",
    amount: "79.00 CUSD",
    rail: "Fiber Instant",
    status: "Settled",
  },
  {
    id: "ORD-7820",
    date: "Dec 19, 2026",
    buyer: "Jonas Lindqvist",
    email: "jonas@gridworks.se",
    product: "SaaS Motion Primitives Pack",
    amount: "49.00 SUSD",
    rail: "Fiber Instant",
    status: "Settled",
  },
  {
    id: "ORD-7819",
    date: "Dec 18, 2026",
    buyer: "Nadia Benali",
    email: "nadia@atelier.fr",
    product: "Fintech Design System Kit",
    amount: "79.00 CUSD",
    rail: "JoyID Passkey",
    status: "Settled",
  },
  {
    id: "ORD-7818",
    date: "Dec 17, 2026",
    buyer: "Kenji Takahashi",
    email: "kenji@kumo.jp",
    product: "Global Checkout Playbook (PDF)",
    amount: "29.00 CUSD",
    rail: "Fiber Instant",
    status: "Pending",
  },
];

export const CARTLY_PAYOUTS: CartlyPayout[] = [
  { id: "PAY-309", date: "Dec 19, 2026", destination: "fiber://03a8f...92d1", amount: "450.00 CUSD", status: "Dispatched" },
  { id: "PAY-308", date: "Dec 12, 2026", destination: "fiber://03a8f...92d1", amount: "550.00 CUSD", status: "Dispatched" },
];

export const CARTLY_NOTIFICATIONS = [
  { id: "n1", title: "New sale: Fintech Design System Kit", detail: "79.00 CUSD settled via Fiber Instant", time: "12m ago" },
  { id: "n2", title: "Batch payout dispatched", detail: "450.00 CUSD confirmed on node", time: "1d ago" },
  { id: "n3", title: "E2EE key vault backed up", detail: "3 product fragment keys exported", time: "3d ago" },
];
