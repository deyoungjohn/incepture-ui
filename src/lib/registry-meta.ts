export type BlockCategory = "Sections" | "Components" | "Full-Stack";
export type BlockRuntime = "client" | "fullstack";

export interface RegistryFileSpec {
  /** Path relative to src/ to read source from */
  srcRelativePath: string;
  /** Target path installed into a consumer project via CLI */
  targetPath: string;
  /** File display label in the UI */
  label: string;
  /** shadcn registry file type */
  type: "registry:component" | "registry:block" | "registry:page";
}

export interface AccentColorConfig {
  defaultColor: string;
  presets: { label: string; value: string }[];
}

export interface RegistryItemMeta {
  slug: string;
  index: string;
  title: string;
  category: BlockCategory;
  runtime: BlockRuntime;
  summary: string;
  dependencies: string[];
  accentConfig?: AccentColorConfig;
  files: RegistryFileSpec[];
}

export interface RegistryItemWithCode extends RegistryItemMeta {
  sources: {
    label: string;
    targetPath: string;
    type: RegistryFileSpec["type"];
    content: string;
  }[];
}

export const REGISTRY_BASE_URL = "https://ui.incepture.dev";
