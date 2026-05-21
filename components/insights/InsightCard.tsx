"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Columns3, Lightbulb } from "lucide-react";
import type { Insight } from "@/lib/types";
import { SeverityBadge } from "./SeverityBadge";

export function InsightCard({ insight, index = 0 }: { insight: Insight; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="rounded-2xl border border-line bg-white p-5 shadow-soft"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="rounded-2xl bg-blue-50 p-3 text-primary">
          <Lightbulb className="h-5 w-5" />
        </div>
        <SeverityBadge severity={insight.severity} />
      </div>
      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{insight.category}</p>
      <h3 className="mt-2 text-lg font-semibold text-navy">{insight.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{insight.explanation}</p>
      <div className="mt-5 rounded-2xl bg-slate-50 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-navy">
          <AlertTriangle className="h-4 w-4 text-amber-600" />
          Recommendation
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-600">{insight.recommendation}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {insight.columns.map((column) => (
          <span key={column} className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <Columns3 className="h-3.5 w-3.5" />
            {column}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
