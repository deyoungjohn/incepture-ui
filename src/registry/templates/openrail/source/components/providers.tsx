"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { EvmProvider } from "@or/wallet/evm";
import { NearProvider } from "@or/wallet/near";
import { SolanaProvider } from "@or/wallet/solana";
import { ToastProvider } from "./ui/toast";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute={["class", "data-theme"]}
      defaultTheme="system"
      enableSystem
      // The provider's early script would edit <html> before React hydrates it, which is an error in a layout without
      // suppressHydrationWarning. It stays inert: FirstPaintTheme covers the first paint and the provider sets the theme on mount.
      scriptProps={{ type: "application/json" }}
    >
      <ToastProvider>
        <NearProvider>
          <EvmProvider>
            <SolanaProvider>{children}</SolanaProvider>
          </EvmProvider>
        </NearProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
