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
import { CARTLY_PREVIEW_BASE, prefixCartlyHref } from "./preview-next-link";

export { nextNotFound as notFound, nextUseParams as useParams, nextUseSearchParams as useSearchParams };

export function redirect(url: string): never {
  return nextRedirect(prefixCartlyHref(url));
}

export function stripCartlyBase(pathname: string | null): string {
  if (!pathname) return "/";
  if (pathname === CARTLY_PREVIEW_BASE) return "/";
  if (pathname.startsWith(CARTLY_PREVIEW_BASE + "/")) {
    return pathname.slice(CARTLY_PREVIEW_BASE.length) || "/";
  }
  return pathname;
}

export function usePathname(): string {
  return stripCartlyBase(nextUsePathname());
}

export function useRouter() {
  const router = nextUseRouter();
  return useMemo(
    () => ({
      ...router,
      push: (href: string, options?: Parameters<typeof router.push>[1]) =>
        router.push(prefixCartlyHref(href), options),
      replace: (href: string, options?: Parameters<typeof router.replace>[1]) =>
        router.replace(prefixCartlyHref(href), options),
      prefetch: (href: string, options?: Parameters<typeof router.prefetch>[1]) =>
        router.prefetch(prefixCartlyHref(href), options),
    }),
    [router],
  );
}
