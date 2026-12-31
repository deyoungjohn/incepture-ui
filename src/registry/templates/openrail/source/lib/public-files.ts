import { howItWorksMarkdown } from "./how-it-works";
import { PROOF_CONTRACT, PROOF_ROWS } from "./proof-data";

/** Files the original site serves next to its pages. Here each link carries its own content, so it needs no server. */
const PUBLIC_FILES: Record<string, () => string> = {
  "/proof.json": () =>
    `data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify({ contract: PROOF_CONTRACT, rows: PROOF_ROWS }, null, 2))}`,
  "/how-it-works.md": () => `data:text/markdown;charset=utf-8,${encodeURIComponent(howItWorksMarkdown())}`,
};

export const isPublicFile = (path: string) => path in PUBLIC_FILES;

/** Props for a plain `<a>` that downloads one of those files. */
export function publicFileProps(path: string): { href: string; download: string } {
  return { href: PUBLIC_FILES[path](), download: path.slice(1) };
}
