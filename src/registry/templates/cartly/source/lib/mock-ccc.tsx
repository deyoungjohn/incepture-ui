"use client";

import type { ReactNode } from "react";

export interface MockSigner {
  type?: string;
  getRecommendedAddress: () => Promise<string>;
  getInternalAddress: () => Promise<string>;
  getAddressObjFromScript?: () => Promise<unknown>;
  signMessage: (msg: string) => Promise<{ signature: string; identity: string; signType: string }>;
  client: {
    getTip: () => Promise<bigint>;
  };
}

const mockClient = {
  getTip: async () => BigInt(15_400_000),
};

// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace ccc {
  export type Signer = MockSigner;
  export type Client = typeof mockClient;
  export type Signature = { signature: string; identity: string; signType: string };
  export type SignerInfo = { name: string; signer: MockSigner; type?: string };
  export const SignerType = {
    CKB: "CKB",
    EVM: "EVM",
    BTC: "BTC",
    SOL: "SOL",
  } as const;
  export const useCcc = () => ({
    wallet: null as { name: string; icon?: string } | null,
    signerInfo: null as { name: string; signer: MockSigner } | null,
    isOpen: false,
    open: () => {},
    disconnect: async () => {},
    setClient: () => {},
    client: mockClient,
  });
  export const useSigner = () => null as MockSigner | null;
  export const Provider = ({ children }: { children: ReactNode; [key: string]: unknown }) => <>{children}</>;
  export class ClientPublicTestnet {}
  export class ClientPublicMainnet {}
  export class SignerCkbPublicKey {}
  export const hexFrom = (v: unknown) => String(v ?? "");
  export const bytesFrom = () => new Uint8Array();
  export const fixedPointToString = (v: bigint | number | string) => String(v ?? "0");
  export const fixedPointFrom = (v: string | number) => BigInt(Math.round(Number(v || 0) * 1e8));
}

export type CccClient = unknown;
export default ccc;
