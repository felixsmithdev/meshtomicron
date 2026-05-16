"use client";

import type { MeshSieveRow } from "@/data/mesh-sieve-data";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";

type Props = {
  rows: MeshSieveRow[];
};

export function ConversionTable({ rows }: Props) {
  const t = useTranslations("chart");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (r) =>
        String(r.mesh).includes(q) ||
        String(r.micron).includes(q) ||
        r.mm.toString().includes(q) ||
        r.commonUse.toLowerCase().includes(q),
    );
  }, [query, rows]);

  return (
    <div className="space-y-4">
      <label className="block max-w-md">
        <span className="sr-only">{t("filterLabel")}</span>
        <input
          type="search"
          placeholder={t("filterPlaceholder")}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none ring-sky-500/25 focus:border-sky-500 focus:ring-4"
        />
      </label>

      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-700">
                {t("colMesh")}
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-700">
                {t("colMicron")}
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-700">
                {t("colMm")}
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-700">
                {t("colInch")}
              </th>
              <th className="min-w-[200px] px-4 py-3 font-semibold text-slate-700">
                {t("colUse")}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {filtered.map((r) => (
              <tr key={r.mesh} className={cn("hover:bg-slate-50/80")}>
                <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                  {r.mesh}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-800">
                  {r.micron}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-700">
                  {r.mm}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-slate-700">
                  {r.inch}
                </td>
                <td className="px-4 py-3 text-slate-600">{r.commonUse}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-slate-500">{t("tableNote")}</p>
    </div>
  );
}
