"use client";

export function PrintChartButton({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={
        className ??
        "inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm hover:border-sky-400 hover:bg-sky-50"
      }
      onClick={() => window.print()}
    >
      {label}
    </button>
  );
}
