import { JsonLd } from "@/components/seo/JsonLd";
import { Link } from "@/i18n/navigation";
import { faqPageJsonLd } from "@/lib/faq-jsonld";
import { absoluteUrl } from "@/lib/seo";
import { getTranslations, setRequestLocale } from "next-intl/server";

export type ReferenceGuideNamespace =
  | "sieveSizeChart"
  | "astmSieveChart"
  | "isoSieveChart"
  | "tylerMeshChart";

export async function ReferenceGuidePage({
  locale,
  pathname,
  namespace,
}: {
  locale: string;
  pathname: string;
  namespace: ReferenceGuideNamespace;
}) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace });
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
        item: absoluteUrl(locale, pathname),
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={faqPageJsonLd(faqPairs)} />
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
          <p className="max-w-2xl text-lg text-slate-600">{t("lead")}</p>
        </header>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="leading-relaxed text-slate-700">{t("body")}</p>
        </div>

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

        <section className="mt-10 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Related
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link className="font-semibold text-sky-800 hover:underline" href="/sieve-standards">
              {th("toolsStandards")}
            </Link>
            <Link className="font-semibold text-sky-800 hover:underline" href="/mesh-to-micron-chart">
              {th("toolsChart")}
            </Link>
            <Link className="font-semibold text-sky-800 hover:underline" href="/mesh-to-micron">
              {th("toolsConverter")}
            </Link>
            <Link className="font-semibold text-sky-800 hover:underline" href="/particle-size-converter">
              {th("toolsParticle")}
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
