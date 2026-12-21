"use client";

import NextLink, { type LinkProps } from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

export const TEMPER_PREVIEW_BASE = "/templates/temper/preview";

const RAW_PUBLIC_PREFIXES = ["/equities/", "/icons/", "/images/", "/fonts/", "/llms.txt", "/stats.json"];

export function prefixTemperHref(href: string): string {
  if (!href) return href;
  if (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#") ||
    href.startsWith(TEMPER_PREVIEW_BASE)
  ) {
    return href;
  }
  if (RAW_PUBLIC_PREFIXES.some((p) => href === p || href.startsWith(p))) {
    return href;
  }
  if (href === "/") return TEMPER_PREVIEW_BASE;
  if (href.startsWith("/?") || href.startsWith("/#")) {
    return `${TEMPER_PREVIEW_BASE}${href.slice(1)}`;
  }
  if (href.startsWith("/")) return `${TEMPER_PREVIEW_BASE}${href}`;
  return href;
}

type Props = Omit<ComponentPropsWithoutRef<"a">, keyof LinkProps> &
  Omit<LinkProps, "href"> & {
    href: string | URL | { pathname?: string; query?: Record<string, string | undefined>; hash?: string };
    children?: ReactNode;
  };

export default function PreviewLink({ href, ...rest }: Props) {
  let resolved: Props["href"] = href;
  if (typeof href === "string") {
    resolved = prefixTemperHref(href);
  } else if (href && typeof href === "object" && "pathname" in href && typeof href.pathname === "string") {
    resolved = { ...href, pathname: prefixTemperHref(href.pathname) };
  }
  return <NextLink href={resolved as LinkProps["href"]} {...rest} />;
}
