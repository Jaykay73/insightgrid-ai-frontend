"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { AnalysisPlan } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ComputationDetails({ plan }: { plan: AnalysisPlan }) {
  const [open, setOpen] = useState(true);
  const rows = [
    ["Analysis type", plan.analysisType],
    ["Group by", plan.groupBy],
    ["Metric", plan.metric],
    ["Operation", plan.operation],
    ["Engine", plan.engine]
  ];

  return (
    <div className="rounded-2xl border border-line bg-white shadow-soft">
      <button className="flex w-full items-center justify-between px-5 py-4 text-left" onClick={() => setOpen((value) => !value)}>
        <span className="font-semibold text-navy">How this was computed</span>
        <ChevronDown className={cn("h-4 w-4 text-slate-500 transition", open && "rotate-180")} />
      </button>
      {open && (
        <div className="border-t border-line px-5 py-4">
          <dl className="grid gap-3 sm:grid-cols-2">
            {rows.map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-slate-50 p-4">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</dt>
                <dd className="mt-1 text-sm font-semibold text-navy">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 rounded-2xl bg-blue-50 p-4 text-sm leading-6 text-blue-800">{plan.note}</p>
        </div>
      )}
    </div>
  );
}
