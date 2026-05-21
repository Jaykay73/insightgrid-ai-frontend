"use client";

import { CheckCircle2, CopyCheck, DatabaseZap, TriangleAlert } from "lucide-react";
import { PieChartCard } from "@/components/charts/PieChartCard";
import { qualityBreakdown } from "@/lib/mock-data";

export function DataQualitySnapshot() {
  const rows = [
    { label: "Duplicate rows", value: "124 found", icon: CopyCheck, tone: "text-amber-600 bg-amber-50" },
    { label: "Empty columns", value: "None", icon: CheckCircle2, tone: "text-emerald-600 bg-emerald-50" },
    { label: "Completeness", value: "94.2%", icon: DatabaseZap, tone: "text-blue-600 bg-blue-50" },
    { label: "Risk note", value: "Review age field", icon: TriangleAlert, tone: "text-red-600 bg-red-50" }
  ];
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
      <PieChartCard title="Completeness" data={qualityBreakdown} />
      <div className="rounded-2xl border border-line bg-white p-5 shadow-soft">
        <h3 className="text-lg font-semibold text-navy">Data quality snapshot</h3>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {rows.map((row) => {
            const Icon = row.icon;
            return (
              <div key={row.label} className="rounded-2xl border border-line p-4">
                <div className={`inline-flex rounded-xl p-2 ${row.tone}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-500">{row.label}</p>
                <p className="mt-1 text-lg font-semibold text-navy">{row.value}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
