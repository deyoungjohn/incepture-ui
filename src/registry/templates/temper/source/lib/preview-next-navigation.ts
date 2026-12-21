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
import { TEMPER_PREVIEW_BASE, prefixTemperHref } from "./preview-next-link";

export { nextNotFound as notFound, nextUseParams as useParams, nextUseSearchParams as useSearchParams };

export function redirect(url: string): never {
  return nextRedirect(prefixTemperHref(url));
}

export function stripTemperBase(pathname: string | null): string {
  if (!pathname) return "/";
  if (pathname === TEMPER_PREVIEW_BASE) return "/";
  if (pathname.startsWith(TEMPER_PREVIEW_BASE + "/")) {
    return pathname.slice(TEMPER_PREVIEW_BASE.length) || "/";
  }
  return pathname;
}

export function usePathname(): string {
  return stripTemperBase(nextUsePathname());
}

export function useRouter() {
  const router = nextUseRouter();
  return useMemo(
    () => ({
      ...router,
      push: (href: string, options?: Parameters<typeof router.push>[1]) =>
        router.push(prefixTemperHref(href), options),
      replace: (href: string, options?: Parameters<typeof router.replace>[1]) =>
        router.replace(prefixTemperHref(href), options),
      prefetch: (href: string, options?: Parameters<typeof router.prefetch>[1]) =>
        router.prefetch(prefixTemperHref(href), options),
    }),
    [router],
  );
}
