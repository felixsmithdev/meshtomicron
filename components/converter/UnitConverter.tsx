"use client";

import {
  inchToMicron,
  micronToInch,
  micronToMm,
  mmToMicron,
} from "@/lib/units";
import { useMemo, useState } from "react";

export type UnitVariant = "micron-mm" | "mm-micron" | "micron-inch" | "inch-micron";

type Labels = {
  inputLabel: string;
  outputLabel: string;
};

export function UnitConverter({
  variant,
  labels,
}: {
  variant: UnitVariant;
  labels: Labels;
}) {
  const [raw, setRaw] = useState(() => {
    switch (variant) {
      case "mm-micron":
        return "0.15";
      case "inch-micron":
        return "0.006";
      default:
        return "150";
    }
  });

  const formatted = useMemo(() => {
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      return "—";
    }
    switch (variant) {
      case "micron-mm":
        return micronToMm(n).toLocaleString(undefined, {
          maximumFractionDigits: 8,
        });
      case "mm-micron":
        return mmToMicron(n).toLocaleString(undefined, {
          maximumFractionDigits: 6,
        });
      case "micron-inch":
        return micronToInch(n).toLocaleString(undefined, {
          maximumFractionDigits: 10,
        });
      case "inch-micron":
        return inchToMicron(n).toLocaleString(undefined, {
          maximumFractionDigits: 6,
        });
      default:
        return "—";
    }
  }, [raw, variant]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <label className="block">
        <span className="text-sm font-medium text-slate-700">{labels.inputLabel}</span>
        <input
          inputMode="decimal"
          className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-lg outline-none ring-sky-500/25 focus:border-sky-500 focus:ring-4"
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
        />
      </label>
      <div className="mt-6 rounded-xl bg-slate-50 px-4 py-3">
        <p className="text-xs uppercase tracking-wide text-slate-500">{labels.outputLabel}</p>
        <p className="mt-1 font-mono text-2xl font-semibold text-slate-900">{formatted}</p>
      </div>
    </div>
  );
}
