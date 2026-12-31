import type {
  PaySession,
  PaySessionRequest,
  PaySessionStatus,
  PublicClaim,
  Route,
} from "./api-client/generated";

// In-memory mock API responder matching Openrail's exact OpenAPI response shapes
// so every preview page (landing, pay, checkout, receipt, app dashboard, invoices,
// payments, statements, payout, developers, settings) renders live-looking data with zero network calls.

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

const NOW = Math.floor(Date.now() / 1000);

const DEMO_BUSINESS = {
  account_id: "belmonte-demo.near",
  username: "belmonte",
  legal_name: "Belmonte Apparels",
  payout_account: "belmonte-demo.near",
  contact_email: "billing@belmonte.example",
  created_at: "2026-09-01T10:00:00Z",
  updated_at: "2026-12-18T14:20:00Z",
  fee_mode: "absorb",
  settlement_chain: "near",
  settlement_asset: "nep141:17208628f84f5d6ad33f0da3bbbeb27ffcb398eac501a31bd6ad2011e36133a1",
};

const DEMO_DUE_DATE = new Date((NOW + 86400 * 14) * 1000).toISOString().slice(0, 10);
const DEMO_TERMS_HASH = "0x82c0dd15895dbb114c0d7d0e04b1123d62ec5ddacfeec9d067df71555b03edea";

/** The open invoice shown on the public pay page. */
const DEMO_PAY_CLAIM: Omit<PublicClaim, "routes"> = {
  token_id: "c-1",
  invoice_number: "INV-2026-1042",
  claim_account: "c-1.openrail.near",
  issuer_legal_name: "Belmonte Apparels",
  debtor_legal_name: "Northwind Studio",
  amount_due: "420000000",
  amount_usd: "420.00",
  outstanding: "420000000",
  status: "Issued",
  due_date: DEMO_DUE_DATE,
  terms_hash: DEMO_TERMS_HASH,
  pay_link: "/pay/c-1",
  terms: {
    schema: "openrail.terms.v1",
    invoice_number: "INV-2026-1042",
    issuer_legal_name: "Belmonte Apparels",
    issuer_account: "belmonte-demo.near",
    debtor_legal_name: "Northwind Studio",
    debtor_key: "0x53C5D39A5828BaDf817E40f22d75d96D731f8239",
    amount_usd: "420.00",
    due_date: DEMO_DUE_DATE,
    line_items_sha256: DEMO_TERMS_HASH,
    claim_account: "c-1.openrail.near",
    pay_link: "/pay/c-1",
    clauses: [
      "The full amount is due by the due date.",
      "The invoice is paid once its payment is booked to the invoice account.",
    ],
  },
  line_items: [
    {
      description: "Q4 Design System Retainer",
      quantity: 1,
      unit_amount_usd: "420.00",
      amount_usd: "420.00",
    },
  ],
};

const DEMO_INVOICES = [
  {
    id: "c-1",
    token_id: "c-1",
    invoice_number: "INV-2026-1042",
    claim_account: "c-1.openrail.near",
    debtor_name: "Northwind Studio",
    debtor_legal_name: "Northwind Studio",
    debtor_account: "0x53C5D39A5828BaDf817E40f22d75d96D731f8239",
    amount_usd: "420.00",
    amount_due: "420000000",
    booked_total: "420000000",
    paid_total: "420000000",
    outstanding: "0",
    surplus: "0",
    credit_total: "0",
    due_date: "2027-01-04",
    status: "Paid",
    terms_hash: "0x82c0dd15895dbb114c0d7d0e04b1123d62ec5ddacfeec9d067df71555b03edea",
    created_at: "2026-12-12T09:15:00Z",
    pay_url: "/pay/c-1",
    origin_chain: "base",
  },
  {
    id: "c-2",
    token_id: "c-2",
    invoice_number: "INV-2026-1043",
    claim_account: "c-2.openrail.near",
    debtor_name: "Spectra Labs",
    debtor_legal_name: "Spectra Labs",
    debtor_account: "spectra.near",
    amount_usd: "386.50",
    amount_due: "386500000",
    booked_total: "0",
    paid_total: "0",
    outstanding: "386500000",
    surplus: "0",
    credit_total: "0",
    due_date: "2027-01-11",
    status: "Issued",
    terms_hash: "0x9f1e2d3c4b5a69788796a5b4c3d2e1f00112233445566778899aabbccddeeff0",
    created_at: "2026-12-15T11:30:00Z",
    pay_url: "/pay/c-2",
    origin_chain: "arbitrum",
  },
  {
    id: "c-3",
    token_id: "c-3",
    invoice_number: "INV-2026-1044",
    claim_account: "c-3.openrail.near",
    debtor_name: "Harbor Freight Co",
    debtor_legal_name: "Harbor Freight Co",
    debtor_account: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
    amount_usd: "193.50",
    amount_due: "193500000",
    booked_total: "193500000",
    paid_total: "193500000",
    outstanding: "0",
    surplus: "0",
    credit_total: "0",
    due_date: "2026-12-28",
    status: "Paid",
    terms_hash: "0x4a5b6c7d8e9f0123456789abcdef0123456789abcdef0123456789abcdef0123",
    created_at: "2026-12-17T16:45:00Z",
    pay_url: "/pay/c-3",
    origin_chain: "solana",
  },
];

const DEMO_EVENTS = [
  { id: "1048", type: "booked", created: NOW - 1800 },
  { id: "1047", type: "distributed", created: NOW - 1740 },
  { id: "1046", type: "ack", created: NOW - 7200 },
  { id: "1045", type: "issue", created: NOW - 86400 },
  { id: "1044", type: "booked", created: NOW - 86400 * 2 },
  { id: "1043", type: "storage_sponsored", created: NOW - 86400 * 2 - 300 },
  { id: "1042", type: "nft_transfer", created: NOW - 86400 * 3 },
  { id: "1041", type: "issue", created: NOW - 86400 * 4 },
];

const DEMO_PAYMENTS = [
  {
    id: "pay-1",
    invoice_id: "c-1",
    claim_number: "INV-2026-1042",
    payer: "Northwind Studio",
    origin_chain: "base",
    origin_asset: "USDC",
    amount: "420000000",
    amount_usd: "420.00",
    tx_hash: "4wFEBE6KaMVdXU1TwH8SmdC7NGDA3q5TVEK9eP6LQqSY",
    status: "booked",
    booked_at: NOW - 86400 * 2,
    created_at: "2026-12-19T14:22:00Z",
  },
  {
    id: "pay-2",
    invoice_id: "c-3",
    claim_number: "INV-2026-1044",
    payer: "Harbor Freight Co",
    origin_chain: "solana",
    origin_asset: "USDC",
    amount: "193500000",
    amount_usd: "193.50",
    tx_hash: "Fwdo6CjVKRdEP5XNr3FpiRBFuf3QERU1d6FafW38sNFS",
    status: "booked",
    booked_at: NOW - 86400 * 4,
    created_at: "2026-12-17T17:01:00Z",
  },
  {
    id: "pay-3",
    invoice_id: "c-2",
    claim_number: "INV-2026-1041",
    payer: "Meridian Retail",
    origin_chain: "arbitrum",
    origin_asset: "USDC",
    amount: "386500000",
    amount_usd: "386.50",
    tx_hash: "DyYzUzkD1a9QdCxai1BY7dQXDLDB63C5PwvJcy1P34M3",
    status: "booked",
    booked_at: NOW - 86400 * 6,
    created_at: "2026-12-15T08:10:00Z",
  },
];

const usdcRoute = (
  id: string,
  origin_chain: string,
  origin_contract: string,
  origin_asset_id: string,
  evm_chain_id: number | null,
): Route => ({
  id,
  origin_chain,
  origin_contract,
  origin_asset_id,
  evm_chain_id,
  payer_asset: "USDC",
  origin_decimals: 6,
  swap_type: "EXACT_OUTPUT",
  destination_asset_id: "nep141:17208628f84f5d6ad33f0da3bbbeb27ffcb398eac501a31bd6ad2011e36133a1",
  rpc_var: null,
  part_b: false,
});

const DEMO_ROUTES: Route[] = [
  usdcRoute(
    "near-usdc",
    "near",
    "17208628f84f5d6ad33f0da3bbbeb27ffcb398eac501a31bd6ad2011e36133a1",
    "nep141:17208628f84f5d6ad33f0da3bbbeb27ffcb398eac501a31bd6ad2011e36133a1",
    null,
  ),
  usdcRoute(
    "base-usdc",
    "base",
    "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
    "nep141:base-0x833589fcd6edb6e08f4c7c32d4f71b54bda02913.omft.near",
    8453,
  ),
  usdcRoute(
    "arb-usdc",
    "arbitrum",
    "0xaf88d065e77c8cc2239327c5edb3a432268e5831",
    "nep141:arb-0xaf88d065e77c8cc2239327c5edb3a432268e5831.omft.near",
    42161,
  ),
  usdcRoute(
    "sol-usdc",
    "solana",
    "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
    "nep141:sol-5ce3bf3a31af18be40ba30f721101b4341690186.omft.near",
    null,
  ),
  usdcRoute(
    "eth-usdc",
    "ethereum",
    "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48",
    "nep141:eth-0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48.omft.near",
    1,
  ),
  usdcRoute(
    "pol-usdc",
    "polygon",
    "0x3c499c542cef5e3811e1192ce70d8cc03d5c3359",
    "nep141:pol-0x3c499c542cef5e3811e1192ce70d8cc03d5c3359.omft.near",
    137,
  ),
];

/** A price for the demo invoice, shaped like the API's own answer. */
function demoPaySession(body: BodyInit | null | undefined): PaySession {
  const request = (typeof body === "string" ? JSON.parse(body) : {}) as Partial<PaySessionRequest>;
  const usd = request.amount_usd ?? DEMO_PAY_CLAIM.amount_usd;
  const units = String(Math.round(Number(usd) * 1_000_000));
  return {
    id: `ps_demo_${Date.now()}`,
    token_id: DEMO_PAY_CLAIM.token_id,
    route_id: request.route_id ?? "near-usdc",
    quote_id: "quote_demo",
    deposit_address: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
    deadline: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
    amount_in: units,
    amount_out: units,
    amount_usd: usd,
    spread_bps: 0,
    claim_account: DEMO_PAY_CLAIM.claim_account,
    terms_hash: DEMO_TERMS_HASH,
    status: "pending_deposit",
    created_at: new Date().toISOString(),
    deadline_requested: 1800,
  };
}

/** A checkout that stays open for as long as the page does. */
const CHECKOUT_EXPIRES_AT = new Date(Date.now() + 45 * 60 * 1000).toISOString();

const demoCheckout = (id: string) => ({
  ...DEMO_PAY_CLAIM,
  id,
  token_id: id,
  claim_account: `${id}.openrail.near`,
  merchant: "belmonte-demo.near",
  merchant_name: "Belmonte Apparels",
  order_ref: "#1042",
  amount_usd: "40.50",
  amount_due: "40500000",
  outstanding: "40500000",
  paid_total: "0",
  surplus: "0",
  status: "pending",
  expires_at: CHECKOUT_EXPIRES_AT,
  return_url: null,
  server_time: new Date().toISOString(),
  sessions: [],
  routes: DEMO_ROUTES,
});

export function mockOpenrailFetch(input: string, init?: RequestInit): Promise<Response> {
  const method = (init?.method ?? "GET").toUpperCase();
  let path = "/";
  try {
    path = new URL(input).pathname;
  } catch {
    path = input.split("?")[0] ?? "/";
  }

  if (path === "/v1/auth/session") {
    return Promise.resolve(
      json(200, {
        account_id: "belmonte-demo.near",
        business_id: "belmonte",
        read_only: true,
        demo: true,
      }),
    );
  }
  if (path === "/v1/business") return Promise.resolve(json(200, DEMO_BUSINESS));
  if (path === "/v1/business/storage_credit") {
    return Promise.resolve(
      json(200, {
        balance: "50000000000000000000000",
        account_id: "belmonte-demo.near",
        contract_id: "openrail.near",
        amount: "20000000000000000000000",
        method: "deposit_storage_credit",
      }),
    );
  }
  if (path === "/v1/balance/intents") {
    return Promise.resolve(
      json(200, {
        balances: [
          {
            asset: "nep141:17208628f84f5d6ad33f0da3bbbeb27ffcb398eac501a31bd6ad2011e36133a1",
            symbol: "USDC",
            decimals: 6,
            amount: "1000000000",
          },
        ],
      }),
    );
  }
  if (path === "/v1/balance/confidential") {
    return Promise.resolve(
      json(200, {
        amount: "0",
        asset: "nep141:17208628f84f5d6ad33f0da3bbbeb27ffcb398eac501a31bd6ad2011e36133a1",
        demo_reason: "Demo mode cannot reveal private confidential balances.",
      }),
    );
  }
  if (path === "/v1/routes") {
    return Promise.resolve(json(200, { data: DEMO_ROUTES, routes: DEMO_ROUTES }));
  }
  if (path === "/v1/invoices") {
    return Promise.resolve(json(200, { data: DEMO_INVOICES, next_cursor: null }));
  }
  if (path.startsWith("/v1/invoices/")) {
    const rest = path.slice("/v1/invoices/".length);
    if (rest.endsWith("/receipts")) {
      const id = decodeURIComponent(rest.slice(0, -"/receipts".length));
      const inv = DEMO_INVOICES.find((x) => x.id === id);
      const receipts =
        inv && inv.status === "Paid"
          ? [
              {
                id: `rcpt_${id}`,
                invoice_id: id,
                amount: inv.amount_due,
                asset: "nep141:17208628f84f5d6ad33f0da3bbbeb27ffcb398eac501a31bd6ad2011e36133a1",
                time: inv.created_at,
                origin_chain: inv.origin_chain,
                origin_tx: { chain: inv.origin_chain, hash: "0x9b8c7d6e5f4a", sender: inv.debtor_account },
                booking_tx_hash: "4wFEBE6KaMVdXU1TwH8SmdC7NGDA3q5TVEK9eP6LQqSY",
              },
            ]
          : [];
      return Promise.resolve(json(200, { data: receipts, next_cursor: null }));
    }
    if (rest.endsWith("/pdf")) {
      return Promise.resolve(json(200, { filename: "invoice.pdf", content_base64: "" }));
    }
    const id = decodeURIComponent(rest);
    const found = DEMO_INVOICES.find((inv) => inv.id === id) ?? DEMO_INVOICES[0];
    return Promise.resolve(json(200, found));
  }
  if (path === "/v1/payments") {
    return Promise.resolve(json(200, { data: DEMO_PAYMENTS, next_cursor: null }));
  }
  if (path === "/v1/analytics") {
    return Promise.resolve(
      json(200, {
        total_usd: "1000.00",
        paid_count: 3,
        pending_count: 1,
        series: [
          { label: "Mon", amount_usd: "120.00" },
          { label: "Tue", amount_usd: "0.00" },
          { label: "Wed", amount_usd: "386.50" },
          { label: "Thu", amount_usd: "0.00" },
          { label: "Fri", amount_usd: "193.50" },
          { label: "Sat", amount_usd: "0.00" },
          { label: "Sun", amount_usd: "300.00" },
        ],
        by_chain: [
          { chain: "base", amount_usd: "420.00", count: 1 },
          { chain: "arbitrum", amount_usd: "386.50", count: 1 },
          { chain: "solana", amount_usd: "193.50", count: 1 },
        ],
        top_clients: [
          { name: "Northwind Studio", amount_usd: "420.00", count: 1 },
          { name: "Meridian Retail", amount_usd: "386.50", count: 1 },
          { name: "Harbor Freight Co", amount_usd: "193.50", count: 1 },
        ],
      }),
    );
  }
  if (path.startsWith("/v1/receipts/")) {
    const hash = decodeURIComponent(path.slice("/v1/receipts/".length)).replace(/\/pdf$/, "");
    if (path.endsWith("/pdf")) {
      return Promise.resolve(
        json(200, { filename: `openrail-receipt-${hash.slice(0, 8)}.pdf`, content_base64: "" }),
      );
    }
    return Promise.resolve(
      json(200, {
        receipt: {
          time: (NOW - 86400 * 2) * 1000,
          claim_number: "INV-2026-1042",
          terms_hash: "0x82c0dd15895dbb114c0d7d0e04b1123d62ec5ddacfeec9d067df71555b03edea",
          amount: "420000000",
          asset: "nep141:17208628f84f5d6ad33f0da3bbbeb27ffcb398eac501a31bd6ad2011e36133a1",
          payment_instruction_v1: "Pay 420.00 USDC to c-1.openrail.near on NEAR mainnet.",
          near_tx_hashes: [hash],
          origin_tx: {
            chain: "base",
            tx_hash: "0x9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c",
            hash: "0x9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c",
            amount: "420000000",
          },
        },
        claim_account: "c-1.openrail.near",
        verify_url: `https://nearblocks.io/txns/${hash}`,
        line_items: [
          {
            description: "Q4 Design System Retainer",
            quantity: 1,
            unit_amount_usd: "420.00",
            amount_usd: "420.00",
          },
        ],
      }),
    );
  }
  if (path.startsWith("/v1/public/checkouts/")) {
    return Promise.resolve(json(200, demoCheckout(decodeURIComponent(path.split("/")[4] ?? ""))));
  }
  if (path.startsWith("/v1/pay/")) {
    if (path.includes("/claims/")) {
      if (path.endsWith("/sessions")) return Promise.resolve(json(200, { data: [] }));
      return Promise.resolve(json(200, { ...DEMO_PAY_CLAIM, routes: DEMO_ROUTES }));
    }
    if (path === "/v1/pay/sessions") return Promise.resolve(json(201, demoPaySession(init?.body)));
    const session: PaySessionStatus = {
      id: decodeURIComponent(path.split("/")[4] ?? ""),
      status: "pending_deposit",
      swap_details: { status: "PENDING_DEPOSIT" },
      updated_at: new Date().toISOString(),
    };
    return Promise.resolve(json(200, session));
  }
  if (path === "/v1/api_keys") {
    return Promise.resolve(
      json(200, {
        data: [
          {
            id: "key_demo_1",
            name: "Shopify Production",
            prefix: "or_sk_live_••••",
            scopes: ["invoices:read", "invoices:write"],
            created_at: "2026-11-10T12:00:00Z",
          },
        ],
        next_cursor: null,
      }),
    );
  }
  if (path === "/v1/events") {
    let typeFilter: string | null = null;
    try {
      typeFilter = new URL(input).searchParams.get("type");
    } catch {
      typeFilter = null;
    }
    const filtered = typeFilter ? DEMO_EVENTS.filter((e) => e.type === typeFilter) : DEMO_EVENTS;
    return Promise.resolve(json(200, { data: filtered, next_cursor: null }));
  }
  if (path === "/v1/webhook_endpoints") {
    return Promise.resolve(
      json(200, {
        data: [
          {
            id: "wh_demo_1",
            url: "https://shop.belmonte.example/webhooks/openrail",
            events: ["checkout.paid", "invoice.paid"],
            active: true,
            created_at: "2026-11-12T10:00:00Z",
          },
        ],
        next_cursor: null,
      }),
    );
  }
  if (method !== "GET") {
    return Promise.resolve(json(200, { ok: true, demo: true }));
  }
  return Promise.resolve(json(200, { data: [], next_cursor: null }));
}
