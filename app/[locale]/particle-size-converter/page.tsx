import { JsonLd } from "@/components/seo/JsonLd";
import { Link } from "@/i18n/navigation";
import { faqPageJsonLd } from "@/lib/faq-jsonld";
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
  return metadataFromNamespace(locale, "/particle-size-converter", "particleHub");
}

export default async function ParticleHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "particleHub" });
  const th = await getTranslations({ locale, namespace: "home" });

  const faqPairs = [1, 2, 3].map((i) => ({
    question: t(`faq${i}q` as "faq1q"),
    answer: t(`faq${i}a` as "faq1a"),
  }));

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
        item: absoluteUrl(locale, "/particle-size-converter"),
      },
    ],
  };

  const cardCls =
    "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-300 hover:shadow-md";

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={faqPageJsonLd(faqPairs)} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <Link className="hover:text-sky-700" href="/">
            {t("breadcrumbHome")}
          </Link>
          <span className="mx-2 text-slate-400">/</span>
          <span className="text-slate-700">{t("breadcrumbCurrent")}</span>
        </nav>

        <header className="mt-8 space-y-4">
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">{t("h1")}</h1>
          <p className="max-w-3xl text-lg text-slate-600">{t("lead")}</p>
        </header>

        <section className="mt-12 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{t("meshToolsTitle")}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link className={cardCls} href="/mesh-to-micron">
              <p className="text-sm font-semibold text-sky-800">{th("toolsConverter")}</p>
            </Link>
            <Link className={cardCls} href="/micron-to-mesh">
              <p className="text-sm font-semibold text-sky-800">{th("toolsReverse")}</p>
            </Link>
            <Link className={cardCls} href="/mesh-to-micron-chart">
              <p className="text-sm font-semibold text-sky-800">{th("toolsChart")}</p>
            </Link>
            <Link className={cardCls} href="/printable-mesh-to-micron-chart">
              <p className="text-sm font-semibold text-sky-800">{th("toolsPrintable")}</p>
            </Link>
            <Link className={cardCls} href="/mesh-to-mm">
              <p className="text-sm font-semibold text-sky-800">{th("toolsMeshMm")}</p>
            </Link>
            <Link className={cardCls} href="/mesh-size-to-micron">
              <p className="text-sm font-semibold text-sky-800">{th("toolsGuide")}</p>
            </Link>
            <Link className={cardCls} href="/sieve-standards">
              <p className="text-sm font-semibold text-sky-800">{th("toolsStandards")}</p>
            </Link>
          </div>
        </section>

        <section className="mt-14 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{t("unitToolsTitle")}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link className={cardCls} href="/micron-to-mm">
              <p className="text-sm font-semibold text-sky-800">{t("linkMicronMm")}</p>
            </Link>
            <Link className={cardCls} href="/mm-to-micron">
              <p className="text-sm font-semibold text-sky-800">{t("linkMmMicron")}</p>
            </Link>
            <Link className={cardCls} href="/micron-to-inch">
              <p className="text-sm font-semibold text-sky-800">{t("linkMicronInch")}</p>
            </Link>
            <Link className={cardCls} href="/inch-to-micron">
              <p className="text-sm font-semibold text-sky-800">{t("linkInchMicron")}</p>
            </Link>
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">{t("faqTitle")}</h2>
          <dl className="mt-6 space-y-6">
            {faqPairs.map((item) => (
              <div key={item.question}>
                <dt className="font-semibold text-slate-900">{item.question}</dt>
                <dd className="mt-2 text-slate-600">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
