import { JsonLd } from "@/components/seo/JsonLd";
import { programmaticMeshPages } from "@/data/programmatic-pages";
import { Link } from "@/i18n/navigation";
import { metadataFromNamespace } from "@/lib/metadata-i18n";
import { absoluteUrl } from "@/lib/seo";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromNamespace(locale, "/mesh-to-mm", "meshToMmHub");
}

export default async function MeshToMmHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "meshToMmHub" });
  const th = await getTranslations({ locale, namespace: "home" });

  const mmPages = programmaticMeshPages
    .filter((p) => p.emphasis === "mm")
    .sort((a, b) => a.mesh - b.mesh);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: t("breadcrumbHome"),
        item: absoluteUrl(locale, "/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: t("breadcrumbCurrent"),
        item: absoluteUrl(locale, "/mesh-to-mm"),
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <Link className="hover:text-sky-700" href="/">
            {t("breadcrumbHome")}
          </Link>
          <span className="mx-2 text-slate-400">/</span>
          <span className="text-slate-700">{t("breadcrumbCurrent")}</span>
        </nav>

        <header className="mt-8 space-y-4">
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">{t("h1")}</h1>
          <p className="text-lg text-slate-600">{t("lead")}</p>
        </header>

        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">{t("linksTitle")}</h2>
          <ul className="mt-4 space-y-2">
            {mmPages.map((p) => (
              <li key={p.slug}>
                <Link className="font-medium text-sky-800 hover:underline" href={`/${p.slug}`}>
                  {p.mesh} {t("meshSuffix")}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link className="font-semibold text-sky-800 hover:underline" href="/mesh-to-micron">
            {t("ctaConverter")}
          </Link>
          <Link className="font-semibold text-sky-800 hover:underline" href="/mesh-to-micron-chart">
            {t("ctaChart")}
          </Link>
          <Link className="font-semibold text-sky-800 hover:underline" href="/particle-size-converter">
            {th("toolsParticle")}
          </Link>
        </section>

        <section className="mt-12 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
          <p className="font-medium text-slate-800">{th("toolsMeshMm")}</p>
          <p className="mt-2">{t("noteBody")}</p>
        </section>
      </div>
    </>
  );
}
