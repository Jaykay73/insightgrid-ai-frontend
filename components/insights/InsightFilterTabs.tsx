"use client";

import type { InsightCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

export type InsightFilter = "All" | InsightCategory;
const filters: InsightFilter[] = ["All", "Data Quality", "Trends", "Outliers", "Correlations", "Watchlist"];

export function InsightFilterTabs({ active, onChange }: { active: InsightFilter; onChange: (filter: InsightFilter) => void }) {
  return (
    <div className="flex gap-2 overflow-x-auto rounded-2xl border border-line bg-white p-2 shadow-soft">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onChange(filter)}
          className={cn("whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 transition", active === filter ? "bg-primary text-white" : "hover:bg-blue-50 hover:text-primary")}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
