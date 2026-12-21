"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { ChallengeToSign, SignedChallenge } from "../lib/auth";
import { WalletPicker } from "../components/wallet-picker";
import type { PickerPurpose } from "./groups";

export interface NearWalletInfo {
  id: string;
  name: string;
  iconUrl: string | null;
  type: string;
  available: boolean;
  signsMessage: boolean | null;
}

export interface NearCall {
  receiverId: string;
  methodName: string;
  args: object;
  gas: string;
  deposit: string;
}

interface NearState {
  accountId: string | null;
  walletId: string | null;
  ready: boolean;
  error: boolean;
  wallets: NearWalletInfo[];
  signIn: () => void;
  pickWallet: (purpose: PickerPurpose) => Promise<string | null>;
  connect: (walletId: string, signal?: AbortSignal) => Promise<string | undefined>;
  signOut: () => Promise<void>;
  call: (c: NearCall) => Promise<string | undefined>;
  callBatch: (
    receiverId: string,
    calls: Omit<NearCall, "receiverId">[],
  ) => Promise<string | undefined>;
  signMessage: (c: ChallengeToSign, signal?: AbortSignal) => Promise<SignedChallenge>;
  probeWallets: () => Promise<void>;
}

const DEMO_WALLETS: NearWalletInfo[] = [
  { id: "meteor-wallet", name: "Meteor Wallet", iconUrl: "/icons/near.svg", type: "injected", available: true, signsMessage: true },
  { id: "hot-wallet", name: "HOT Wallet", iconUrl: "/icons/near.svg", type: "injected", available: true, signsMessage: true },
  { id: "here-wallet", name: "HERE Wallet", iconUrl: "/icons/near.svg", type: "browser", available: true, signsMessage: true },
  { id: "nightly", name: "Nightly", iconUrl: "/icons/near.svg", type: "injected", available: true, signsMessage: true },
  { id: "intear-wallet", name: "Intear Wallet", iconUrl: "/icons/near.svg", type: "browser", available: true, signsMessage: true },
  { id: "okx-wallet", name: "OKX Wallet", iconUrl: "/icons/near.svg", type: "injected", available: true, signsMessage: true },
];

const Ctx = createContext<NearState | null>(null);

export function useNear() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useNear must be used inside <NearProvider>");
  return ctx;
}

export function NearProvider({ children }: { children: ReactNode }) {
  const [accountId, setAccountId] = useState<string | null>(null);
  const [walletId, setWalletId] = useState<string | null>(null);
  const [pickerPurpose, setPickerPurpose] = useState<PickerPurpose | null>(null);
  const pickerResolve = useRef<((id: string | null) => void) | null>(null);

  const pickWallet = useCallback((purpose: PickerPurpose) => {
    setPickerPurpose(purpose);
    return new Promise<string | null>((resolve) => {
      pickerResolve.current = resolve;
    });
  }, []);

  const connect = useCallback(async (id: string) => {
    const demoAccount = "belmonte-demo.near";
    setWalletId(id);
    setAccountId(demoAccount);
    return demoAccount;
  }, []);

  const signIn = useCallback(() => {
    void pickWallet("signIn").then((id) => {
      if (id) void connect(id);
    });
  }, [pickWallet, connect]);

  const signOut = useCallback(async () => {
    setAccountId(null);
    setWalletId(null);
  }, []);

  const call = useCallback(async () => "4wFEBE6KaMVdXU1TwH8SmdC7NGDA3q5TVEK9eP6LQqSY", []);
  const callBatch = useCallback(async () => "4wFEBE6KaMVdXU1TwH8SmdC7NGDA3q5TVEK9eP6LQqSY", []);
  const signMessage = useCallback(
    async (): Promise<SignedChallenge> => ({
      accountId: accountId ?? "belmonte-demo.near",
      publicKey: "ed25519:DemoPreviewKey111111111111111111111111111111",
      signature: "demo-signature-preview",
    }),
    [accountId],
  );
  const probeWallets = useCallback(async () => {}, []);

  const value = useMemo<NearState>(
    () => ({
      accountId,
      walletId,
      ready: true,
      error: false,
      wallets: DEMO_WALLETS,
      signIn,
      pickWallet,
      connect,
      signOut,
      call,
      callBatch,
      signMessage,
      probeWallets,
    }),
    [accountId, walletId, signIn, pickWallet, connect, signOut, call, callBatch, signMessage, probeWallets],
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      {pickerPurpose !== null && (
        <WalletPicker
          wallets={DEMO_WALLETS}
          open={pickerPurpose !== null}
          purpose={pickerPurpose}
          onPick={(id) => {
            setPickerPurpose(null);
            pickerResolve.current?.(id);
            pickerResolve.current = null;
          }}
          onClose={() => {
            setPickerPurpose(null);
            pickerResolve.current?.(null);
            pickerResolve.current = null;
          }}
        />
      )}
    </Ctx.Provider>
  );
}
