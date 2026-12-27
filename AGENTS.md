# Project Rules

1. **No Third-Party Brand Names**: Never include third-party brand names in the code, docs, UI, commit messages, PR titles, or anywhere else. The owner's own products (Openrail, Cartly, Temper) are exempt and may be named anywhere.
2. **Default Theme Toggle**: Use the rectangle View Transitions theme toggle (`src/components/theme-toggle.tsx` — `document.startViewTransition` with `clip-path: inset(...)` reveal on `::view-transition-new(root)` over `400ms ease-out`, defaulting to `bottom-up`, with `prefers-reduced-motion` and unsupported-browser fallback) for all projects by default unless otherwise stated.
3. **Installs Match Previews**: A template's registry entry must install everything its live preview uses: every imported source file, npm dependency, font, and public asset. `src/lib/registry-install.ts` traces these from the files the entry lists, so don't list them by hand. After changing a template, install it into a clean project and check that it builds and matches the preview.
4. **`llms.txt` Describes This Catalog**: `/llms.txt` must describe this component and template catalog, never one of the products a template is ported from. It is generated from the registry by `src/app/llms.txt/route.ts`; don't add a static `public/llms.txt`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
