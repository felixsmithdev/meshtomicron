import { getTranslations } from "next-intl/server";

export async function StandardsNotice() {
  const t = await getTranslations("standardsModule");

  return (
    <aside className="rounded-2xl border border-sky-100 bg-sky-50/90 p-5 shadow-sm">
      <h2 className="text-base font-bold text-sky-950">{t("title")}</h2>
      <p className="mt-2 text-sm leading-relaxed text-sky-950/85">{t("intro")}</p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-sky-950/85">
        <li>{t("bullet1")}</li>
        <li>{t("bullet2")}</li>
        <li>{t("bullet3")}</li>
      </ul>
      <p className="mt-3 text-xs leading-relaxed text-sky-900/75">{t("standardsRef")}</p>
    </aside>
  );
}
