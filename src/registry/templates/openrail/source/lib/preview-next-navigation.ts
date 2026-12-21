"use client";

import {
  notFound as nextNotFound,
  redirect as nextRedirect,
  useParams as nextUseParams,
  usePathname as nextUsePathname,
  useRouter as nextUseRouter,
  useSearchParams as nextUseSearchParams,
} from "next/navigation";
import { useMemo } from "react";
import { OPENRAIL_PREVIEW_BASE, prefixOpenrailHref } from "./preview-next-link";

export { nextNotFound as notFound, nextUseParams as useParams, nextUseSearchParams as useSearchParams };

export function redirect(url: string): never {
  return nextRedirect(prefixOpenrailHref(url));
}

export function stripOpenrailBase(pathname: string | null): string {
  if (!pathname) return "/";
  if (pathname === OPENRAIL_PREVIEW_BASE) return "/";
  if (pathname.startsWith(OPENRAIL_PREVIEW_BASE + "/")) {
    return pathname.slice(OPENRAIL_PREVIEW_BASE.length) || "/";
  }
  return pathname;
}

export function usePathname(): string {
  return stripOpenrailBase(nextUsePathname());
}

export function useRouter() {
  const router = nextUseRouter();
  return useMemo(
    () => ({
      ...router,
      push: (href: string, options?: Parameters<typeof router.push>[1]) =>
        router.push(prefixOpenrailHref(href), options),
      replace: (href: string, options?: Parameters<typeof router.replace>[1]) =>
        router.replace(prefixOpenrailHref(href), options),
      prefetch: (href: string, options?: Parameters<typeof router.prefetch>[1]) =>
        router.prefetch(prefixOpenrailHref(href), options),
    }),
    [router],
  );
}
