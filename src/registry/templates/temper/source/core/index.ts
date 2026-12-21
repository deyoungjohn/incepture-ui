import type { BotTradeDirection } from "./bots/types";

export * from "./market-data/types";
export * from "./market-data/registry";
export * from "./linter/types";
export * from "./linter/index";
export * from "./gate/types";
export * from "./firewall/types";
export * from "./bots/types";
export * from "./shadow/types";
export * from "./clmm/types";

export const DEFAULT_TEMPER_FIREWALL_PROGRAM_ID =
  "TprFw11111111111111111111111111111111111111";

export const ALLOWLISTED_ALL_MINTS: Record<string, string> = {};

export type SimulationNodeKind = "START" | "BUY" | "SELL" | "BLOCKED" | "SUMMARY";

export interface SimulationBalances {
  fundingSymbol: "SOL" | "USDC";
  fundingAmount: number;
  equitySymbol: string;
  equityAmount: number;
}

export interface CycleSimulationNode {
  step: number;
  kind: SimulationNodeKind;
  badge: string;
  timestampIso: string;
  offsetLabel: string;
  headline: string;
  detail: string;
  soldLabel: string | null;
  boughtLabel: string | null;
  balanceWarning: string | null;
  notionalUsd: number | null;
  assetDelta: string | null;
  balancesAfter: SimulationBalances;
  quoteLabel: string | null;
}

export interface CycleSimulationResult {
  ticker: string;
  fundingAsset: "SOL" | "USDC";
  tradeDirection: BotTradeDirection;
  scheduleLabel: string;
  walletBalanceSource: "live" | "reference";
  quoteSource: "jupiter-v1" | "spot-estimate";
  liveBasisBps: number;
  maxBasisBps: number;
  basisPassed: boolean;
  fundingUsdPrice: number;
  equityUsdPrice: number;
  buyPriceImpactBps: number | null;
  sellPriceImpactBps: number | null;
  startingBalances: SimulationBalances;
  endingBalances: SimulationBalances;
  totalFillsPlanned: number;
  totalFillsIn24hCap: number;
  totalSimulatedUsd: number;
  nodes: CycleSimulationNode[];
  disclaimer: string;
}
