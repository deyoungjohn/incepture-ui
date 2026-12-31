import { readFileSync } from "node:fs";
import path from "node:path";
import type {
  CategorySlug,
  RegistryItemMeta,
  RegistryItemWithCode,
} from "./registry-meta";

export * from "./registry-meta";

export const REGISTRY_ITEMS: RegistryItemMeta[] = [
  {
    slug: "openrail",
    index: "01",
    title: "OpenRail Payment Suite",
    categorySlug: "templates",
    category: "Templates",
    runtime: "client",
    summary:
      "Complete frontend-only OpenRail payment rail & merchant dashboard template cloned 1:1 with both external pages (Landing, Hosted Invoice Pay, Hosted Checkout, Verified Receipt) and internal authenticated workspace pages (/app, Invoices, Create Invoice, Payments, Statements, Cashout, Developers, Settings) powered by a clean swappable mock-data adapter.",
    keywords: [
      "openrail",
      "template",
      "payments",
      "invoices",
      "checkout",
      "dashboard",
      "fintech",
      "stablecoin",
      "multi-page",
      "saas",
    ],
    dependencies: ["lucide-react", "three"],
    designSystem: {
      aesthetic:
        "High-clarity cobalt #3F46FE payment infrastructure design system pairing crisp #F7F8FA light / #000000 AMOLED dark grounds, structured 16px cards, tabular numerals, and reusable external + internal merchant screens.",
      themeMode: "dual",
      fonts: [
        {
          role: "Display / UI Sans",
          family: "Inter",
          weights: "400, 500, 600, 700, 800",
          usage: "Tight-tracked (-0.02em) dashboard headers, sidebar nav, tables, and forms.",
        },
        {
          role: "Monospace",
          family: "Geist Mono",
          weights: "400, 500, 600",
          usage: "Balances, invoice references, tx hashes, API keys, and tabular amounts.",
        },
      ],
      colors: [
        { name: "Primary Cobalt", value: "#3F46FE", usage: "Primary actions, active sidebar bar, selection highlight" },
        { name: "Cobalt Text (Dark)", value: "#8B90FF", usage: "Accessible links and chips on AMOLED black" },
        { name: "Light Ground", value: "#F7F8FA", usage: "Light mode workspace canvas" },
        { name: "AMOLED Ground", value: "#000000", usage: "Dark mode workspace canvas" },
        { name: "Dark Surface", value: "#121216", usage: "Elevated cards and tables in dark mode" },
        { name: "Mint Accent", value: "#9FFADA", usage: "Secondary highlight badge" },
      ],
      radii: [
        { token: "control", value: "10px" },
        { token: "card", value: "16px" },
        { token: "feature", value: "24px" },
        { token: "pill", value: "9999px" },
      ],
      edgeCasesHandled: [
        "100% frontend-only with isolated mock-data.ts ($1,000.00 revenue, mock customers, invoices, checkouts) for instant backend swapping",
        "Includes both external customer-facing pages (/pay, /checkout, /receipt) and full 7-tab internal merchant app shell (/app/*)",
        "Collapsible sidebar with keyboard-accessible navigation and default rectangle View-Transition ThemeToggle",
        "Template-scoped ::selection highlight uses #3F46FE instead of host registry accent",
      ],
    },
    templatePages: [
      { subpath: "", label: "Landing Page", description: "Exact 1:1 OpenRail landing page with interactive 3D Globe, Chains Marquee, Dashboard Shot, 3D Ring Carousel, Stats, Onchain Proof Marquee, FAQ, and Giant Wordmark Footer." },
      { subpath: "features", label: "Features", description: "All OpenRail features screen-by-screen with live interactive mockups." },
      { subpath: "use-cases", label: "Use Cases", description: "Shopify & WooCommerce real store payment flows and mainnet proof." },
      { subpath: "developers", label: "Developers", description: "Quickstart, OpenAPI 3.1 endpoints, and HMAC webhook verification." },
      { subpath: "agents", label: "Agent MCP", description: "Model Context Protocol server tools and non-custodial signing rules." },
      { subpath: "how-it-works", label: "How It Works", description: "6-step plain-language walkthrough from pay link to wallet." },
      { subpath: "proof", label: "Onchain Proof", description: "Filterable NEAR mainnet transaction proof ledger." },
      { subpath: "docs", label: "Documentation", description: "All 32 verbatim OpenRail docs pages with search, scrollspy TOC, and prev/next navigation." },
      { subpath: "pay/c-1", label: "Invoice Pay Page", description: "Dynamic invoice pay page with route selector, QR code, and wallet sheet." },
      { subpath: "c/belmonte-c2f5abdd15ea", label: "Hosted Checkout", description: "Customer-facing multi-chain stablecoin checkout screen." },
      { subpath: "r/4wFEBE6KaMVdXU1TwH8SmdC7NGDA3q5TVEK9eP6LQqSY", label: "Verified Receipt", description: "Printable A4 cryptographic payment receipt with explorer hash." },
      { subpath: "app", label: "Merchant Dashboard", description: "Internal workspace overview with earnings, charts, and guest preview." },
      { subpath: "app/invoices", label: "Invoices", description: "Invoices ledger and status filters." },
      { subpath: "app/invoices/new", label: "New Invoice", description: "Create and issue a new invoice." },
      { subpath: "app/payments", label: "Payments", description: "Payments ledger." },
      { subpath: "app/statements", label: "Statements", description: "Monthly statement export." },
      { subpath: "app/payout", label: "Payout", description: "Payout & confidential withdrawal flow." },
      { subpath: "app/developers", label: "API Integration", description: "API keys and webhooks." },
      { subpath: "app/settings", label: "Settings", description: "Business profile, settlement route, and storage credit." },
      { subpath: "app/onboarding", label: "Onboarding", description: "New account onboarding." },
    ],
    files: [
      {
        srcRelativePath: "registry/templates/openrail/install-page.tsx",
        targetPath: "app/openrail/[[...path]]/page.tsx",
        label: "install-page.tsx",
        type: "registry:page",
      },
      {
        srcRelativePath: "registry/templates/openrail/openrail-preview.tsx",
        targetPath: "components/incepture/templates/openrail/openrail-preview.tsx",
        label: "openrail-preview.tsx",
        type: "registry:component",
      },
      {
        srcRelativePath: "registry/templates/openrail/source/pages/page.tsx",
        targetPath: "components/incepture/templates/openrail/source/pages/page.tsx",
        label: "page.tsx",
        type: "registry:component",
      },
      {
        srcRelativePath: "registry/templates/openrail/tokens.css",
        targetPath: "components/incepture/templates/openrail/tokens.css",
        label: "tokens.css",
        type: "registry:component",
      },
    ],
  },
  {
    slug: "cartly",
    index: "02",
    title: "Cartly Zero-Knowledge Commerce",
    categorySlug: "templates",
    category: "Templates",
    runtime: "client",
    summary:
      "Complete frontend-only Cartly digital commerce template cloned 1:1 with external pages (Landing, Hosted Payment Link, E2EE Demo, Order Receipt) and internal merchant dashboard (/app, Products, Sales, Payments, Payouts, Notifications, Settings) backed by a swappable mock-data adapter.",
    keywords: ["cartly", "template", "commerce", "checkout", "e2ee", "digital", "dashboard", "multi-page"],
    dependencies: ["lucide-react"],
    designSystem: {
      aesthetic:
        "Warm paper #FCFBFA light and deep espresso #121110 dark surfaces paired with Cartly Amber Orange (#E47911 / #FF9900) accents and cobalt rail indicators.",
      themeMode: "dual",
      fonts: [
        { role: "Display / UI Sans", family: "Inter", weights: "400, 500, 600, 700", usage: "Storefront headings, product cards, and dashboard navigation." },
        { role: "Monospace", family: "Geist Mono", weights: "400, 500, 600", usage: "Slugs, asset balances, order IDs, and E2EE fragment hashes." },
      ],
      colors: [
        { name: "Cartly Orange (Light)", value: "#E47911", usage: "Primary buttons, active tabs, text selection" },
        { name: "Cartly Orange (Dark)", value: "#FF9900", usage: "Dark-mode primary actions and highlights" },
        { name: "Warm Paper", value: "#FCFBFA", usage: "Light mode canvas ground" },
        { name: "Espresso Ground", value: "#121110", usage: "Dark mode canvas ground" },
      ],
      radii: [
        { token: "control", value: "10px" },
        { token: "card", value: "20px" },
        { token: "pill", value: "9999px" },
      ],
      edgeCasesHandled: [
        "100% frontend-only with isolated mock-data.ts ($1,000.00 revenue, asset splits, mock buyers & payouts)",
        "External hosted checkout (/pay), E2EE key-split demo (/demo), receipt (/receipt), and 7-tab merchant shell (/app/*)",
        "Default rectangle View-Transition ThemeToggle and Cartly-scoped ::selection highlight",
      ],
    },
    templatePages: [
      { subpath: "", label: "Landing Page", description: "Exact 1:1 Cartly landing page with DM Sans & Figtree fonts, MotionTabs, animated FAQ accordion, and glass navbar." },
      { subpath: "demo", label: "Live Demo Store", description: "Exact SEA Fintech UI Kit & Fiber Commerce Playbook demo store." },
      { subpath: "faucet", label: "CUSD Faucet", description: "Full Nervos Pudge Testnet CUSD faucet with xUDT spec and Fiber whitelist YAML." },
      { subpath: "docs", label: "Documentation", description: "All 14 full Cartly documentation pages with Ctrl+K search and scrollspy TOC." },
      { subpath: "onboarding", label: "Onboarding", description: "Merchant onboarding & email verification view." },
      { subpath: "pay/sea-fintech-ui-kit", label: "Hosted Payment Link", description: "Full 1,710L Fiber checkout with HTLC preimage unlock and status stepper." },
      { subpath: "receipt/ord_475e44a87f8c94099175706e90d8c5df", label: "Order Receipt", description: "Verified settlement receipt with PDF export, SHA-256 copy, and Spore DOB mint card." },
      { subpath: "app", label: "Merchant Overview", description: "Internal workspace overview with heatmap, revenue cards, and recent sales." },
      { subpath: "app/products", label: "Products & Links", description: "Full product catalog with search, filters, edit modal, and E2EE status." },
      { subpath: "app/products/new", label: "New Product", description: "Full 936L product creation form with browser E2EE encryption." },
      { subpath: "app/sales", label: "Sales", description: "Orders ledger and statements export." },
      { subpath: "app/payouts", label: "Payouts", description: "Wallet, Fiber, and bulk CSV payout flows." },
      { subpath: "app/notifications", label: "Notifications", description: "Merchant activity & notification feed." },
      { subpath: "app/settings", label: "Settings", description: "Store profile, E2EE Key Vault, notifications, Fiber node status, and email delivery log." },
    ],
    files: [
      {
        srcRelativePath: "registry/templates/cartly/install-page.tsx",
        targetPath: "app/cartly/[[...path]]/page.tsx",
        label: "install-page.tsx",
        type: "registry:page",
      },
      {
        srcRelativePath: "registry/templates/cartly/cartly-preview.tsx",
        targetPath: "components/incepture/templates/cartly/cartly-preview.tsx",
        label: "cartly-preview.tsx",
        type: "registry:component",
      },
      {
        srcRelativePath: "registry/templates/cartly/tokens.css",
        targetPath: "components/incepture/templates/cartly/tokens.css",
        label: "tokens.css",
        type: "registry:component",
      },
    ],
  },
  {
    slug: "temper",
    index: "03",
    title: "Temper Trading & Risk Suite",
    categorySlug: "templates",
    category: "Templates",
    runtime: "client",
    summary:
      "Complete frontend-only Temper trading, pre-trade risk firewall, and verifiable passport template with external pages (Landing, Stats, Demo, For Traders, Docs, Passport) and internal 4-route trading shell (/app, /app/terminal, /app/backtester, /app/settings) backed by swappable mock data.",
    keywords: ["temper", "template", "trading", "risk", "firewall", "passport", "markets", "multi-page"],
    dependencies: ["lucide-react", "motion"],
    designSystem: {
      aesthetic:
        "Crisp Porcelain #F1F4F9 light and Carbon Obsidian #09090B dark grounds paired with Electric Blue (#2563EB / #1D6BFF) accents and semantic market green/red indicators.",
      themeMode: "dual",
      fonts: [
        { role: "Display / UI Sans", family: "Inter", weights: "400, 500, 600, 700", usage: "Unified Inter typography across terminal, markets, and passports." },
      ],
      colors: [
        { name: "Electric Blue (Light)", value: "#2563EB", usage: "Primary actions and links" },
        { name: "Electric Blue (Dark)", value: "#1D6BFF", usage: "Dark-mode actions and text selection" },
        { name: "Porcelain Ground", value: "#F1F4F9", usage: "Light mode canvas" },
        { name: "Carbon Ground", value: "#09090B", usage: "Dark mode obsidian canvas" },
        { name: "Market Bull", value: "#16C784", usage: "Positive PnL and passed risk checks" },
        { name: "Market Bear", value: "#F23645", usage: "Negative deltas and blocked trades" },
      ],
      radii: [
        { token: "control", value: "8px" },
        { token: "card", value: "12px" },
        { token: "pill", value: "9999px" },
      ],
      edgeCasesHandled: [
        "100% frontend-only with isolated mock-data.ts (+$1,000.00 PnL, live-style markets, strategies, firewall rules)",
        "Composes TemperTrustShowcase & TemperClosingCta on the external landing page",
        "Includes interactive Pre-Trade Risk Firewall slider demo (/demo) and verifiable public Passport (/passport)",
      ],
    },
    templatePages: [
      { subpath: "", label: "Landing Page", description: "Exact 1:1 Temper landing page with HeroOverviewMock, Editorial Statement, Onchain Stats, Flow Diagram, 41-pool Equities Marquee, Trust Showcase, Bento, FAQ, and Closing CTA." },
      { subpath: "stats", label: "Live Stats", description: "Solana Mainnet proof ledger with Guarded Swaps & PolicyAccount PDAs." },
      { subpath: "demo", label: "Interactive Demo", description: "Full 2-tab sandbox with Terminal walkthrough and real Pine IDE Backtester." },
      { subpath: "for-traders", label: "For Traders", description: "Microstructure breakdown, 3-line session guard, and Naive vs. Guarded table." },
      { subpath: "docs", label: "Documentation", description: "All 16 full Temper documentation pages with search and TOC." },
      { subpath: "app", label: "Trading Overview", description: "Internal workspace overview." },
      { subpath: "app/terminal", label: "Terminal", description: "Full 3-tab trading, markets, and risk firewall workspace." },
      { subpath: "app/backtester", label: "Backtester", description: "Full Pine IDE & Replay with lightweight-charts and Strategies tab." },
      { subpath: "app/markets", label: "Markets", description: "All 41 curated Solana tokenized equity CLMM pools." },
      { subpath: "app/firewall", label: "Risk Firewall", description: "Interactive pre-trade risk gate simulator." },
      { subpath: "app/strategies", label: "Strategies", description: "Verified OpenPineScript presets with static lint status." },
      { subpath: "app/passports", label: "Passports", description: "Onchain SPL Memo v2 strategy passport records." },
      { subpath: "app/settings", label: "Settings", description: "Execution mode, default slippage cap, and UI preferences." },
    ],
    files: [
      {
        srcRelativePath: "registry/templates/temper/install-page.tsx",
        targetPath: "app/temper/[[...path]]/page.tsx",
        label: "install-page.tsx",
        type: "registry:page",
      },
      {
        srcRelativePath: "registry/templates/temper/temper-preview.tsx",
        targetPath: "components/incepture/templates/temper/temper-preview.tsx",
        label: "temper-preview.tsx",
        type: "registry:component",
      },
      {
        srcRelativePath: "registry/templates/temper/tokens.css",
        targetPath: "components/incepture/templates/temper/tokens.css",
        label: "tokens.css",
        type: "registry:component",
      },
    ],
  },
  {
    slug: "obsidian-crypto",
    index: "04",
    title: "Obsidian Crypto Trading Template",
    categorySlug: "templates",
    category: "Templates",
    runtime: "client",
    summary:
      "Pure AMOLED black crypto trading landing page + multi-page terminal kit (/app/*, /how-it-works, /demo, /docs) with 3-panel hero markets showcase, interactive 4-tab journey terminal, asymmetric 4-card bento, 250+ asset universe matrix, and Web3 wallet split—zero orange backdrop gradients.",
    keywords: [
      "template",
      "crypto",
      "trading",
      "web3",
      "wallet",
      "amoled",
      "dark",
      "fintech",
      "multi-page",
    ],
    dependencies: ["lucide-react", "three"],
    designSystem: {
      aesthetic:
        "Ultra-clean AMOLED #000000 crypto trading interface with crisp #0B0B0E terminal cards, 1px hairline dividers, and vivid #FF5A1F solid accents—strictly zero muddy orange backdrop gradients.",
      themeMode: "dual",
      fonts: [
        {
          role: "Display / UI Sans",
          family: "Inter",
          weights: "400, 500, 600, 700",
          usage: "Tight-tracked (-0.035em) display headlines, navigation, and cards.",
        },
        {
          role: "Monospace",
          family: "Geist Mono",
          weights: "400, 500, 600",
          usage: "Portfolio balances, prices, 24h deltas, route badges, and ticker grids.",
        },
      ],
      colors: [
        { name: "AMOLED Ground", value: "#000000", usage: "Primary dark page ground" },
        { name: "Terminal Surface", value: "#0B0B0E", usage: "Trading cards, bento & terminal panels" },
        { name: "Flame Accent", value: "#FF5A1F", usage: "Primary CTAs, chart lines, active tab icons, text selection" },
        { name: "Metallic Gold", value: "#F59E0B", usage: "Center 3D coin emblem in asset universe" },
        { name: "Hairline Border", value: "rgba(255,255,255,0.10)", usage: "Crisp card & table dividers" },
        { name: "Light Ground", value: "#F8F7F5", usage: "Clean light-mode ground" },
      ],
      radii: [
        { token: "sm", value: "10px" },
        { token: "md", value: "16px" },
        { token: "lg", value: "22px" },
        { token: "pill", value: "9999px" },
      ],
      edgeCasesHandled: [
        "Orange backdrop radial gradients intentionally removed for pure #000000 AMOLED clarity",
        "Template-scoped ::selection highlight uses #FF5A1F instead of host registry accent",
        "Interactive 4-tab journey terminal swaps copy, balance, and chart spectrum cleanly",
        "Default rectangle View-Transition ThemeToggle wired into navbar and every sub-page",
        "Pre-wired multi-page routes (/app/*, /how-it-works, /demo, /docs) ready to port on demand",
      ],
    },
    templatePages: [
      {
        subpath: "",
        label: "Landing Page",
        description: "Full AMOLED crypto trading landing page with 3-panel hero, tabbed journey, bento grid, asset universe, and Web3 wallet split.",
      },
      {
        subpath: "app",
        label: "Trading Terminal Shell",
        description: "Interactive multi-view crypto terminal (/app, /app/markets, /app/wallet, /app/cards, /app/settings).",
      },
      {
        subpath: "how-it-works",
        label: "How It Works",
        description: "3-step cross-chain settlement overview matching obsidian tokens.",
      },
      {
        subpath: "demo",
        label: "Live Swap Sandbox",
        description: "Interactive instant cross-chain transfer simulator.",
      },
      {
        subpath: "docs",
        label: "Documentation",
        description: "Quickstart, Web3 signer, and CLI install reference.",
      },
    ],
    files: [
      {
        srcRelativePath: "registry/templates/obsidian-crypto/install-page.tsx",
        targetPath: "app/obsidian-crypto/[[...path]]/page.tsx",
        label: "install-page.tsx",
        type: "registry:page",
      },
      {
        srcRelativePath: "registry/templates/obsidian-crypto/obsidian-preview.tsx",
        targetPath: "components/incepture/templates/obsidian-crypto/obsidian-preview.tsx",
        label: "obsidian-preview.tsx",
        type: "registry:component",
      },
      {
        srcRelativePath: "registry/templates/obsidian-crypto/landing-page.tsx",
        targetPath: "components/incepture/templates/obsidian-crypto/landing-page.tsx",
        label: "landing-page.tsx",
        type: "registry:page",
      },
      {
        srcRelativePath: "registry/templates/obsidian-crypto/btc-coin-3d.tsx",
        targetPath: "components/incepture/templates/obsidian-crypto/btc-coin-3d.tsx",
        label: "btc-coin-3d.tsx",
        type: "registry:component",
      },
      {
        srcRelativePath: "registry/templates/obsidian-crypto/subpages.tsx",
        targetPath: "components/incepture/templates/obsidian-crypto/subpages.tsx",
        label: "subpages.tsx",
        type: "registry:page",
      },
      {
        srcRelativePath: "registry/templates/obsidian-crypto/tokens.css",
        targetPath: "components/incepture/templates/obsidian-crypto/tokens.css",
        label: "tokens.css",
        type: "registry:component",
      },
      {
        srcRelativePath: "registry/templates/obsidian-crypto/fonts.ts",
        targetPath: "components/incepture/templates/obsidian-crypto/fonts.ts",
        label: "fonts.ts",
        type: "registry:component",
      },
    ],
  },
  {
    slug: "signal-studio",
    index: "05",
    title: "Signal Studio AI Decisioning Template",
    categorySlug: "templates",
    category: "Templates",
    runtime: "client",
    summary:
      "Editorial AI decisioning landing page on warm ivory #EFEFE3 (light) or matte obsidian #141516 (dark) with electric cobalt #2F4FFF. A stepped circuit line joins four hero stages, node graphs contrast tangled and clean journeys, an isometric three-layer stack introduces the product, and a scroll-drawn line runs through five workflow scenes. Closes with a live decision stream, customer stories, security, and a full-width wordmark footer.",
    keywords: [
      "template",
      "ai",
      "decisioning",
      "orchestration",
      "enterprise",
      "saas",
      "cobalt",
      "light",
      "dark",
      "responsive",
    ],
    dependencies: ["lucide-react"],
    designSystem: {
      aesthetic:
        "Warm ivory #EFEFE3 (light) or matte obsidian #141516 (dark) alternating with charcoal #232323 and electric cobalt #2F4FFF bands, joined by 2px circuit lines that draw on scroll, with a dot-matrix footer.",
      themeMode: "dual",
      fonts: [
        {
          role: "Display / UI Sans",
          family: "Inter Tight",
          weights: "400, 500, 600",
          usage: "Tight-tracked (-0.032em) headlines up to 112px, two-tone contrast headings, and body copy.",
        },
        {
          role: "Monospace",
          family: "Geist Mono",
          weights: "400, 500",
          usage: "Uppercase tracked stage pills, decision stream events, metrics units, and footer headers.",
        },
      ],
      colors: [
        { name: "Electric Cobalt", value: "#2F4FFF", usage: "Announcement bar, circuit lines, clean pipeline band, CTA, footer" },
        { name: "Warm Ivory (Light)", value: "#EFEFE3", usage: "Primary light canvas" },
        { name: "Matte Obsidian (Dark)", value: "#141516", usage: "Primary dark canvas" },
        { name: "Charcoal Band", value: "#232323", usage: "Problem/solution, trust band, and Core Studio card" },
        { name: "Coral Alert", value: "#F4633A", usage: "Failed node markers and funnel drop-off indicator" },
        { name: "Emerald Success", value: "#5BE878", usage: "Completed tracks, approvals, and converted badges" },
      ],
      radii: [
        { token: "control", value: "12px" },
        { token: "card", value: "24px" },
        { token: "pill", value: "9999px" },
      ],
      edgeCasesHandled: [
        "Full dual-mode light (warm ivory) and dark (matte obsidian) theme toggle via rectangle View Transition",
        "Sized by container queries, so embedded previews and narrow columns lay out like small screens",
        "Replayable hero run, dismissible announcement bar, and live Approve / Request changes state",
        "Pause control for all moving rows; reduced motion shows every section still and complete",
      ],
    },
    templatePages: [
      {
        subpath: "",
        label: "Landing Page",
        description:
          "Complete 9-section responsive editorial AI decisioning landing page in Light & Dark Mode.",
      },
    ],
    files: [
      {
        srcRelativePath: "registry/templates/signal-studio/install-page.tsx",
        targetPath: "app/signal-studio/page.tsx",
        label: "install-page.tsx",
        type: "registry:page",
      },
      {
        srcRelativePath: "registry/templates/signal-studio/landing-page.tsx",
        targetPath: "components/incepture/templates/signal-studio/landing-page.tsx",
        label: "landing-page.tsx",
        type: "registry:page",
      },
      {
        srcRelativePath: "registry/templates/signal-studio/tokens.css",
        targetPath: "components/incepture/templates/signal-studio/tokens.css",
        label: "tokens.css",
        type: "registry:component",
      },
    ],
  },
  {
    slug: "culvert-devtool",
    index: "06",
    title: "Culvert Developer Tunnel Template",
    categorySlug: "templates",
    category: "Templates",
    runtime: "client",
    summary:
      "Developer tool landing page on near-black #0C0A0A (dark) or warm stone #E7E5E4 (light) with deep forest green panels, laid out as one ruled column. An animated icon grid opens the page, three desktop app demos play with a cursor and a progress ring, an agent session types itself into a terminal, and a team dashboard, region map, itemised invoices and dithered pixel hills fill the rest.",
    keywords: [
      "template",
      "developer-tools",
      "devtool",
      "tunnel",
      "localhost",
      "webhooks",
      "terminal",
      "saas",
      "light",
      "dark",
      "responsive",
    ],
    dependencies: ["lucide-react"],
    designSystem: {
      aesthetic:
        "A single 1248px column drawn with 1px rules on near-black #0C0A0A or warm stone #E7E5E4. Rounded panels sit 8px inside the rules, in forest green #0B1C09, charcoal and stone, with mint pixel art and monospace display type.",
      themeMode: "dual",
      fonts: [
        {
          role: "Display Mono",
          family: "Cascadia Mono",
          weights: "350, 600",
          usage: "Hero headline at 50px, section numerals, terminal session, tags, and invoices.",
        },
        {
          role: "UI Sans",
          family: "Inter",
          weights: "400, 500, 600",
          usage: "Tight-tracked (-0.05em) section headings up to 52px, body copy, and product screens.",
        },
      ],
      colors: [
        { name: "Forest Green", value: "#0B1C09", usage: "Hero, quote, and closing panels in both themes" },
        { name: "Near Black (Dark)", value: "#0C0A0A", usage: "Primary dark canvas" },
        { name: "Warm Stone (Light)", value: "#E7E5E4", usage: "Primary light canvas" },
        { name: "Pixel Mint", value: "#ADEDA5", usage: "Dithered hills and hero icons" },
        { name: "Action Green", value: "#A7E68F", usage: "Closing call to action and terminal highlights" },
        { name: "Tile Yellow", value: "#F1ED94", usage: "Mosaic tiles over the hero portrait" },
        { name: "Selection Blue", value: "#2C62D6", usage: "Selected rows in the app demos" },
      ],
      radii: [
        { token: "control", value: "8px" },
        { token: "card", value: "12px" },
        { token: "window", value: "16px" },
      ],
      edgeCasesHandled: [
        "Full dual-mode light (warm stone) and dark (near-black) theme toggle via rectangle View Transition",
        "Sized by container queries, and product screens scale to fit any width",
        "Every moving section has a pause control and stops when scrolled away; reduced motion shows finished stills",
        "S and D keys follow the main links, and never fire while typing",
      ],
    },
    templatePages: [
      {
        subpath: "",
        label: "Landing Page",
        description: "Complete 15-section responsive developer tool landing page in Light & Dark Mode.",
      },
    ],
    files: [
      {
        srcRelativePath: "registry/templates/culvert-devtool/install-page.tsx",
        targetPath: "app/culvert-devtool/page.tsx",
        label: "install-page.tsx",
        type: "registry:page",
      },
      {
        srcRelativePath: "registry/templates/culvert-devtool/landing-page.tsx",
        targetPath: "components/incepture/templates/culvert-devtool/landing-page.tsx",
        label: "landing-page.tsx",
        type: "registry:page",
      },
      {
        srcRelativePath: "registry/templates/culvert-devtool/tokens.css",
        targetPath: "components/incepture/templates/culvert-devtool/tokens.css",
        label: "tokens.css",
        type: "registry:component",
      },
    ],
  },
  {
    slug: "plumb-agentic",
    index: "07",
    title: "Plumb Agentic Program Template",
    categorySlug: "templates",
    category: "Templates",
    runtime: "client",
    summary:
      "Agent platform landing page on graphite #282828 (dark) or limestone #EFECE6 (light), ruled with fine vertical lines and one blue, #3F77E8. Weights slide along the rules, a full product window sits under a 104px headline, and square-cut monospace labels introduce line-art steps, four product panels, a striped lens and scan-line readouts. Closes with a role-by-role index and a ruled call to action.",
    keywords: [
      "template",
      "ai",
      "agents",
      "program-management",
      "enterprise",
      "saas",
      "industrial",
      "grid",
      "light",
      "dark",
      "responsive",
    ],
    dependencies: ["lucide-react"],
    designSystem: {
      aesthetic:
        "Square-cornered industrial layout on graphite #282828 or limestone #EFECE6, built from 1px vertical rules about 11px apart, with punched-hole dots, scan-line numerals and a single signal blue.",
      themeMode: "dual",
      fonts: [
        {
          role: "Display / UI Sans",
          family: "Instrument Sans",
          weights: "400, 500, 550, 600, 700",
          usage: "Tight-tracked (-0.04em) headlines up to 134px, body copy, and product screens.",
        },
        {
          role: "Monospace",
          family: "Kode Mono",
          weights: "400, 500, 700",
          usage: "Uppercase eyebrows, captions, status labels, and scan-line readouts.",
        },
      ],
      colors: [
        { name: "Signal Blue", value: "#3F77E8", usage: "Primary actions, sliding weights, and the result panel" },
        { name: "Graphite (Dark)", value: "#282828", usage: "Primary dark canvas" },
        { name: "Limestone (Light)", value: "#EFECE6", usage: "Primary light canvas" },
        { name: "Raised Band", value: "#303030", usage: "How it works and core features sections in dark mode" },
        { name: "Pit", value: "#1F1F1F", usage: "Closing call to action in dark mode" },
        { name: "Bone", value: "#DCD6CA", usage: "Line-art icons and the lens mark" },
      ],
      radii: [
        { token: "control", value: "0px" },
        { token: "card", value: "0px" },
        { token: "pill", value: "9999px" },
      ],
      edgeCasesHandled: [
        "Full dual-mode light (limestone) and dark (graphite) theme toggle via rectangle View Transition",
        "Sized by container queries, and product screens scale to fit any width",
        "One control pauses all page motion; reduced motion shows every section still and complete",
        "Collapsible menu and a swipe-friendly logo row on small screens",
      ],
    },
    templatePages: [
      {
        subpath: "",
        label: "Landing Page",
        description: "Complete 11-section responsive agent platform landing page in Light & Dark Mode.",
      },
    ],
    files: [
      {
        srcRelativePath: "registry/templates/plumb-agentic/install-page.tsx",
        targetPath: "app/plumb-agentic/page.tsx",
        label: "install-page.tsx",
        type: "registry:page",
      },
      {
        srcRelativePath: "registry/templates/plumb-agentic/landing-page.tsx",
        targetPath: "components/incepture/templates/plumb-agentic/landing-page.tsx",
        label: "landing-page.tsx",
        type: "registry:page",
      },
      {
        srcRelativePath: "registry/templates/plumb-agentic/tokens.css",
        targetPath: "components/incepture/templates/plumb-agentic/tokens.css",
        label: "tokens.css",
        type: "registry:component",
      },
    ],
  },
  {
    slug: "skyline-saas",
    index: "01",
    title: "Skyline Cloud SaaS Template",
    categorySlug: "templates",
    category: "Templates",
    runtime: "client",
    summary:
      "Complete 10-section sky-blue light-mode SaaS landing page + multi-page kit (In-App Shell, How It Works, Interactive Demo, Docs) with locked design tokens, mixed sans/italic-serif display typography, and zero external UI lock-in.",
    keywords: [
      "template",
      "saas",
      "landing",
      "sky",
      "blue",
      "light",
      "dashboard",
      "multi-page",
      "app-shell",
    ],
    dependencies: ["lucide-react"],
    designSystem: {
      aesthetic:
        "Airy high-trust light-mode SaaS pairing an electric azure-to-cloud hero with crisp #FFFFFF ground, ice-blue #F5F8FF bento cards, vibrant cobalt #1870FF accents, and one high-contrast #0B0D12 testimonial anchor.",
      themeMode: "dual",
      fonts: [
        {
          role: "Display / UI Sans",
          family: "Inter",
          weights: "400, 500, 600, 700",
          usage: "Headlines (-0.03em tracking), body copy, UI controls, and tabular metrics.",
        },
        {
          role: "Editorial Italic Accent",
          family: "Instrument Serif (Italic)",
          weights: "400 italic",
          usage: "Expressive hero emphasis phrase paired inline with geometric sans.",
        },
        {
          role: "Monospace",
          family: "Geist Mono",
          weights: "400, 500",
          usage: "Route labels, keyboard hints, eyebrows, and tabular numeric columns.",
        },
      ],
      colors: [
        { name: "Primary Cobalt", value: "#1870FF", usage: "Buttons, active pills, checkmarks, center hub" },
        { name: "Deep Cobalt", value: "#0B57EB", usage: "Gradient depth & hover states" },
        { name: "Sky Bright", value: "#3B93FF", usage: "Hero sky & card gradient highlights" },
        { name: "Pure Ground", value: "#FFFFFF", usage: "Main page ground & elevated cards" },
        { name: "Ice Surface", value: "#F5F8FF", usage: "Bento containers, FAQ & secondary cards" },
        { name: "Ink Primary", value: "#0F172A", usage: "Primary headings & table titles" },
        { name: "Hairline Border", value: "#E5EDF8", usage: "1px crisp card & table dividers" },
        { name: "Contrast Anchor", value: "#0B0D12", usage: "Featured dark testimonial & code blocks" },
      ],
      radii: [
        { token: "sm", value: "8px" },
        { token: "md", value: "14px" },
        { token: "lg", value: "20px" },
        { token: "xl", value: "24px" },
        { token: "pill", value: "9999px" },
      ],
      edgeCasesHandled: [
        "Container-query (@container) responsiveness works identically in 390px mobile previews and 1440px full-viewport screens",
        "Hero cloud photo fades seamlessly into pure #FFFFFF with a bottom gradient mask—zero hard seam at any aspect ratio",
        "Interactive states built in: AI card selector, live workflow toggle, integration category filter, Monthly/Annual billing switch, smooth CSS-grid FAQ accordion, and newsletter state",
        "Zero external brand assets or third-party dependencies beyond lucide-react",
        "Multi-page route map pre-wired (/app/*, /how-it-works, /demo, /docs) so new product pages drop straight into the same shell",
      ],
    },
    templatePages: [
      {
        subpath: "",
        label: "Landing Page",
        description: "Full 10-section marketing landing page with hero dashboard, bento grid, integrations, pricing, testimonials, FAQ, CTA, and footer.",
      },
      {
        subpath: "app",
        label: "In-App Workspace Shell",
        description: "Interactive SaaS app shell (/app, /app/projects, /app/analytics, /app/settings) matching the hero window.",
      },
      {
        subpath: "how-it-works",
        label: "How It Works",
        description: "Dedicated 3-step onboarding walkthrough styled with identical skyline tokens.",
      },
      {
        subpath: "demo",
        label: "Interactive Demo",
        description: "Live workflow simulation sandbox for prospects and stakeholders.",
      },
      {
        subpath: "docs",
        label: "Documentation",
        description: "Quickstart and token reference layout with sidebar navigation.",
      },
    ],
    files: [
      {
        srcRelativePath: "registry/templates/skyline-saas/install-page.tsx",
        targetPath: "app/skyline-saas/[[...path]]/page.tsx",
        label: "install-page.tsx",
        type: "registry:page",
      },
      {
        srcRelativePath: "registry/templates/skyline-saas/skyline-preview.tsx",
        targetPath: "components/incepture/templates/skyline-saas/skyline-preview.tsx",
        label: "skyline-preview.tsx",
        type: "registry:component",
      },
      {
        srcRelativePath: "registry/templates/skyline-saas/landing-page.tsx",
        targetPath: "components/incepture/templates/skyline-saas/landing-page.tsx",
        label: "landing-page.tsx",
        type: "registry:page",
      },
      {
        srcRelativePath: "registry/templates/skyline-saas/subpages.tsx",
        targetPath: "components/incepture/templates/skyline-saas/subpages.tsx",
        label: "subpages.tsx",
        type: "registry:page",
      },
      {
        srcRelativePath: "registry/templates/skyline-saas/tokens.css",
        targetPath: "components/incepture/templates/skyline-saas/tokens.css",
        label: "tokens.css",
        type: "registry:component",
      },
      {
        srcRelativePath: "registry/templates/skyline-saas/fonts.ts",
        targetPath: "components/incepture/templates/skyline-saas/fonts.ts",
        label: "fonts.ts",
        type: "registry:component",
      },
    ],
  },
  {
    slug: "support-always-on-cta",
    index: "01",
    title: "Always-On Support CTA",
    categorySlug: "cta",
    category: "CTA",
    runtime: "client",
    summary:
      "Two-column 24/7 global support CTA pairing bold display copy, overlapping language flag badges, dual action buttons, and a moody indigo-scrimmed support hub photo card with overlaid KPI metrics.",
    keywords: ["cta", "support", "24/7", "help", "stats", "flags", "global"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/support-always-on-cta.tsx",
        targetPath: "components/incepture/support-always-on-cta.tsx",
        label: "support-always-on-cta.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "how-it-works-flip",
    index: "01",
    title: "3D Flip How It Works",
    categorySlug: "features",
    category: "Features",
    runtime: "client",
    summary:
      "Scroll-driven 3D split-and-flip workflow showcase that transforms a unified panoramic banner into three fanned gradient step cards with sculpted metallic emblems and click-to-flip controls.",
    keywords: [
      "how-it-works",
      "steps",
      "flip",
      "3d",
      "scroll",
      "cards",
      "workflow",
      "process",
    ],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/how-it-works-flip.tsx",
        targetPath: "components/incepture/how-it-works-flip.tsx",
        label: "how-it-works-flip.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "openrail-globe-hero",
    index: "01",
    title: "OpenRail 3D Globe Hero",
    categorySlug: "hero",
    category: "Hero",
    runtime: "client",
    summary:
      "1:1 OpenRail landing hero featuring a masked grid backdrop, dual pill CTAs, and an interactive Three.js dotted globe with orbiting chain icons and tap-to-settle chips.",
    keywords: ["openrail", "globe", "hero", "threejs", "stablecoin", "near", "3d"],
    dependencies: ["lucide-react", "three"],
    files: [
      {
        srcRelativePath: "registry/openrail-globe-hero.tsx",
        targetPath: "components/incepture/openrail-globe-hero.tsx",
        label: "openrail-globe-hero.tsx",
        type: "registry:block",
      },
      {
        srcRelativePath: "registry/openrail-globe/world.js",
        targetPath: "components/incepture/openrail-globe/world.js",
        label: "openrail-globe/world.js",
        type: "registry:component",
      },
      {
        srcRelativePath: "registry/openrail-globe/world.d.ts",
        targetPath: "components/incepture/openrail-globe/world.d.ts",
        label: "openrail-globe/world.d.ts",
        type: "registry:component",
      },
    ],
  },
  {
    slug: "openrail-ring-carousel",
    index: "02",
    title: "OpenRail 3D Ring Carousel",
    categorySlug: "carousel",
    category: "Carousel",
    runtime: "client",
    summary:
      "1:1 OpenRail cylindrical 3D momentum ring showcase of app screens with speed-sensitive motion blur, pointer drag inertia, auto-rotation, and keyboard arrows.",
    keywords: ["openrail", "ring", "carousel", "3d", "screens", "showcase", "momentum"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/openrail-ring-carousel.tsx",
        targetPath: "components/incepture/openrail-ring-carousel.tsx",
        label: "openrail-ring-carousel.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "temper-closing-cta",
    index: "03",
    title: "Temper Closing CTA Card",
    categorySlug: "cta",
    category: "CTA",
    runtime: "client",
    summary:
      "Byte-identical Temper closing CTA card with an overlapping token flow strip, brand mark, subtle atmospheric bottom glow, and dual action buttons.",
    keywords: ["temper", "cta", "closing", "tokens", "card", "banner"],
    dependencies: [],
    files: [
      {
        srcRelativePath: "registry/temper-closing-cta.tsx",
        targetPath: "components/incepture/temper-closing-cta.tsx",
        label: "temper-closing-cta.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "openrail-band-cta",
    index: "04",
    title: "OpenRail Accent Band CTA",
    categorySlug: "cta",
    category: "CTA",
    runtime: "client",
    summary:
      "Byte-identical OpenRail cobalt accent CTA band with decorative squiggle, dual pill CTAs, fanned gradient CoinCards, and floating payment toast notices.",
    keywords: ["openrail", "cta", "band", "cards", "toast", "payments"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/openrail-band-cta.tsx",
        targetPath: "components/incepture/openrail-band-cta.tsx",
        label: "openrail-band-cta.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "temper-trust-showcase",
    index: "05",
    title: "Temper Trust Showcase (Ash)",
    categorySlug: "features",
    category: "Features",
    runtime: "client",
    summary:
      "Temper's auto-advancing 4-point trust & features showcase with ash progress sweep fill, dot-grid stage, ash bottom glow, and tilted rising visual cards.",
    keywords: ["temper", "trust", "features", "ash", "progress", "showcase", "timeline"],
    dependencies: ["lucide-react", "motion"],
    files: [
      {
        srcRelativePath: "registry/temper-trust-showcase.tsx",
        targetPath: "components/incepture/temper-trust-showcase.tsx",
        label: "temper-trust-showcase.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "aurora-fluted-hero",
    aliases: ["aurora-hero"],
    index: "06",
    title: "Aurora Fluted Hero",
    categorySlug: "hero",
    category: "Hero",
    runtime: "client",
    summary:
      "Responsive dark SaaS hero with fluted vertical light beams, navigation bar, feature pills, floating angled cards, and a logo strip. Includes live color picker.",
    keywords: ["aurora", "green", "fluted", "saas", "landing", "synthchat", "beams"],
    dependencies: ["lucide-react"],
    accentConfig: {
      defaultColor: "#42b84a",
      presets: [
        { label: "Emerald", value: "#42b84a" },
        { label: "Cyan", value: "#06b6d4" },
        { label: "Electric Blue", value: "#3b82f6" },
        { label: "Amber", value: "#f59e0b" },
        { label: "Crimson", value: "#ef4444" },
      ],
    },
    files: [
      {
        srcRelativePath: "registry/aurora-hero.tsx",
        targetPath: "components/incepture/aurora-fluted-hero.tsx",
        label: "aurora-fluted-hero.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "rotating-logo-sphere",
    index: "02",
    title: "Rotating 3D Logo Sphere",
    categorySlug: "features",
    category: "Features",
    runtime: "client",
    summary:
      "Interactive Fibonacci 3D sphere of integration logos that conform to the spherical surface with auto-rotation, pointer drag momentum, and depth perspective.",
    keywords: ["sphere", "3d", "logos", "integrations", "orbit", "globe", "toolcraft"],
    dependencies: [],
    files: [
      {
        srcRelativePath: "registry/rotating-logo-sphere.tsx",
        targetPath: "components/incepture/rotating-logo-sphere.tsx",
        label: "rotating-logo-sphere.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "exchange-dashboard",
    index: "03",
    title: "Portfolio & Exchange Dashboard",
    categorySlug: "dashboard",
    category: "Dashboard",
    runtime: "client",
    summary:
      "Full 3-column AMOLED crypto & tokenized-stocks portfolio dashboard with watchlist, interactive swap card, glowing bar chart, sparklines, holdings donut, and bottom mobile dock.",
    keywords: ["crypto", "trading", "stocks", "wallet", "bento", "charts", "fintech"],
    dependencies: ["lucide-react"],
    accentConfig: {
      defaultColor: "#f6e83a",
      presets: [
        { label: "Solar Yellow", value: "#f6e83a" },
        { label: "Mint", value: "#4ade80" },
        { label: "Sky", value: "#38bdf8" },
        { label: "Ember", value: "#f97316" },
        { label: "Rose", value: "#fb7185" },
      ],
    },
    files: [
      {
        srcRelativePath: "registry/exchange-dashboard.tsx",
        targetPath: "components/incepture/exchange-dashboard.tsx",
        label: "exchange-dashboard.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "prism-pillars",
    index: "04",
    title: "3D Isometric Accordion Pillars",
    categorySlug: "features",
    category: "Features",
    runtime: "client",
    summary:
      "Interactive 3D beveled isometric cuboid accordion on pure AMOLED black—retains 3D cuboid geometry on both desktop pillars and stacked mobile slabs.",
    keywords: ["3d", "isometric", "accordion", "cuboid", "pillars", "tracks"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/prism-pillars.tsx",
        targetPath: "components/incepture/prism-pillars.tsx",
        label: "prism-pillars.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "spotlight-carousel",
    index: "05",
    title: "Spotlight Carousel",
    categorySlug: "carousel",
    category: "Carousel",
    runtime: "client",
    summary:
      "Smooth AMOLED spotlight carousel with spring slide transitions, metric callout panel, arrow navigation, and interactive dot indicators.",
    keywords: ["slider", "slides", "carousel", "showcase", "metrics"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/spotlight-carousel.tsx",
        targetPath: "components/incepture/spotlight-carousel.tsx",
        label: "spotlight-carousel.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "faq-accordion",
    index: "06",
    title: "Smooth FAQ Accordion",
    categorySlug: "features",
    category: "Features",
    runtime: "client",
    summary:
      "AMOLED jet-black FAQ accordion using CSS Grid row transitions (0fr → 1fr) and rotating plus triggers for jank-free expand/collapse motion.",
    keywords: ["faq", "questions", "accordion", "help", "support"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/faq-accordion.tsx",
        targetPath: "components/incepture/faq-accordion.tsx",
        label: "faq-accordion.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "architectural-footer",
    index: "07",
    title: "Architectural Footer",
    categorySlug: "footer",
    category: "Footer",
    runtime: "client",
    summary:
      "Multi-column AMOLED footer with brand mark, live system status pill, structured navigation columns, and colophon strip.",
    keywords: ["footer", "links", "colophon", "sitemap", "bottom"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/architectural-footer.tsx",
        targetPath: "components/incepture/architectural-footer.tsx",
        label: "architectural-footer.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "hero-split",
    index: "08",
    title: "Editorial Split Hero",
    categorySlug: "hero",
    category: "Hero",
    runtime: "client",
    summary:
      "Asymmetric two-column hero with eyebrow, tight-tracked display headline, dual CTAs, checklist highlights, and a live telemetry card.",
    keywords: ["hero", "split", "editorial", "cta", "landing"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/hero-split.tsx",
        targetPath: "components/incepture/hero-split.tsx",
        label: "hero-split.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "navbar-command",
    index: "09",
    title: "Command Navbar",
    categorySlug: "navigation",
    category: "Navigation",
    runtime: "client",
    summary:
      "Sticky frosted navigation bar with keyboard search trigger (⌘K), CTA button, and accessible mobile menu drawer.",
    keywords: ["navbar", "header", "menu", "navigation", "drawer"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/navbar-command.tsx",
        targetPath: "components/incepture/navbar-command.tsx",
        label: "navbar-command.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "pricing-tiers",
    index: "10",
    title: "Pricing Tiers",
    categorySlug: "pricing",
    category: "Pricing",
    runtime: "client",
    summary:
      "Three-tier pricing layout with an interactive Monthly / Annual billing switch and highlighted recommended plan.",
    keywords: ["pricing", "plans", "billing", "tiers", "saas"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/pricing-tiers.tsx",
        targetPath: "components/incepture/pricing-tiers.tsx",
        label: "pricing-tiers.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "metrics-strip",
    index: "11",
    title: "Architectural Metrics Strip",
    categorySlug: "features",
    category: "Features",
    runtime: "client",
    summary:
      "Hairline-divided four-column KPI band with tabular numerals and zero client JavaScript — renders as a pure Server Component.",
    keywords: ["metrics", "kpi", "stats", "numbers", "strip"],
    dependencies: [],
    files: [
      {
        srcRelativePath: "registry/metrics-strip.tsx",
        targetPath: "components/incepture/metrics-strip.tsx",
        label: "metrics-strip.tsx",
        type: "registry:block",
      },
    ],
  },
  {
    slug: "auth-card",
    index: "12",
    title: "Auth Card",
    categorySlug: "components",
    category: "Components",
    runtime: "client",
    summary:
      "Sign-in and sign-up card with OAuth buttons, email/password validation, and instant mode switching.",
    keywords: ["auth", "login", "signup", "form", "oauth"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/auth-card.tsx",
        targetPath: "components/incepture/auth-card.tsx",
        label: "auth-card.tsx",
        type: "registry:component",
      },
    ],
  },
  {
    slug: "command-palette",
    index: "13",
    title: "Command Palette",
    categorySlug: "components",
    category: "Components",
    runtime: "client",
    summary:
      "Instant-filter command menu with keyboard shortcut badges and action feedback for power-user hackathon apps.",
    keywords: ["command", "palette", "search", "cmdk", "shortcuts"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/command-palette.tsx",
        targetPath: "components/incepture/command-palette.tsx",
        label: "command-palette.tsx",
        type: "registry:component",
      },
    ],
  },
  {
    slug: "ai-chat-stream",
    index: "14",
    title: "Streaming AI Chat",
    categorySlug: "fullstack",
    category: "Full-Stack",
    runtime: "fullstack",
    summary:
      "End-to-end streaming chat panel paired with a Next.js Route Handler using ReadableStream. Deployable straight to Vercel.",
    keywords: ["ai", "chat", "stream", "sse", "llm", "server", "api"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/ai-chat-stream.tsx",
        targetPath: "components/incepture/ai-chat-stream.tsx",
        label: "ai-chat-stream.tsx",
        type: "registry:block",
      },
      {
        srcRelativePath: "app/api/demo/chat/route.ts",
        targetPath: "app/api/demo/chat/route.ts",
        label: "api/demo/chat/route.ts",
        type: "registry:page",
      },
    ],
  },
  {
    slug: "waitlist-action",
    index: "15",
    title: "Waitlist Capture + API",
    categorySlug: "fullstack",
    category: "Full-Stack",
    runtime: "fullstack",
    summary:
      "Email waitlist form wired to a server-validated Next.js POST Route Handler with loading, success, and error states.",
    keywords: ["waitlist", "email", "signup", "api", "server", "form"],
    dependencies: ["lucide-react"],
    files: [
      {
        srcRelativePath: "registry/waitlist-action.tsx",
        targetPath: "components/incepture/waitlist-action.tsx",
        label: "waitlist-action.tsx",
        type: "registry:block",
      },
      {
        srcRelativePath: "app/api/demo/waitlist/route.ts",
        targetPath: "app/api/demo/waitlist/route.ts",
        label: "api/demo/waitlist/route.ts",
        type: "registry:page",
      },
    ],
  },
];

export function findRegistryMeta(slug: string): RegistryItemMeta | undefined {
  const cleanSlug = slug.replace(/\.json$/, "");
  return REGISTRY_ITEMS.find(
    (item) => item.slug === cleanSlug || item.aliases?.includes(cleanSlug)
  );
}

export function getRegistryItem(slug: string): RegistryItemWithCode | null {
  const meta = findRegistryMeta(slug);
  if (!meta) return null;

  const sources = meta.files.map((file) => {
    const absPath = path.join(process.cwd(), "src", file.srcRelativePath);
    const content = readFileSync(absPath, "utf8");
    return {
      label: file.label,
      targetPath: file.targetPath,
      type: file.type,
      content,
    };
  });

  return { ...meta, sources };
}

export function getAllRegistryItemsWithCode(): RegistryItemWithCode[] {
  return REGISTRY_ITEMS.map((meta) => getRegistryItem(meta.slug)!);
}

export function getRegistryItemsByCategory(categorySlug: CategorySlug): RegistryItemMeta[] {
  return REGISTRY_ITEMS.filter((item) => item.categorySlug === categorySlug);
}
