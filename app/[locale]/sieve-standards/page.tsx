import { StandardsNotice } from "@/components/content/StandardsNotice";
import { JsonLd } from "@/components/seo/JsonLd";
import { Link } from "@/i18n/navigation";
import { alternatesForLocalePath, absoluteUrl } from "@/lib/seo";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sieveStandards" });
  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: alternatesForLocalePath(locale, "/sieve-standards"),
  };
}

export default async function SieveStandardsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "sieveStandards" });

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
        item: absoluteUrl(locale, "/sieve-standards"),
      },
    ],
  };

  const sectionCls =
    "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8";

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <Link className="hover:text-sky-700" href="/">
            {t("breadcrumbHome")}
          </Link>
          <span className="mx-2 text-slate-300">/</span>
          <span className="font-medium text-slate-800">{t("breadcrumbCurrent")}</span>
        </nav>

        <header className="mt-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-700">
            Standards primer
          </p>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">{t("h1")}</h1>
          <p className="text-lg leading-relaxed text-slate-700">{t("lead")}</p>
        </header>

        <div className="mt-10 space-y-8">
          <StandardsNotice />

          <section className={sectionCls}>
            <h2 className="text-xl font-bold text-slate-900">{t("meshTitle")}</h2>
            <p className="mt-3 leading-relaxed text-slate-700">{t("meshBody")}</p>
          </section>

          <section className={sectionCls}>
            <h2 className="text-xl font-bold text-slate-900">{t("micronTitle")}</h2>
            <p className="mt-3 leading-relaxed text-slate-700">{t("micronBody")}</p>
          </section>

          <section className={sectionCls}>
            <h2 className="text-xl font-bold text-slate-900">{t("approxTitle")}</h2>
            <p className="mt-3 leading-relaxed text-slate-700">{t("approxBody")}</p>
          </section>

          <section className={sectionCls}>
            <h2 className="text-xl font-bold text-slate-900">{t("astmTitle")}</h2>
            <p className="mt-3 leading-relaxed text-slate-700">{t("astmBody")}</p>
          </section>

          <section className={sectionCls}>
            <h2 className="text-xl font-bold text-slate-900">{t("isoTitle")}</h2>
            <p className="mt-3 leading-relaxed text-slate-700">{t("isoBody")}</p>
          </section>

          <section className={sectionCls}>
            <h2 className="text-xl font-bold text-slate-900">{t("industrialTitle")}</h2>
            <p className="mt-3 leading-relaxed text-slate-700">{t("industrialBody")}</p>
          </section>

          <section className="rounded-2xl border border-amber-200 bg-amber-50/80 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-amber-950">{t("disclaimerTitle")}</h2>
            <p className="mt-3 leading-relaxed text-amber-950/90">{t("disclaimerBody")}</p>
          </section>

          <div className="flex flex-wrap gap-4 pb-8">
            <Link
              className="inline-flex rounded-xl bg-sky-800 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-900"
              href="/mesh-to-micron"
            >
              {t("ctaConverter")}
            </Link>
            <Link
              className="inline-flex rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:border-sky-300"
              href="/mesh-to-micron-chart"
            >
              {t("ctaChart")}
            </Link>
            <Link
              className="inline-flex rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:border-sky-300"
              href="/micron-to-mesh"
            >
              {t("ctaMicron")}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
