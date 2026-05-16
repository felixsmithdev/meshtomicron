"use client";

import { routing } from "@/i18n/routing";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

const labels: Record<string, string> = {
  en: "English",
  "hi-in": "हिन्दी",
  "id-id": "Indonesia",
  "de-de": "Deutsch",
  "it-it": "Italiano",
};

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <label className="flex items-center gap-2 text-sm text-slate-600">
      <span className="sr-only">Language</span>
      <select
        className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 font-medium text-slate-800 shadow-sm outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
        value={locale}
        onChange={(e) => {
          router.replace(pathname, { locale: e.target.value });
        }}
      >
        {routing.locales.map((loc) => (
          <option key={loc} value={loc}>
            {labels[loc] ?? loc}
          </option>
        ))}
      </select>
    </label>
  );
}
