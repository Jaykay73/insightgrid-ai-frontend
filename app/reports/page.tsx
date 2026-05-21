"use client";

import { useState } from "react";
import { FileText } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { ReportActions } from "@/components/reports/ReportActions";
import { ReportPreview } from "@/components/reports/ReportPreview";
import { ReportTypeSelector } from "@/components/reports/ReportTypeSelector";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { generateReport } from "@/lib/api";
import { mockReport } from "@/lib/mock-data";
import type { ReportResponse, ReportType } from "@/lib/types";

export default function ReportsPage() {
  const [type, setType] = useState<ReportType>("executive");
  const [report, setReport] = useState<ReportResponse>(mockReport);
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    const result = await generateReport("demo_sales_001", type);
    setReport(result);
    setLoading(false);
  }

  return (
    <AppShell>
      <PageHeader
        title="Reports"
        subtitle="Generate polished analysis documents from computed facts, clear methodology, and transparent quality findings."
        action={
          <button onClick={generate} className="inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-glow">
            {loading ? <LoadingSpinner className="text-white" /> : <FileText className="h-4 w-4" />}
            Generate Report
          </button>
        }
      />
      <div className="space-y-6">
        <ReportTypeSelector value={type} onChange={setType} />
        <ReportActions />
        <ReportPreview report={report} />
      </div>
    </AppShell>
  );
}
