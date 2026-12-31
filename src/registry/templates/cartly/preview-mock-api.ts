// Scoped in-memory responder for Cartly's /api/* endpoints while inside /templates/cartly/preview/*.
// Restored on unmount so the host incepture-ui app is never affected.

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

const DEMO_PRODUCTS = [
  {
    id: "prod_fiber_playbook",
    slug: "fiber-commerce-playbook",
    type: "DIGITAL",
    title: "Fiber Commerce Playbook",
    description:
      "Complete engineering handbook covering Nervos Fiber HTLC preimages, instant cross-chain settlement, and CKB Spore DOB receipts.",
    priceDisplay: "5.00",
    priceRaw: "500000000",
    asset: "CUSD",
    status: "ACTIVE",
    salesActive: true,
    fileName: "fiber-commerce-playbook.json",
    fileSize: 48200,
    contentSha256: "4f5d3228d960e81c4392aa11bb22cc33dd44ee55ff6677889900aabb746bf533",
    e2eeClientEncrypted: true,
    demoLinkKey: "Y2FydGx5LWRlbW8temswMg",
    createdAt: "2026-12-10T10:00:00Z",
    ordersCount: 1,
  },
  {
    id: "prod_sea_fintech",
    slug: "sea-fintech-ui-kit",
    type: "DIGITAL",
    title: "SEA Fintech UI Kit",
    description:
      "Production-ready Figma + React checkout components encrypted in the browser with AES-256-GCM before upload.",
    priceDisplay: "10.00",
    priceRaw: "1000000000",
    asset: "CKB",
    status: "ACTIVE",
    salesActive: true,
    fileName: "sea-fintech-ui-kit-manifest.json",
    fileSize: 124500,
    contentSha256: "2bd80b4df770fc7c1f3caa11bb22cc33dd44ee55ff6677889900aabbccddeeff",
    e2eeClientEncrypted: true,
    demoLinkKey: "Y2FydGx5LWRlbW8temswMQ",
    createdAt: "2026-12-08T08:30:00Z",
    ordersCount: 4,
  },
];

const DEMO_NOTIFICATIONS = [
  {
    id: "notif_1",
    kind: "sale",
    title: "Payment settled · 5.00 CUSD",
    description: "Fiber Commerce Playbook unlocked via HTLC preimage.",
    href: "/app/sales",
    createdAt: "2026-12-18T21:18:00Z",
  },
  {
    id: "notif_2",
    kind: "sale",
    title: "Payment settled · 10.00 CKB",
    description: "SEA Fintech UI Kit delivered cryptographically.",
    href: "/app/sales",
    createdAt: "2026-12-17T15:04:00Z",
  },
];

const DEMO_FAUCET = {
  symbol: "CUSD",
  name: "CartlyUSD",
  decimals: 8,
  network: "testnet",
  configured: true,
  issuerAddress: null,
  ckbBalanceDisplay: "191,546 CKB",
  dripTokens: 250,
  dripAmountDisplay: "250 CUSD",
  walletHardCapTokens: 250,
  lifetimeCapTokens: 100000,
  distributedTokens: 750,
  remainingTokens: 99250,
  dailyCapTokens: 2500,
  dailyRemainingTokens: 2250,
  explorerBaseUrl: "https://pudge.explorer.nervos.org",
  susdFaucetUrl: "https://susd.truthixify.dev/",
  totalClaims: 3,
  udtTypeScript: {
    code_hash: "0x50bd8d6680b8b9cf98b73f3c08faf8b2a21914311954118ad6609be6e78a1b95",
    hash_type: "data1",
    args: "0x8a9b0c1d2e3f4a5b6c7d8e9f00112233445566778899aabbccddeeff00112233",
  },
  udtWhitelistYaml: `ckb:\n  udt_whitelist:\n    - name: CUSD\n      script:\n        code_hash: 0x50bd8d6680b8b9cf98b73f3c08faf8b2a21914311954118ad6609be6e78a1b95\n        hash_type: data1\n        args: 0x8a9b0c1d2e3f4a5b6c7d8e9f00112233445566778899aabbccddeeff00112233\n      cell_deps:\n        - type_id:\n            code_hash: 0x00000000000000000000000000000000000000000000000000545950455f4944\n            hash_type: type\n            args: 0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b\n      auto_accept_amount: 100000000`,
  recentClaims: [
    {
      id: "drip_3",
      addressMasked: "ckt1qzda0c…48ucew",
      amountDisplay: "250 CUSD",
      txHash: "0x7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d",
      explorerUrl: "https://pudge.explorer.nervos.org/transaction/0x7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d",
      createdAt: "2026-12-18T19:40:00Z",
    },
    {
      id: "drip_2",
      addressMasked: "ckt1qzda0c…e6r8t0",
      amountDisplay: "250 CUSD",
      txHash: "0x4a5b6c7d8e9f0123456789abcdef0123456789abcdef0123456789abcdef0123",
      explorerUrl: "https://pudge.explorer.nervos.org/transaction/0x4a5b6c7d8e9f0123456789abcdef0123456789abcdef0123456789abcdef0123",
      createdAt: "2026-12-17T11:22:00Z",
    },
    {
      id: "drip_1",
      addressMasked: "ckt1qzda0c…2z4x6c",
      amountDisplay: "250 CUSD",
      txHash: "0x9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
      explorerUrl: "https://pudge.explorer.nervos.org/transaction/0x9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
      createdAt: "2026-12-16T08:15:00Z",
    },
  ],
};

const DEMO_SETTINGS = {
  merchant: {
    id: "m_demo_nusantara",
    name: "Nusantara Studio",
    slug: "nusantara",
    email: "founder@nusantara.studio",
    contactEmail: "founder@nusantara.studio",
    payoutWalletAddress: "",
    defaultFiberRecipient: "",
    fiberRpcUrl: "",
    webNotifySales: true,
    webNotifyShipments: true,
    webNotifyStock: true,
    emailNotifySales: false,
  },
  isDemo: true,
};

export function handleCartlyApiRequest(urlStr: string, init?: RequestInit): Response | null {
  let pathname = urlStr;
  try {
    pathname = new URL(urlStr, window.location.origin).pathname;
  } catch {
    pathname = urlStr.split("?")[0] ?? urlStr;
  }
  if (!pathname.startsWith("/api/")) return null;
  const method = (init?.method ?? "GET").toUpperCase();

  if (pathname === "/api/products") {
    return json(200, { products: DEMO_PRODUCTS });
  }
  if (pathname.startsWith("/api/products/")) {
    return json(200, { ok: true, product: DEMO_PRODUCTS[0] });
  }
  if (pathname === "/api/notifications") {
    return json(200, {
      notifications: DEMO_NOTIFICATIONS,
      totalCount: DEMO_NOTIFICATIONS.length,
    });
  }
  if (pathname === "/api/faucet/cusd") {
    if (method === "POST") {
      return json(200, {
        ok: true,
        txHash: "0x7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d",
        explorerUrl:
          "https://pudge.explorer.nervos.org/transaction/0x7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d",
        amountDisplay: "250 CUSD",
        address: "ckt1qzda0c…48ucew",
      });
    }
    return json(200, DEMO_FAUCET);
  }
  if (pathname === "/api/fiber/health") {
    return json(200, {
      ok: true,
      mode: "managed_relay",
      network: "testnet",
      nodeVersion: "0.5.0",
      channelCount: 4,
    });
  }
  if (pathname === "/api/settings") {
    if (method === "GET") return json(200, DEMO_SETTINGS);
    return json(200, { ok: true, ...DEMO_SETTINGS });
  }
  if (pathname === "/api/settings/e2ee-vault") {
    return json(200, { exists: false, updatedAt: null });
  }
  if (pathname === "/api/payouts") {
    return json(200, { ok: true, payouts: [] });
  }
  if (pathname === "/api/demo/seed") {
    return json(200, { ok: true, seeded: true });
  }
  if (pathname.startsWith("/api/statements")) {
    return json(200, { ok: true, rows: [] });
  }
  return json(200, { ok: true });
}
