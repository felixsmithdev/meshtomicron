import { StandardsNotice } from "@/components/content/StandardsNotice";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  getProgrammaticMesh,
  getSlugForMesh,
  programmaticMeshPages,
} from "@/data/programmatic-pages";
import { convertMeshToMicron, getExactMeshRow } from "@/lib/convert";
import { faqPageJsonLd } from "@/lib/faq-jsonld";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { alternatesForLocalePath, absoluteUrl } from "@/lib/seo";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    programmaticMeshPages.map(({ slug }) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const prog = getProgrammaticMesh(slug);
  if (!prog) {
    return {};
  }
  const row = getExactMeshRow(prog.mesh);
  if (!row) {
    return {};
  }
  const ns = prog.emphasis === "mm" ? "progMm" : "prog";
  const t = await getTranslations({ locale, namespace: ns });
  return {
    title: t("metaTitle", { mesh: String(prog.mesh) }),
    description: t("metaDescription", {
      mesh: String(prog.mesh),
      micron: String(row.micron),
      mm: String(row.mm),
      inch: String(row.inch),
    }),
    alternates: alternatesForLocalePath(locale, `/${slug}`),
  };
}

export default async function ProgrammaticMeshPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const prog = getProgrammaticMesh(slug);
  if (!prog) {
    notFound();
  }

  const row = getExactMeshRow(prog.mesh);
  if (!row) {
    notFound();
  }

  const bundle = convertMeshToMicron(prog.mesh);
  const neighborMesh =
    bundle.neighbors[0]?.mesh ??
    bundle.neighbors[1]?.mesh ??
    prog.mesh;

  const ns = prog.emphasis === "mm" ? "progMm" : "prog";
  const t = await getTranslations({ locale, namespace: ns });

  const nearbyRows = [row, ...bundle.neighbors];

  const faqPairs =
    prog.emphasis === "mm"
      ? [
          { question: t("faq1q"), answer: t("faq1a") },
          { question: t("faq2q"), answer: t("faq2a") },
          { question: t("faq3q"), answer: t("faq3a") },
          { question: t("faq4q"), answer: t("faq4a") },
          { question: t("faq5q"), answer: t("faq5a") },
        ]
      : [
          {
            question: t("faq1q", {
              mesh: String(prog.mesh),
              neighbor: String(neighborMesh),
            }),
            answer: t("faq1a"),
          },
          { question: t("faq2q"), answer: t("faq2a") },
          { question: t("faq3q"), answer: t("faq3a") },
          { question: t("faq4q"), answer: t("faq4a") },
          { question: t("faq5q"), answer: t("faq5a") },
        ];

  const faqLd = faqPageJsonLd(faqPairs);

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
        name: t("breadcrumbCurrent", { mesh: String(prog.mesh) }),
        item: absoluteUrl(locale, `/${slug}`),
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={faqLd} />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <Link className="hover:text-sky-700" href="/">
            {t("breadcrumbHome")}
          </Link>
          <span className="mx-2 text-slate-300">/</span>
          <span className="font-medium text-slate-800">
            {t("breadcrumbCurrent", { mesh: String(prog.mesh) })}
          </span>
        </nav>

        <header className="mt-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-700">
            {t("answerEyebrow")}
          </p>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            {prog.emphasis === "mm"
              ? t("answerTitle", {
                  mesh: String(prog.mesh),
                  mm: String(row.mm),
                })
              : t("answerTitle", {
                  mesh: String(prog.mesh),
                  micron: String(row.micron),
                })}
          </h1>
          <p className="text-lg leading-relaxed text-slate-700">
            {t("answerLead", {
              mesh: String(prog.mesh),
              micron: String(row.micron),
              mm: String(row.mm),
              inch: String(row.inch),
            })}
          </p>
        </header>

        <div className="mt-8">
          <StandardsNotice />
        </div>

        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">{t("tableTitle")}</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Mesh</dt>
              <dd className="text-2xl font-bold text-slate-900">{row.mesh}</dd>
            </div>
            <div className={prog.emphasis === "mm" ? "sm:order-first" : ""}>
              <dt className="text-xs uppercase tracking-wide text-slate-500">
                Millimeters (mm)
              </dt>
              <dd className="text-2xl font-bold text-slate-900">{row.mm}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">
                Microns (µm)
              </dt>
              <dd className="text-xl font-semibold text-slate-800">{row.micron}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">inch</dt>
              <dd className="text-xl font-semibold text-slate-800">{row.inch}</dd>
            </div>
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">{row.commonUse}</p>
        </section>

        <section className="mt-10 rounded-2xl border border-amber-100 bg-amber-50/70 p-6">
          <h2 className="text-lg font-semibold text-amber-950">{t("standardNoteTitle")}</h2>
          <p className="mt-2 text-sm leading-relaxed text-amber-950/85">{t("standardNoteBody")}</p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{t("neighborTitle")}</h2>
          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-100 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">
                    Mesh
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">
                    µm
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">
                    mm
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">
                    Link
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {nearbyRows.map((r) => {
                  const micronSlug = getSlugForMesh(r.mesh, "micron");
                  const mmSlug = getSlugForMesh(r.mesh, "mm");
                  const hrefSlug = micronSlug ?? mmSlug;
                  return (
                    <tr key={`${r.mesh}-${r.micron}`}>
                      <td className="px-4 py-3 font-semibold text-slate-900">{r.mesh}</td>
                      <td className="px-4 py-3 text-slate-700">{r.micron}</td>
                      <td className="px-4 py-3 text-slate-700">{r.mm}</td>
                      <td className="px-4 py-3">
                        {hrefSlug ? (
                          <Link
                            className="font-semibold text-sky-800 hover:underline"
                            href={`/${hrefSlug}`}
                          >
                            {t("neighborLinkLabel")}
                          </Link>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-sky-100 bg-sky-50/60 p-6">
          <h2 className="text-lg font-semibold text-sky-950">{t("converterCtaTitle")}</h2>
          <p className="mt-2 text-sm leading-relaxed text-sky-950/85">{t("converterCtaBody")}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              className="inline-flex rounded-xl bg-sky-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-900"
              href="/mesh-to-micron"
            >
              {t("linksConverter")}
            </Link>
            <Link
              className="inline-flex rounded-xl border border-sky-200 bg-white px-4 py-2.5 text-sm font-semibold text-sky-950 hover:border-sky-400"
              href="/micron-to-mesh"
            >
              {t("linksMicronTool")}
            </Link>
            <Link
              className="inline-flex rounded-xl border border-sky-200 bg-white px-4 py-2.5 text-sm font-semibold text-sky-950 hover:border-sky-400"
              href="/mesh-to-micron-chart"
            >
              {t("linksChart")}
            </Link>
            <Link
              className="inline-flex rounded-xl border border-sky-200 bg-white px-4 py-2.5 text-sm font-semibold text-sky-950 hover:border-sky-400"
              href="/sieve-standards"
            >
              {t("linksSieveStandards")}
            </Link>
          </div>
        </section>

        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">{t("understandTitle")}</h2>
            <p className="mt-3 leading-relaxed text-slate-700">{t("understandBody")}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">{t("appsTitle")}</h2>
            <p className="mt-3 leading-relaxed text-slate-700">{t("appsBody")}</p>
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">{t("faqTitle")}</h2>
          <dl className="mt-4 space-y-5">
            {faqPairs.map((item) => (
              <div key={item.question}>
                <dt className="font-semibold text-slate-900">{item.question}</dt>
                <dd className="mt-2 text-slate-700">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="mt-10 text-xs text-slate-500">{t("finePrint")}</p>
      </div>
    </>
  );
}
