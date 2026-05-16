import { ConversionTable } from "@/components/charts/ConversionTable";
import { PrintChartButton } from "@/components/charts/PrintChartButton";
import { StandardsNotice } from "@/components/content/StandardsNotice";
import { JsonLd } from "@/components/seo/JsonLd";
import { meshSieveData } from "@/data/mesh-sieve-data";
import { Link } from "@/i18n/navigation";
import { faqPageJsonLd } from "@/lib/faq-jsonld";
import { alternatesForLocalePath } from "@/lib/seo";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "chartPage" });
  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: alternatesForLocalePath(locale, "/mesh-to-micron-chart"),
  };
}

export default async function ChartPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const pl = await params;
  setRequestLocale(pl.locale);
  const tChart = await getTranslations({ locale: pl.locale, namespace: "chart" });
  const tPage = await getTranslations({ locale: pl.locale, namespace: "chartPage" });

  const faqPairs = [1, 2, 3, 4, 5, 6].map((i) => ({
    question: tChart(`faq${i}q` as "faq1q"),
    answer: tChart(`faq${i}a` as "faq1a"),
  }));

  const faqLd = faqPageJsonLd(faqPairs);

  return (
    <>
      <JsonLd data={faqLd} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <header className="mb-10 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
            Reference data
          </p>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            {tPage("h1")}
          </h1>
          <p className="max-w-3xl text-lg text-slate-600">{tPage("intro")}</p>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            {tPage("standardsIntro")}
          </p>
        </header>

        <StandardsNotice />

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-start">
          <div className="flex flex-col gap-3">
            <a
              className="inline-flex items-center justify-center rounded-xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-sky-800"
              href="/downloads/mesh-to-micron-chart.csv"
              download
            >
              {tChart("downloadCsv")}
            </a>
            <p className="max-w-md text-sm leading-relaxed text-slate-600">
              {tChart("csvExplainer")}
            </p>
          </div>
          <p className="flex items-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-3 text-sm font-medium text-slate-700 sm:max-w-sm">
            {tChart("printHint")}
          </p>
        </div>

        <p className="mt-6 text-sm text-slate-700">
          <Link className="font-semibold text-sky-800 hover:underline" href="/sieve-standards">
            {tChart("standardsCrossLink")}
          </Link>
        </p>

        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <figure className="space-y-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/downloads/mesh-to-micron-conversion-chart.svg"
              alt={tChart("chartImageAlt")}
              width={920}
              height={520}
              className="mx-auto h-auto w-full max-w-4xl rounded-lg border border-slate-100 bg-white"
            />
            <figcaption className="text-center text-sm text-slate-600">
              {tChart("chartImageCaption")}
            </figcaption>
          </figure>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <PrintChartButton label={tChart("downloadPdfCta")} />
            <a
              className="inline-flex items-center justify-center rounded-xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-sky-800"
              href="/downloads/mesh-to-micron-conversion-chart.svg"
              download
            >
              {tChart("downloadPngCta")}
            </a>
            <Link
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-sky-400"
              href="/printable-mesh-to-micron-chart"
            >
              {tChart("viewPrintableCta")}
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-600">{tChart("pngNote")}</p>
        </section>

        <div className="mt-10">
          <ConversionTable rows={meshSieveData} />
        </div>

        <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">{tPage("faqTitle")}</h2>
          <dl className="mt-6 space-y-6">
            {faqPairs.map((item) => (
              <div key={item.question}>
                <dt className="font-semibold text-slate-900">{item.question}</dt>
                <dd className="mt-2 text-slate-600">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="mt-10 text-center text-sm text-slate-500">
          Need the interactive tools?{" "}
          <Link className="font-semibold text-sky-800 hover:underline" href="/mesh-to-micron">
            Mesh → micron
          </Link>{" "}
          ·{" "}
          <Link className="font-semibold text-sky-800 hover:underline" href="/micron-to-mesh">
            Micron → mesh
          </Link>{" "}
          ·{" "}
          <Link className="font-semibold text-sky-800 hover:underline" href="/sieve-standards">
            Sieve standards
          </Link>
        </p>
      </div>
    </>
  );
}
