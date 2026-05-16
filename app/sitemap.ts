import { programmaticMeshPages } from "@/data/programmatic-pages";
import { routing } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/seo";
import type { MetadataRoute } from "next";

const STATIC_PATHS = [
  "/",
  "/mesh-to-micron",
  "/micron-to-mesh",
  "/mesh-to-micron-chart",
  "/mesh-size-to-micron",
  "/sieve-standards",
  "/printable-mesh-to-micron-chart",
  "/mesh-to-mm",
  "/particle-size-converter",
  "/micron-to-mm",
  "/mm-to-micron",
  "/micron-to-inch",
  "/inch-to-micron",
  "/sieve-size-chart",
  "/astm-sieve-size-chart",
  "/iso-sieve-size-chart",
  "/tyler-mesh-size-chart",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const programmaticPaths = programmaticMeshPages.map((p) => `/${p.slug}`);
  const paths = [...STATIC_PATHS, ...programmaticPaths];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of paths) {
      entries.push({
        url: absoluteUrl(locale, path),
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: path === "/" ? 1 : 0.75,
      });
    }
  }

  return entries;
}
