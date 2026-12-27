# ui.incepture.dev

Reusable React + Tailwind CSS v4 page sections, UI components, and full-stack Next.js server blocks built for rapid shipping and hackathons.

## Quick Import

Import any block directly into a Next.js + Tailwind project via the shadcn CLI:

```bash
npx shadcn@latest add https://ui.incepture.dev/r/hero-split.json
```

Templates install complete: every page, component, style, npm dependency, and image their preview uses, plus a working route at `/<slug>`.

Browse all available registry entries at [`/r/registry.json`](https://ui.incepture.dev/r/registry.json).

## Local Development

```bash
npm install
npm run dev
```

## Architecture

- `src/registry/` — Self-contained React + Tailwind reusable components and sections.
- `src/app/api/demo/` — Real Next.js Route Handlers backing full-stack blocks (streaming chat, waitlist API) so server-rendered blocks run live on Vercel.
- `src/lib/registry.ts` — Single-source-of-truth catalog metadata and source reader.
- `src/lib/registry-install.ts` — Traces each entry's imports and assets to build its complete install payload.
- `src/app/llms.txt/route.ts` — Catalog guide for language models, generated from the registry.
- `src/app/r/registry.json/route.ts` & `src/app/r/[slug]/route.ts` — shadcn-compatible JSON registry endpoints with CORS enabled.

## Deploy on Vercel (`ui.incepture.dev`)

1. Import `deyoungjohn/incepture-ui` as a new Vercel project (Framework Preset: **Next.js**).
2. Add custom domain `ui.incepture.dev` in Vercel Project Settings → Domains (CNAME `ui` → `cname.vercel-dns.com`).
3. Both static pages and server-rendered Route Handlers deploy automatically.
