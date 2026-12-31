import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import packageJson from "../../package.json";
import type { RegistryItemMeta } from "./registry-meta";

/**
 * Builds the complete install payload for a registry item: starting from the files its entry
 * lists, it follows every import and public asset, so an install always matches the preview.
 */

export interface InstallFile {
  path: string;
  target: string;
  type: "registry:component" | "registry:block" | "registry:page" | "registry:file";
  content: string;
}

export interface InstallPayload {
  files: InstallFile[];
  dependencies: string[];
  cssVars?: { theme: Record<string, string> };
}

const ROOT = process.cwd();
const HOST_VERSIONS: Record<string, string> = packageJson.dependencies;
/** Already present in every project these entries install into. */
const PROVIDED = new Set(["react", "react-dom", "next"]);
/** Standard names a consumer's theme already maps to itself. Each template sets them in tokens.css. */
const CONSUMER_COLORS = new Set(["background", "foreground", "muted", "muted-foreground", "card", "ring"]);

const TEMPLATES = "src/registry/templates";
const ALIASES: [prefix: string, dir: string][] = [
  ["@temper/core/", `${TEMPLATES}/temper/source/core/`],
  ["@or/", `${TEMPLATES}/openrail/source/`],
  ["@ct/", `${TEMPLATES}/cartly/source/`],
  ["@tp/", `${TEMPLATES}/temper/source/`],
  ["@/", "src/"],
];

/** Tailwind's own corner sizes. A project set up for this install redefines the names, which would change the design. */
const RADII: Record<string, string> = {
  xs: "0.125rem",
  sm: "0.25rem",
  md: "0.375rem",
  lg: "0.5rem",
  xl: "0.75rem",
  "2xl": "1rem",
  "3xl": "1.5rem",
  "4xl": "2rem",
};
const ROUNDED = /(?<![\w-])(rounded(?:-(?:[trblse]|tl|tr|bl|br|ss|se|es|ee))?)-(xs|sm|md|lg|xl|2xl|3xl|4xl)(?![\w-])/g;

const IMPORT =
  /(^[ \t]*(?:import|export)\s+(?:[\w*{][^"'`;]*?\sfrom\s+)?|^[ \t]*\}\s*from\s+|\bimport\(\s*)(["'])([^"'\n]+)\2/gm;
const CSS_IMPORT = /(@import\s+)(["'])([^"'\n]+)\2/g;
const ASSET = /["'`(](\/[\w@.\-/${}]+\.(?:png|jpe?g|webp|avif|gif|ico|svg|woff2?|mp4|glb|txt))(?=["'`)?#])/g;

/** A folder handed to code that adds the file name itself, such as `iconBase: "/icons/"`. */
const ASSET_FOLDER = /\w+Base:\s*["'`](\/(?:[\w@.-]+\/)+)["'`]/g;

/** Every path here is in src/ or public/, which next.config.ts includes in the endpoint's output. */
const abs = (file: string) => path.join(/*turbopackIgnore: true*/ ROOT, file);
const read = (file: string) => readFileSync(abs(file), "utf8");
const isFile = (file: string) => existsSync(abs(file)) && statSync(abs(file)).isFile();

function resolveImport(from: string, specifier: string): string | null {
  let base: string | null = null;
  if (specifier === "@temper/core") base = `${TEMPLATES}/temper/source/core/index`;
  else if (specifier.startsWith(".")) base = path.posix.join(path.posix.dirname(from), specifier);
  else {
    const alias = ALIASES.find(([prefix]) => specifier.startsWith(prefix));
    if (alias) base = alias[1] + specifier.slice(alias[0].length);
  }
  if (!base) return null;
  // "./x.js" may name the TypeScript file "./x.ts".
  const stem = base.replace(/\.js$/, "");
  const found = [base, ...[".ts", ".tsx", ".js", ".d.ts", "/index.ts", "/index.tsx"].map((ext) => stem + ext)].find(isFile);
  if (!found) throw new Error(`Registry: cannot resolve "${specifier}" from ${from}`);
  return found;
}

function packageName(specifier: string): string {
  return specifier.split("/").slice(0, specifier.startsWith("@") ? 2 : 1).join("/");
}

/** Where a repo file lands in the consumer's project (relative to its source root). */
function defaultTarget(file: string): string {
  const base = "components/incepture/";
  if (file.startsWith("src/registry/")) return base + file.slice("src/registry/".length);
  if (file.startsWith("src/components/")) return base + file.slice("src/components/".length);
  if (file.startsWith("public/")) return `${base}assets/${file.slice("public/".length)}`;
  return base + file.replace(/^src\//, "");
}

function importPath(fromTarget: string, toTarget: string, keepExtension: boolean): string {
  const target = keepExtension ? toTarget : toTarget.replace(/(\.d)?\.tsx?$/, "");
  if (fromTarget.startsWith("app/")) return `@/${target}`;
  const relative = path.posix.relative(path.posix.dirname(fromTarget), target);
  return relative.startsWith(".") ? relative : `./${relative}`;
}

function findAssets(source: string): string[] {
  const found = new Set<string>();
  for (const [, url] of source.matchAll(ASSET)) {
    if (!url.includes("${")) {
      if (isFile(`public${url}`)) found.add(url);
      continue;
    }
    // A templated name such as `/icons/${name}.svg` can be any matching file in that folder.
    const dir = path.posix.dirname(url);
    if (dir.includes("${") || !existsSync(abs(`public${dir}`))) continue;
    const extension = path.posix.extname(url);
    for (const name of readdirSync(abs(`public${dir}`))) {
      if (name.endsWith(extension)) found.add(`${dir}/${name}`);
    }
  }
  for (const [, dir] of source.matchAll(ASSET_FOLDER)) {
    if (!existsSync(abs(`public${dir}`))) continue;
    for (const name of readdirSync(abs(`public${dir}`))) {
      if (isFile(`public${dir}${name}`)) found.add(`${dir}${name}`);
    }
  }
  return [...found];
}

/**
 * The install format carries text only. SVG and text files go straight into public/; binary files are stored as
 * base64 on the server and served by a route at their original URL. Each binary has its own data file and the route is
 * the same in every install, so two items that use one folder can share a project.
 */
function assetFiles(urls: string[]): InstallFile[] {
  const files: InstallFile[] = [];
  const folders = new Set<string>();
  for (const url of urls.sort()) {
    if (/\.(svg|txt)$/.test(url)) {
      files.push({
        path: `public${url}`,
        target: `~/public${url}`,
        type: "registry:file",
        content: read(`public${url}`),
      });
      continue;
    }
    const dir = path.posix.dirname(url).slice(1);
    const data = `components/incepture/assets/${dir}/${path.posix.basename(url)}.json`;
    const base64 = readFileSync(abs(`public${url}`)).toString("base64");
    files.push({ path: data, target: data, type: "registry:file", content: `${JSON.stringify({ base64 })}\n` });
    folders.add(dir);
  }
  for (const dir of folders) {
    const route = `app/${dir}/[file]/route.ts`;
    files.push({
      path: route,
      target: route,
      type: "registry:page",
      content: `// Serves the bundled files in components/incepture/assets/${dir}/ at /${dir}/*. To serve them statically
// instead, put the originals in public/${dir}/ and delete this route.
const TYPES: Record<string, string> = {
  avif: "image/avif",
  gif: "image/gif",
  glb: "model/gltf-binary",
  ico: "image/x-icon",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  mp4: "video/mp4",
  png: "image/png",
  webp: "image/webp",
  woff: "font/woff",
  woff2: "font/woff2",
};

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const data = await import(\`@/components/incepture/assets/${dir}/\${file}.json\`).catch(() => null);
  if (!data) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(data.default.base64, "base64"), {
    headers: {
      "Content-Type": TYPES[file.split(".").pop() ?? ""] ?? "application/octet-stream",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
`,
    });
  }
  return files;
}

/** Theme names from globals.css that the installed code uses in its utility classes. */
function themeFor(source: string): Record<string, string> {
  const block = read("src/app/globals.css").match(/@theme inline \{([\s\S]*?)\n\}/)?.[1] ?? "";
  const theme: Record<string, string> = {};
  for (const [, name, value] of block.matchAll(/--((?:color|radius|shadow)-[\w-]+):\s*([^;]+);/g)) {
    const [, utility] = name.match(/^(?:color|radius|shadow)-(.+)$/)!;
    const prefix = name.startsWith("color")
      ? "(?:bg|text|border(?:-[trblxyse])?|ring|ring-offset|from|to|via|fill|stroke|divide|outline|decoration|accent|caret|placeholder|shadow)"
      : name.startsWith("radius")
        ? "rounded(?:-[a-z]{1,2})?"
        : "shadow";
    if (!new RegExp(`(?<![\\w-])${prefix}-${utility}(?![\\w-])`).test(source)) continue;
    theme[name] = name.startsWith("color") && CONSUMER_COLORS.has(utility) ? `var(--${utility})` : value;
  }
  // A name only this site defines would leave the installed classes with no value, and nothing would report it.
  for (const [name, value] of Object.entries(theme)) {
    const [, variable] = value.match(/^var\((--[\w-]+)\)$/) ?? [];
    if (variable && !source.includes(`${variable}:`)) {
      throw new Error(`Registry: --${name} needs ${variable}, which the installed files never define`);
    }
  }
  return theme;
}

export function buildInstall(item: RegistryItemMeta): InstallPayload {
  const targets = new Map(item.files.map((f) => [`src/${f.srcRelativePath}`, f.targetPath]));
  const types = new Map(item.files.map((f) => [`src/${f.srcRelativePath}`, f.type]));
  const targetOf = (file: string) => targets.get(file) ?? defaultTarget(file);
  const isTemplate = item.categorySlug === "templates";

  const packages = new Set(item.dependencies);
  const assets = new Set<string>();
  const seen = new Set<string>();
  const queue = [...targets.keys()];
  const files: InstallFile[] = [];

  for (let file = queue.shift(); file; file = queue.shift()) {
    if (seen.has(file)) continue;
    seen.add(file);
    const from = targetOf(file);
    const pattern = file.endsWith(".css") ? CSS_IMPORT : IMPORT;
    let content = read(file);
    if (!file.endsWith(".json")) {
      content = content.replace(pattern, (match, lead: string, quote: string, specifier: string) => {
        const resolved = resolveImport(file, specifier);
        if (!resolved) {
          if (/^@?[a-z]/.test(specifier) && !specifier.startsWith("node:")) packages.add(packageName(specifier));
          return match;
        }
        queue.push(resolved);
        const keepExtension = !/\.tsx?$/.test(resolved);
        return `${lead}${quote}${importPath(from, targetOf(resolved), keepExtension)}${quote}`;
      });
    }
    if (isTemplate) {
      content = content.replaceAll(`/templates/${item.slug}/preview`, `/${item.slug}`);
      if (file.endsWith(".tsx")) content = content.replace(ROUNDED, (_, corner, size) => `${corner}-[${RADII[size]}]`);
    }
    findAssets(content).forEach((url) => assets.add(url));
    files.push({
      path: from,
      target: from,
      type: types.get(file) ?? (/\.(tsx?|js)$/.test(file) ? "registry:component" : "registry:file"),
      content,
    });
  }

  if (packages.has("three")) {
    const target = "components/incepture/types/three.d.ts";
    files.push({ path: target, target, type: "registry:file", content: 'declare module "three";\ndeclare module "three/webgpu";\n' });
  }

  const theme = themeFor(files.map((f) => f.content).join("\n"));
  return {
    files: [...files, ...assetFiles([...assets])],
    dependencies: [...packages]
      .filter((name) => !PROVIDED.has(name))
      .sort()
      .map((name) => (HOST_VERSIONS[name] ? `${name}@${HOST_VERSIONS[name]}` : name)),
    ...(Object.keys(theme).length > 0 ? { cssVars: { theme } } : {}),
  };
}
