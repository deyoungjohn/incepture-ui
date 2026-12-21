export const SOLANA_RPC_URL = "https://api.mainnet-beta.solana.com";

export interface SolanaTransferRequest {
  from: string;
  to: string;
  amount: bigint;
  mint: string | null;
  decimals: number;
  rpcUrl?: string;
}

export function solanaTransferInstructions(_r: SolanaTransferRequest) {
  return [];
}

export async function buildSolanaUsdcTransfer(_r: SolanaTransferRequest): Promise<{ transaction: unknown }> {
  return { transaction: null };
}
