/**
 * OpenRail Template — Static / Mock Frontend Data Adapter
 * Swap these exports with your own API / server actions when connecting a backend.
 */

export type PaymentStream = "invoice" | "checkout" | "pay_link";
export type InvoiceStatus = "Paid" | "Waiting" | "Overdue";

export interface MockInvoice {
  id: string;
  reference: string;
  customer: string;
  email: string;
  amountUsd: number;
  status: InvoiceStatus;
  dueDate: string;
  issuedDate: string;
  network: string;
  memo: string;
}

export interface MockPayment {
  id: string;
  date: string;
  timestampUtc: string;
  customer: string;
  amountUsd: number;
  stream: PaymentStream;
  network: string;
  reference: string;
  txHash: string;
}

export interface MockStatement {
  period: string;
  grossUsd: number;
  feesUsd: number;
  netUsd: number;
  paymentsCount: number;
}

export const MOCK_ACCOUNT = {
  businessName: "Northline Studio",
  handle: "northline.openrail.dev",
  settledBalanceUsd: 1000.0,
  monthlyRevenueUsd: 1000.0,
  revenueDeltaPct: "+14.2%",
  defaultAsset: "USDC",
  defaultNetwork: "Base",
};

export const MOCK_WEEKLY_ACTIVITY = [
  { day: "Mon", amountUsd: 140 },
  { day: "Tue", amountUsd: 210 },
  { day: "Wed", amountUsd: 95 },
  { day: "Thu", amountUsd: 185 },
  { day: "Fri", amountUsd: 240 },
  { day: "Sat", amountUsd: 80 },
  { day: "Sun", amountUsd: 50 },
];

export const MOCK_INVOICES: MockInvoice[] = [
  {
    id: "inv-1042",
    reference: "INV-2026-1042",
    customer: "Elena Rostova",
    email: "elena@fieldwork.io",
    amountUsd: 420.0,
    status: "Paid",
    dueDate: "Dec 18, 2026",
    issuedDate: "Dec 04, 2026",
    network: "Base",
    memo: "Q4 Design System Retainer",
  },
  {
    id: "inv-1041",
    reference: "INV-2026-1041",
    customer: "Marcus Thorne",
    email: "m.thorne@gridline.co",
    amountUsd: 330.0,
    status: "Paid",
    dueDate: "Dec 15, 2026",
    issuedDate: "Dec 01, 2026",
    network: "Solana",
    memo: "Frontend Architecture Audit",
  },
  {
    id: "inv-1040",
    reference: "INV-2026-1040",
    customer: "Priya Kapoor",
    email: "priya@corestack.dev",
    amountUsd: 250.0,
    status: "Paid",
    dueDate: "Dec 12, 2026",
    issuedDate: "Nov 28, 2026",
    network: "Arbitrum",
    memo: "Checkout Integration Sprint",
  },
  {
    id: "inv-1039",
    reference: "INV-2026-1039",
    customer: "David Lin",
    email: "david@metriclab.org",
    amountUsd: 540.0,
    status: "Waiting",
    dueDate: "Dec 28, 2026",
    issuedDate: "Dec 14, 2026",
    network: "Ethereum",
    memo: "Custom Analytics Workspace",
  },
  {
    id: "inv-1038",
    reference: "INV-2026-1038",
    customer: "Hannah Brooks",
    email: "hannah@baseline.team",
    amountUsd: 180.0,
    status: "Overdue",
    dueDate: "Dec 08, 2026",
    issuedDate: "Nov 24, 2026",
    network: "Polygon",
    memo: "Accessibility Contrast Review",
  },
];

export const MOCK_PAYMENTS: MockPayment[] = [
  {
    id: "pay-9081",
    date: "Dec 19, 2026",
    timestampUtc: "Dec 19, 2026, 14:22 UTC",
    customer: "Elena Rostova",
    amountUsd: 420.0,
    stream: "invoice",
    network: "Base",
    reference: "INV-2026-1042",
    txHash: "0x8a3f9c4e71b2d09a441f8e1c6b0d52a19e3c4f12",
  },
  {
    id: "pay-9080",
    date: "Dec 16, 2026",
    timestampUtc: "Dec 16, 2026, 09:45 UTC",
    customer: "Marcus Thorne",
    amountUsd: 330.0,
    stream: "checkout",
    network: "Solana",
    reference: "CHK-88412",
    txHash: "5xK9mN2pQ7rV4wZ8yB3cF6hJ1kL9nP2sT5uX8vY3",
  },
  {
    id: "pay-9079",
    date: "Dec 12, 2026",
    timestampUtc: "Dec 12, 2026, 18:10 UTC",
    customer: "Priya Kapoor",
    amountUsd: 250.0,
    stream: "pay_link",
    network: "Arbitrum",
    reference: "PLK-4402",
    txHash: "0x4c1d8b7a2f9e05c63a11e7d9b4a2f8e31c5a902d",
  },
  {
    id: "pay-9078",
    date: "Dec 06, 2026",
    timestampUtc: "Dec 06, 2026, 11:04 UTC",
    customer: "Omar Al-Mansoor",
    amountUsd: 165.0,
    stream: "checkout",
    network: "Base",
    reference: "CHK-88390",
    txHash: "0x7e2a5f1b9c3d48a10f6b2e9c4d7a1b3e8f0c215a",
  },
];

export const MOCK_STATEMENTS: MockStatement[] = [
  { period: "December 2026", grossUsd: 1000.0, feesUsd: 0.0, netUsd: 1000.0, paymentsCount: 3 },
  { period: "November 2026", grossUsd: 875.5, feesUsd: 0.0, netUsd: 875.5, paymentsCount: 5 },
  { period: "October 2026", grossUsd: 1240.0, feesUsd: 0.0, netUsd: 1240.0, paymentsCount: 6 },
];

export const MOCK_API_KEYS = [
  { id: "key_live_01", label: "Production Checkout", prefix: "rk_live_9a4f...82c1", created: "Nov 12, 2026" },
  { id: "key_test_02", label: "Staging Sandbox", prefix: "rk_test_3c1e...40b9", created: "Dec 02, 2026" },
];

export const MOCK_WEBHOOKS = [
  { id: "wh_01", url: "https://api.example.com/webhooks/settlements", events: "payment.settled, invoice.paid", status: "Active" },
  { id: "wh_02", url: "https://ops.example.com/hooks/accounting", events: "cashout.completed", status: "Active" },
];

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}
