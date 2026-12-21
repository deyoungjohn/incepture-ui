/**
 * Temper Template — Static / Mock Trading & Risk Data Adapter
 * Swap these exports with live market / passport endpoints when connecting a backend.
 */

export interface TemperMarket {
  pair: string;
  price: string;
  change24h: string;
  positive: boolean;
  volume24h: string;
  liquidity: string;
}

export interface TemperStrategy {
  id: string;
  name: string;
  pair: string;
  pnlUsd: string;
  winRate: string;
  sharpe: string;
  status: "Active" | "Paused";
}

export interface TemperPassport {
  id: string;
  trader: string;
  strategy: string;
  verifiedReturn: string;
  maxDrawdown: string;
  anchoredAt: string;
}

export const TEMPER_ACCOUNT = {
  traderHandle: "v.mercer",
  realizedPnlUsd: "$1,000.00",
  winRate: "64.2%",
  sharpeRatio: "2.48",
  maxDrawdown: "-3.1%",
  firewallStatus: "Armed · 0 Breaches",
};

export const TEMPER_MARKETS: TemperMarket[] = [
  { pair: "SOL/USDC", price: "$184.20", change24h: "+5.82%", positive: true, volume24h: "$412M", liquidity: "$84.2M" },
  { pair: "BTC/USDC", price: "$68,850.15", change24h: "+2.41%", positive: true, volume24h: "$1.94B", liquidity: "$320M" },
  { pair: "ETH/USDC", price: "$3,561.44", change24h: "-0.48%", positive: false, volume24h: "$890M", liquidity: "$195M" },
  { pair: "JUP/USDC", price: "$1.14", change24h: "+8.15%", positive: true, volume24h: "$96M", liquidity: "$28.4M" },
];

export const TEMPER_STRATEGIES: TemperStrategy[] = [
  { id: "str-01", name: "VWAP Mean Reversion", pair: "SOL/USDC", pnlUsd: "+$480.00", winRate: "68%", sharpe: "2.61", status: "Active" },
  { id: "str-02", name: "Breakout Momentum v3", pair: "BTC/USDC", pnlUsd: "+$340.00", winRate: "61%", sharpe: "2.19", status: "Active" },
  { id: "str-03", name: "Funding Basis Arb", pair: "ETH/USDC", pnlUsd: "+$180.00", winRate: "72%", sharpe: "2.94", status: "Paused" },
];

export const TEMPER_PASSPORTS: TemperPassport[] = [
  {
    id: "PSP-9042",
    trader: "Victor Mercer",
    strategy: "VWAP Mean Reversion",
    verifiedReturn: "+24.6%",
    maxDrawdown: "-2.8%",
    anchoredAt: "Dec 19, 2026",
  },
  {
    id: "PSP-9038",
    trader: "Sora Takahashi",
    strategy: "Breakout Momentum v3",
    verifiedReturn: "+18.2%",
    maxDrawdown: "-3.4%",
    anchoredAt: "Dec 14, 2026",
  },
];

export const TEMPER_FIREWALL_RULES = [
  { id: "fw-1", rule: "Max Daily Drawdown", limit: "3.0% equity", state: "Enforced" },
  { id: "fw-2", rule: "Max Single Position Size", limit: "15.0% equity", state: "Enforced" },
  { id: "fw-3", rule: "Slippage Ceiling", limit: "35 bps", state: "Enforced" },
  { id: "fw-4", rule: "Cooldown After 2 Losses", limit: "30 minutes", state: "Enforced" },
];
