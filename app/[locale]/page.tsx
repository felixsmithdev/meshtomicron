import { MeshConverter } from "@/components/converter/MeshConverter";
import { JsonLd } from "@/components/seo/JsonLd";
import type { ProgrammaticMeshPage } from "@/data/programmatic-pages";
import { programmaticMeshPages } from "@/data/programmatic-pages";
import { Link } from "@/i18n/navigation";
import { alternatesForLocalePath, absoluteUrl, siteUrl } from "@/lib/seo";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: alternatesForLocalePath(locale, "/"),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "home" });

  const popularOrder = [100, 200, 50, 325, 40, 60, 80, 150];
  const featured = popularOrder
    .map((mesh) =>
      programmaticMeshPages.find((p) => p.mesh === mesh && p.emphasis === "micron"),
    )
    .filter((p): p is ProgrammaticMeshPage => p != null);

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: t("faq1q"),
        acceptedAnswer: { "@type": "Answer", text: t("faq1a") },
      },
      {
        "@type": "Question",
        name: t("faq2q"),
        acceptedAnswer: { "@type": "Answer", text: t("faq2a") },
      },
      {
        "@type": "Question",
        name: t("faq3q"),
        acceptedAnswer: { "@type": "Answer", text: t("faq3a") },
      },
      {
        "@type": "Question",
        name: t("faq4q"),
        acceptedAnswer: { "@type": "Answer", text: t("faq4a") },
      },
      {
        "@type": "Question",
        name: t("faq5q"),
        acceptedAnswer: { "@type": "Answer", text: t("faq5a") },
      },
    ],
  };

  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "MeshToMicron Converter",
    url: siteUrl,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const toolCardCls =
    "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-300 hover:shadow-md";

  return (
    <>
      <JsonLd data={appLd} />
      <JsonLd data={faqLd} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <section className="rounded-3xl bg-gradient-to-br from-sky-900 via-sky-700 to-cyan-500 p-8 text-white shadow-xl sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-sky-100">
            {t("hero.kicker")}
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
            {t("hero.title")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-sky-50">{t("hero.subtitle")}</p>
          <div className="mt-10 max-w-3xl">
            <MeshConverter />
          </div>
          <div className="mt-6">
            <Link
              className="inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-sky-200 decoration-2 underline-offset-4 hover:decoration-white"
              href="/mesh-to-micron-chart"
            >
              {t("jumpChart")}
            </Link>
          </div>
        </section>

        <section className="mt-14 space-y-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-bold text-slate-900">{t("toolsTitle")}</h2>
            <p className="text-sm text-slate-600">{t("toolsIntro")}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link className={toolCardCls} href="/mesh-to-micron">
              <p className="text-sm font-semibold text-sky-800">{t("toolsConverter")}</p>
            </Link>
            <Link className={toolCardCls} href="/micron-to-mesh">
              <p className="text-sm font-semibold text-sky-800">{t("toolsReverse")}</p>
            </Link>
            <Link className={toolCardCls} href="/mesh-to-micron-chart">
              <p className="text-sm font-semibold text-sky-800">{t("toolsChart")}</p>
            </Link>
            <Link className={toolCardCls} href="/mesh-size-to-micron">
              <p className="text-sm font-semibold text-sky-800">{t("toolsGuide")}</p>
            </Link>
            <Link className={toolCardCls} href="/sieve-standards">
              <p className="text-sm font-semibold text-sky-800">{t("toolsStandards")}</p>
            </Link>
            <Link className={toolCardCls} href="/particle-size-converter">
              <p className="text-sm font-semibold text-sky-800">{t("toolsParticle")}</p>
            </Link>
            <Link className={toolCardCls} href="/printable-mesh-to-micron-chart">
              <p className="text-sm font-semibold text-sky-800">{t("toolsPrintable")}</p>
            </Link>
            <Link className={toolCardCls} href="/mesh-to-mm">
              <p className="text-sm font-semibold text-sky-800">{t("toolsMeshMm")}</p>
            </Link>
          </div>
        </section>

        <section className="mt-14 space-y-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-bold text-slate-900">{t("commonTitle")}</h2>
            <p className="text-sm text-slate-600">{t("popularSubtitle")}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}`}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-300 hover:shadow-md"
              >
                <p className="text-xs uppercase tracking-wide text-sky-700">
                  {t("programmaticTag")}
                </p>
                <p className="mt-2 text-xl font-semibold text-slate-900">
                  {item.mesh} mesh
                </p>
                <p className="mt-2 text-sm text-sky-700">{t("detailCta")}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-10 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">{t("howTitle")}</h2>
            <p className="mt-4 leading-relaxed text-slate-600">{t("howBody")}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">{t("usesTitle")}</h2>
            <ul className="mt-4 space-y-3 text-slate-600">
              <li>• {t("usesPowder")}</li>
              <li>• {t("usesSieve")}</li>
              <li>• {t("usesFilter")}</li>
              <li>• {t("usesAbrasive")}</li>
              <li>• {t("usesFinish")}</li>
            </ul>
          </div>
        </section>

        <section className="mt-16 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">{t("faqTitle")}</h2>
          <dl className="mt-6 space-y-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i}>
                <dt className="font-semibold text-slate-900">
                  {t(`faq${i}q` as "faq1q")}
                </dt>
                <dd className="mt-2 text-slate-600">{t(`faq${i}a` as "faq1a")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-12 text-center text-xs text-slate-400">
          Canonical URL for structured data tooling:{" "}
          <span className="font-mono">{absoluteUrl(locale, "/")}</span>
        </section>
      </div>
    </>
  );
}
