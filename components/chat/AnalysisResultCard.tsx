import { Sparkles } from "lucide-react";
import type { QuestionResponse } from "@/lib/types";
import { BarChartCard } from "@/components/charts/BarChartCard";
import { TrustBadge } from "@/components/shared/TrustBadge";
import { ComputationDetails } from "./ComputationDetails";
import { ResultTable } from "./ResultTable";

export function AnalysisResultCard({ response }: { response: QuestionResponse }) {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-line bg-white p-5 shadow-soft">
        <div className="flex flex-wrap items-center gap-2">
          <TrustBadge label="AI explanation only" tone="explain" />
          <TrustBadge label="No LLM calculation" tone="validated" />
        </div>
        <div className="mt-4 flex gap-3">
          <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-primary">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-navy">AI Explanation</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{response.shortAnswer}</p>
          </div>
        </div>
      </div>
      <ResultTable rows={response.resultTable} />
      <BarChartCard title="Revenue by product" data={response.chartData} />
      <ComputationDetails plan={response.plan} />
    </div>
  );
}
