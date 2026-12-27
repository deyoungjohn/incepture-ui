"use client";

import { Landmark } from "lucide-react";
import Link from "@or/lib/preview-next-link";
import { copy } from "@or/copy";
import { MOCK_MODE } from "@or/lib/auth";
import { formatUsd } from "@or/lib/format";
import { useBalance } from "@or/lib/use-balance";
import { useAuth } from "../auth/auth-provider";
import { Button } from "../ui/button";

/**
 * A payment lands as a balance of `intents.near` under the business's NEAR account, so a NEAR wallet does not list
 * it. This button shows that balance and opens the cash-out page.
 */
export function BalanceButton() {
  const t = copy.balance;
  const { state } = useAuth();
  const account = state.status === "signedIn" ? state.accountId : null;
  const [balance] = useBalance(MOCK_MODE ? null : account);
  const shown =
    MOCK_MODE || account === null
      ? t.cashOut
      : balance.state === "loading"
        ? t.loading
        : balance.state === "error"
          ? t.unreadableShort
          : `${t.label} ${formatUsd(balance.data.total / BigInt(10_000))}`;
  return (
    <Link href="/app/payout" aria-label={t.openCashOut}>
      <Button icon={<Landmark size={18} strokeWidth={1.5} aria-hidden />}>
        <span className="tabular" data-testid="balance-total">
          {shown}
        </span>
      </Button>
    </Link>
  );
}
