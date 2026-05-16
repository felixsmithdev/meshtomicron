import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { alternatesForLocalePath } from "./seo";

/** Metadata helper for dictionary namespaces using nested `meta.title` / `meta.description`. */
export async function metadataFromNamespace(
  locale: string,
  pathname: string,
  namespace: string,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace });
  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: alternatesForLocalePath(locale, pathname),
  };
}
