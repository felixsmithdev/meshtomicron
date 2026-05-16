import { StandardsNotice } from "@/components/content/StandardsNotice";
import { MeshConverter } from "@/components/converter/MeshConverter";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd } from "@/lib/faq-jsonld";
import { alternatesForLocalePath, absoluteUrl, siteUrl } from "@/lib/seo";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "micronTool" });
  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: alternatesForLocalePath(locale, "/micron-to-mesh"),
  };
}

export default async function MicronToMeshPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "micronTool" });

  const faqPairs = [
    { question: t("faq1q"), answer: t("faq1a") },
    { question: t("faq2q"), answer: t("faq2a") },
    { question: t("faq3q"), answer: t("faq3a") },
    { question: t("faq4q"), answer: t("faq4a") },
    { question: t("faq5q"), answer: t("faq5a") },
    { question: t("faq6q"), answer: t("faq6a") },
  ];

  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Micron to Mesh Converter",
    url: absoluteUrl(locale, "/micron-to-mesh"),
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: t("meta.description"),
    provider: {
      "@type": "Organization",
      name: "MeshToMicron.org",
      url: siteUrl,
    },
  };

  return (
    <>
      <JsonLd data={appLd} />
      <JsonLd data={faqPageJsonLd(faqPairs)} />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="mb-10 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">
            Micron → mesh
          </p>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">{t("h1")}</h1>
          <p className="max-w-3xl text-lg text-slate-600">{t("lead")}</p>
        </div>

        <StandardsNotice />

        <div className="mt-8">
          <MeshConverter initialTab="micron" />
        </div>

        <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">{t("faqTitle")}</h2>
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
