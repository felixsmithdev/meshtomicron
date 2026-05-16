import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

const FALLBACK_SITE = "https://meshtomicron.org";

/** Production-safe site origin: no trailing slash; never localhost in canonicals. */
function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) {
    return FALLBACK_SITE;
  }
  try {
    const url = new URL(/^[a-z]+:\/\//i.test(raw) ? raw : `https://${raw}`);
    if (
      url.hostname === "localhost" ||
      url.hostname === "127.0.0.1" ||
      url.hostname.endsWith(".local")
    ) {
      return FALLBACK_SITE;
    }
    return url.origin.replace(/\/+$/, "");
  } catch {
    return FALLBACK_SITE;
  }
}

export const siteUrl = resolveSiteUrl();

/** Map routing locales to BCP-47 tags used in hreflang. */
export function localeToHrefLang(locale: string): string {
  const map: Record<string, string> = {
    en: "en",
    "hi-in": "hi-IN",
    "id-id": "id-ID",
    "de-de": "de-DE",
    "it-it": "it-IT",
  };
  return map[locale] ?? locale;
}

/** Path always starts with `/` (home is `/`). */
export function localizedPath(locale: string, pathname: string): string {
  const p = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const normalized = p.replace(/\/{2,}/g, "/");
  if (locale === routing.defaultLocale) {
    return normalized;
  }
  return `/${locale}${normalized === "/" ? "" : normalized}`;
}

export function absoluteUrl(locale: string, pathname: string): string {
  const path = localizedPath(locale, pathname);
  return `${siteUrl}${path}`;
}

export function alternatesForLocalePath(
  locale: string,
  pathname: string,
): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const loc of routing.locales) {
    languages[localeToHrefLang(loc)] = absoluteUrl(loc, pathname);
  }
  languages["x-default"] = absoluteUrl(routing.defaultLocale, pathname);
  return {
    canonical: absoluteUrl(locale, pathname),
    languages,
  };
}
