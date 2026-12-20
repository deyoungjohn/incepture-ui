# Project Rules

1. **No Brand Names**: Never include brand names in the code, docs, UI, commit messages, PR titles, or anywhere else.
2. **Default Theme Toggle**: Use the rectangle View Transitions theme toggle (`src/components/theme-toggle.tsx` — `document.startViewTransition` with `clip-path: inset(...)` reveal on `::view-transition-new(root)` over `400ms ease-out`, defaulting to `bottom-up`, with `prefers-reduced-motion` and unsupported-browser fallback) for all projects by default unless otherwise stated.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
