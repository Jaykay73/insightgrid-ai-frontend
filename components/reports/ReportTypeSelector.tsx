"use client";

import { ClipboardList, FileBarChart, ShieldAlert } from "lucide-react";
import type { ReportType } from "@/lib/types";
import { cn } from "@/lib/utils";

const types = [
  { id: "executive" as ReportType, title: "Executive Summary", icon: ClipboardList, copy: "Concise decision-ready report." },
  { id: "full" as ReportType, title: "Full Analysis Report", icon: FileBarChart, copy: "Detailed findings and methodology." },
  { id: "quality" as ReportType, title: "Data Quality Report", icon: ShieldAlert, copy: "Risks, missingness, duplicates." }
];

export function ReportTypeSelector({ value, onChange }: { value: ReportType; onChange: (value: ReportType) => void }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {types.map((type) => {
        const Icon = type.icon;
        return (
          <button
            key={type.id}
            onClick={() => onChange(type.id)}
            className={cn("rounded-2xl border bg-white p-5 text-left shadow-soft transition hover:-translate-y-0.5", value === type.id ? "border-primary ring-4 ring-blue-100" : "border-line")}
          >
            <div className="rounded-2xl bg-blue-50 p-3 text-primary w-fit">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-semibold text-navy">{type.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">{type.copy}</p>
          </button>
        );
      })}
    </div>
  );
}
