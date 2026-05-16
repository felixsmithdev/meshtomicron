import { ConversionTable } from "@/components/charts/ConversionTable";
import { StandardsNotice } from "@/components/content/StandardsNotice";
import { JsonLd } from "@/components/seo/JsonLd";
import { meshSieveData } from "@/data/mesh-sieve-data";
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
  return metadataFromNamespace(locale, "/printable-mesh-to-micron-chart", "printableChart");
}

export default async function PrintableMeshChartPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "printableChart" });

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
        item: absoluteUrl(locale, "/printable-mesh-to-micron-chart"),
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <div className="mx-auto max-w-6xl px-4 py-10 print:max-w-none print:py-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500 print:hidden">
          <Link className="hover:text-sky-700" href="/">
            {t("breadcrumbHome")}
          </Link>
          <span className="mx-2 text-slate-400">/</span>
          <span className="text-slate-700">{t("breadcrumbCurrent")}</span>
        </nav>

        <header className="mt-6 space-y-3 print:mt-0">
          <h1 className="text-3xl font-bold text-slate-900 print:text-2xl">{t("h1")}</h1>
          <p className="max-w-3xl text-slate-600">{t("intro")}</p>
          <p className="max-w-3xl text-sm text-slate-500">{t("disclaimer")}</p>
          <p className="print:hidden">
            <Link
              className="text-sm font-semibold text-sky-800 hover:underline"
              href="/mesh-to-micron-chart"
            >
              {t("backToInteractive")}
            </Link>
          </p>
        </header>

        <div className="mt-8 print:mt-4">
          <StandardsNotice />
        </div>

        <div className="mt-8">
          <ConversionTable rows={meshSieveData} />
        </div>
      </div>
    </>
  );
}
