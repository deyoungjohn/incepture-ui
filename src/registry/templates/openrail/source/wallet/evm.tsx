"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type Address = `0x${string}`;
export type Hex = `0x${string}`;

export interface EvmWallet {
  id: string;
  name: string;
  icon: string;
  provider: unknown;
}

interface EvmState {
  address: Address | null;
  available: boolean;
  error: boolean;
  wallets: EvmWallet[];
  connectedName: string | null;
  connect: (id?: string) => Promise<void>;
  disconnect: () => void;
  pay: (request: {
    chainId: number;
    to: Address;
    amount: bigint;
    token: Address | null;
  }) => Promise<Hex>;
}

const Ctx = createContext<EvmState | null>(null);

export function useEvm() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useEvm must be used inside <EvmProvider>");
  return ctx;
}

export async function sendEvmPayment(): Promise<Hex> {
  return "0x0000000000000000000000000000000000000000000000000000000000000000";
}

export function EvmProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<Address | null>(null);
  const [connectedName, setConnectedName] = useState<string | null>(null);

  const connect = useCallback(async () => {
    setAddress("0x71C7656EC7ab88b098defB751B7401B5f6d8976F");
    setConnectedName("Browser Wallet (Demo)");
  }, []);

  const disconnect = useCallback(() => {
    setAddress(null);
    setConnectedName(null);
  }, []);

  const pay = useCallback(
    async (): Promise<Hex> => "0x9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c",
    [],
  );

  const value = useMemo<EvmState>(
    () => ({
      address,
      available: false,
      error: false,
      wallets: [],
      connectedName,
      connect,
      disconnect,
      pay,
    }),
    [address, connectedName, connect, disconnect, pay],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
