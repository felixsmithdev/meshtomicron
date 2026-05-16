import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

export async function Footer() {
  const t = await getTranslations("footer");

  return (
    <footer className="mt-auto print:hidden border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-slate-600 sm:px-6">
        <p className="max-w-3xl leading-relaxed">{t("disclaimer")}</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link className="font-medium text-sky-800 hover:underline" href="/">
            {t("home")}
          </Link>
          <Link
            className="font-medium text-sky-800 hover:underline"
            href="/mesh-to-micron-chart"
          >
            {t("chart")}
          </Link>
          <Link
            className="font-medium text-sky-800 hover:underline"
            href="/sieve-standards"
          >
            {t("standards")}
          </Link>
          <Link
            className="font-medium text-sky-800 hover:underline"
            href="/particle-size-converter"
          >
            {t("particle")}
          </Link>
          <Link
            className="font-medium text-sky-800 hover:underline"
            href="/printable-mesh-to-micron-chart"
          >
            {t("printable")}
          </Link>
        </div>
        <p className="mt-8 text-xs text-slate-400">© {new Date().getFullYear()} MeshToMicron.org</p>
      </div>
    </footer>
  );
}
