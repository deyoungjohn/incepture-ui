"use client";

import type { ReactNode } from "react";
import { setGuestMode } from "@or/lib/client";

/**
 * Preview build: the hackathon sign-in gate and "Sign in to use this" popup are disabled so
 * every screen, tab, form, and interactive control in /app/* works immediately against fixtures.
 */
export function AuthGate({ children }: { children: ReactNode }) {
  setGuestMode(false);
  return <div key="app">{children}</div>;
}
