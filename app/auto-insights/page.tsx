"use client";

import { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { InsightCard } from "@/components/insights/InsightCard";
import { InsightFilter, InsightFilterTabs } from "@/components/insights/InsightFilterTabs";
import { InsightLoadingState } from "@/components/insights/InsightLoadingState";
import { WatchlistCard } from "@/components/insights/WatchlistCard";
import { generateInsights } from "@/lib/api";
import type { Insight } from "@/lib/types";

export default function AutoInsightsPage() {
  const [insights, setInsights] = useState<Insight[]>([]);
  const [filter, setFilter] = useState<InsightFilter>("All");
  const [loading, setLoading] = useState(false);

  const filtered = useMemo(() => (filter === "All" ? insights : insights.filter((insight) => insight.category === filter)), [filter, insights]);

  async function run() {
    setLoading(true);
    const result = await generateInsights("demo_sales_001");
    setInsights(result);
    setLoading(false);
  }

  return (
    <AppShell>
      <PageHeader
        title="Auto Insights"
        subtitle="Let InsightGrid AI scan your dataset for trends, risks, anomalies, and data quality issues."
        action={
          <button onClick={run} className="inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-glow">
            <Sparkles className="h-4 w-4" />
            Generate Insights
          </button>
        }
      />
      {loading && <InsightLoadingState />}
      {!loading && insights.length === 0 && (
        <div className="rounded-3xl border border-dashed border-blue-200 bg-blue-50/60 p-10 text-center">
          <h2 className="text-2xl font-semibold text-navy">Ready to scan the dataset</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600">Insight groups include Data Quality, Outliers, Trends, Correlations, and Watchlist risks.</p>
        </div>
      )}
      {insights.length > 0 && (
        <div className="space-y-6">
          <InsightFilterTabs active={filter} onChange={setFilter} />
          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {filtered.map((insight, index) => (
              <InsightCard key={insight.id} insight={insight} index={index} />
            ))}
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <WatchlistCard title="High missing values" description="Missing customer_age values should be documented before audience segmentation." />
            <WatchlistCard title="Possible duplicate records" description="Deduplicate order records before final revenue reporting." />
            <WatchlistCard title="Outliers may distort averages" description="Use robust metrics when presenting revenue performance." />
          </div>
        </div>
      )}
    </AppShell>
  );
}
