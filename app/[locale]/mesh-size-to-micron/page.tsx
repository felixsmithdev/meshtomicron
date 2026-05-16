import { StandardsNotice } from "@/components/content/StandardsNotice";
import { Link } from "@/i18n/navigation";
import { alternatesForLocalePath } from "@/lib/seo";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "guidePage" });
  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: alternatesForLocalePath(locale, "/mesh-size-to-micron"),
  };
}

export default async function MeshGuidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "guidePage" });

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <article className="max-w-none">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-700">
          Education
        </p>
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">{t("h1")}</h1>
        <p className="mt-6 text-lg leading-relaxed text-slate-700">{t("body")}</p>

        <div className="mt-8">
          <StandardsNotice />
        </div>

        <h2 className="mt-10 text-xl font-bold text-slate-900">{t("bulletsTitle")}</h2>
        <ul className="mt-4 space-y-3 text-slate-700">
          <li>• {t("b1")}</li>
          <li>• {t("b2")}</li>
          <li>• {t("b3")}</li>
        </ul>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            className="inline-flex rounded-xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-sky-800"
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
            className="inline-flex rounded-xl border border-sky-200 bg-sky-50 px-5 py-3 text-sm font-semibold text-sky-950 hover:border-sky-400"
            href="/sieve-standards"
          >
            {t("ctaStandards")}
          </Link>
        </div>
      </article>
    </div>
  );
}
