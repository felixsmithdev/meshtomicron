"use client";

import {
  convertMeshToMicron,
  findNearestMeshByMicron,
} from "@/lib/convert";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";

const QUICK_MESH = [40, 50, 60, 80, 100, 150, 200, 325, 400];

export type ConverterInitialTab = "mesh" | "micron";

type Props = {
  initialTab?: ConverterInitialTab;
};

export function MeshConverter({ initialTab = "mesh" }: Props) {
  const t = useTranslations("converter");
  const [tab, setTab] = useState<ConverterInitialTab>(initialTab);
  const [meshInput, setMeshInput] = useState("100");
  const [micronInput, setMicronInput] = useState("149");
  const [copied, setCopied] = useState(false);

  const meshResult = useMemo(() => {
    const n = Number(meshInput);
    if (!Number.isFinite(n) || n <= 0) return null;
    return convertMeshToMicron(Math.round(n));
  }, [meshInput]);

  const micronResult = useMemo(() => {
    const n = Number(micronInput);
    if (!Number.isFinite(n) || n <= 0) return null;
    return findNearestMeshByMicron(n);
  }, [micronInput]);

  async function copyText(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const meshClipboard =
    meshResult &&
    [
      `${t("meshLabel")}: ${meshInput}`,
      `${t("openingMicrons")}: ${meshResult.row.micron} µm`,
      `${t("mm")}: ${meshResult.row.mm}`,
      `${t("inch")}: ${meshResult.row.inch}`,
      `${t("nearestStandardRow")}: ${meshResult.row.mesh} (${meshResult.row.label})`,
    ].join("\n");

  const micronClipboard =
    micronResult &&
    [
      `${t("micronLabel")}: ${micronInput}`,
      `${t("nearestMeshRow")}: ${micronResult.row.mesh} (${micronResult.row.label})`,
      `${t("openingMicrons")}: ${micronResult.row.micron} µm`,
      `${t("deltaMicrons")}: ${micronResult.micronDifference}`,
    ].join("\n");

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <div className="flex flex-wrap gap-2 rounded-xl bg-slate-100 p-1">
        <button
          type="button"
          className={cn(
            "flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition sm:flex-none sm:px-6",
            tab === "mesh"
              ? "bg-white text-sky-800 shadow-sm"
              : "text-slate-600 hover:text-slate-900",
          )}
          onClick={() => setTab("mesh")}
        >
          {t("tabMeshToMicron")}
        </button>
        <button
          type="button"
          className={cn(
            "flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition sm:flex-none sm:px-6",
            tab === "micron"
              ? "bg-white text-sky-800 shadow-sm"
              : "text-slate-600 hover:text-slate-900",
          )}
          onClick={() => setTab("micron")}
        >
          {t("tabMicronToMesh")}
        </button>
      </div>

      <div className="mt-6">
        {tab === "mesh" ? (
          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                {t("meshLabel")}
              </span>
              <input
                inputMode="numeric"
                className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-lg outline-none ring-sky-500/30 focus:border-sky-500 focus:ring-4"
                value={meshInput}
                onChange={(e) => setMeshInput(e.target.value)}
              />
            </label>
            <div>
              <p className="mb-2 text-sm font-medium text-slate-600">
                {t("quick")}
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_MESH.map((m) => (
                  <button
                    key={m}
                    type="button"
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-800 hover:border-sky-300 hover:bg-sky-50"
                    onClick={() => {
                      setMeshInput(String(m));
                      setTab("mesh");
                    }}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {meshResult && (
              <div className="rounded-xl border border-sky-100 bg-sky-50/80 p-4">
                <dl className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-slate-500">
                      {t("openingMicrons")}
                    </dt>
                    <dd className="text-2xl font-bold text-sky-900">
                      {meshResult.row.micron}{" "}
                      <span className="text-lg font-semibold text-sky-700">
                        µm
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-slate-500">
                      {t("mm")}
                    </dt>
                    <dd className="text-xl font-semibold text-slate-900">
                      {meshResult.row.mm}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-slate-500">
                      {t("inch")}
                    </dt>
                    <dd className="text-xl font-semibold text-slate-900">
                      {meshResult.row.inch}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-slate-500">
                      {t("nearestStandardRow")}
                    </dt>
                    <dd className="text-xl font-semibold text-slate-900">
                      {meshResult.row.mesh}{" "}
                      <span className="text-base font-normal text-slate-600">
                        ({meshResult.row.label})
                      </span>
                    </dd>
                  </div>
                </dl>
                {!meshResult.exact && meshResult.warning && (
                  <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">
                    {t("warningNearest")}
                  </p>
                )}
                {meshResult.neighbors.length > 0 && (
                  <div className="mt-4 border-t border-sky-100 pt-3">
                    <p className="text-sm font-medium text-slate-700">
                      {t("adjacentMeshes")}
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {meshResult.neighbors.map((n) => (
                        <li
                          key={n.mesh}
                          className="rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-100"
                        >
                          {n.mesh} · {n.micron} µm
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {meshClipboard && (
                  <button
                    type="button"
                    className="mt-4 w-full rounded-xl bg-sky-700 px-4 py-3 text-sm font-semibold text-white shadow hover:bg-sky-800 sm:w-auto"
                    onClick={() => copyText(meshClipboard)}
                  >
                    {copied ? t("copied") : t("copy")}
                  </button>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                {t("micronLabel")}
              </span>
              <input
                inputMode="decimal"
                className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-lg outline-none ring-sky-500/30 focus:border-sky-500 focus:ring-4"
                value={micronInput}
                onChange={(e) => setMicronInput(e.target.value)}
              />
            </label>

            {micronResult && (
              <div className="rounded-xl border border-emerald-100 bg-emerald-50/80 p-4">
                <dl className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-slate-500">
                      {t("nearestMeshRow")}
                    </dt>
                    <dd className="text-2xl font-bold text-emerald-950">
                      {micronResult.row.mesh}{" "}
                      <span className="text-lg font-semibold text-emerald-800">
                        mesh
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-slate-500">
                      {t("openingMicrons")}
                    </dt>
                    <dd className="text-xl font-semibold text-slate-900">
                      {micronResult.row.micron} µm
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs uppercase tracking-wide text-slate-500">
                      {t("deltaMicrons")}
                    </dt>
                    <dd className="text-lg font-semibold text-slate-900">
                      {micronResult.micronDifference > 0 ? "+" : ""}
                      {micronResult.micronDifference} µm
                    </dd>
                  </div>
                </dl>
                {micronResult.neighbors.length > 0 && (
                  <div className="mt-4 border-t border-emerald-100 pt-3">
                    <p className="text-sm font-medium text-slate-700">
                      {t("adjacentMeshes")}
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {micronResult.neighbors.map((n) => (
                        <li
                          key={n.mesh}
                          className="rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-100"
                        >
                          {n.mesh} · {n.micron} µm
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {micronClipboard && (
                  <button
                    type="button"
                    className="mt-4 w-full rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white shadow hover:bg-emerald-800 sm:w-auto"
                    onClick={() => copyText(micronClipboard)}
                  >
                    {copied ? t("copied") : t("copy")}
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <p className="mt-6 text-xs leading-relaxed text-slate-500">{t("finePrint")}</p>
    </div>
  );
}
