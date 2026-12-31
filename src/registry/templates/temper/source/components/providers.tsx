"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { SolanaWalletProvider } from "@tp/components/wallet/wallet-provider";
import { ToastProvider } from "@tp/components/motion/animated-toast-stack";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute={["class", "data-theme"]}
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
      // The provider's early script would edit <html> before React hydrates it, which is an error in a layout without
      // suppressHydrationWarning. It stays inert: FirstPaintTheme covers the first paint and the provider sets the theme on mount.
      scriptProps={{ type: "application/json" }}
    >
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">
          <ToastProvider>
            <SolanaWalletProvider>{children}</SolanaWalletProvider>
          </ToastProvider>
        </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  );
}
