import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { getTranslations } from "next-intl/server";

export async function Header() {
  const t = await getTranslations("nav");

  const linkCls =
    "text-sm font-medium text-slate-700 transition hover:text-sky-700";

  return (
    <header className="sticky top-0 z-40 print:hidden border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="text-lg font-bold tracking-tight text-sky-800">
          MeshToMicron<span className="text-slate-400">.org</span>
        </Link>
        <nav className="hidden flex-wrap items-center gap-x-5 gap-y-2 md:flex">
          <Link className={linkCls} href="/mesh-to-micron">
            {t("converter")}
          </Link>
          <Link className={linkCls} href="/micron-to-mesh">
            {t("reverse")}
          </Link>
          <Link className={linkCls} href="/mesh-to-micron-chart">
            {t("chart")}
          </Link>
          <Link className={linkCls} href="/mesh-size-to-micron">
            {t("guide")}
          </Link>
          <Link className={linkCls} href="/sieve-standards">
            {t("standards")}
          </Link>
          <Link className={linkCls} href="/particle-size-converter">
            {t("particle")}
          </Link>
        </nav>
        <LocaleSwitcher />
      </div>
      <nav className="flex flex-wrap gap-x-4 gap-y-2 border-t border-slate-100 px-4 py-2 md:hidden">
        <Link className={linkCls} href="/mesh-to-micron">
          {t("converter")}
        </Link>
        <Link className={linkCls} href="/micron-to-mesh">
          {t("reverse")}
        </Link>
        <Link className={linkCls} href="/mesh-to-micron-chart">
          {t("chart")}
        </Link>
        <Link className={linkCls} href="/sieve-standards">
          {t("standards")}
        </Link>
        <Link className={linkCls} href="/particle-size-converter">
          {t("particle")}
        </Link>
      </nav>
    </header>
  );
}
