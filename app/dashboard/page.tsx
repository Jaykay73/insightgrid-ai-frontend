"use client";

import { Columns3, Copy, Database, Hash, Rows3, TableProperties } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { DatasetPreviewTable } from "@/components/dashboard/DatasetPreviewTable";
import { DataQualitySnapshot } from "@/components/dashboard/DataQualitySnapshot";
import { QuickQuestionChips } from "@/components/dashboard/QuickQuestionChips";
import { LineChartCard } from "@/components/charts/LineChartCard";
import { mockDatasetPreview, mockDatasetProfile, monthlyRevenue } from "@/lib/mock-data";

export default function DashboardPage() {
  const profile = mockDatasetProfile;
  return (
    <AppShell>
      <PageHeader title="Dataset Dashboard" subtitle="A computed overview of your dataset profile, data quality, preview rows, and common questions." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <MetricCard label="Rows" value={profile.rows} description="Records available for analysis." icon={Rows3} />
        <MetricCard label="Columns" value={profile.columns} description="Fields detected in the file." icon={Columns3} />
        <MetricCard label="Missing Values" value={profile.missingValues} description="Cells requiring quality review." icon={Database} />
        <MetricCard label="Duplicate Rows" value={profile.duplicateRows} description="Potential duplicate records." icon={Copy} />
        <MetricCard label="Numeric Columns" value={profile.numericColumns} description="Ready for statistical analysis." icon={Hash} />
        <MetricCard label="Categorical Columns" value={profile.categoricalColumns} description="Ready for grouping and filters." icon={TableProperties} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <DatasetPreviewTable preview={mockDatasetPreview} />
        <LineChartCard title="Monthly revenue trend" data={monthlyRevenue} />
      </div>
      <div className="mt-6">
        <DataQualitySnapshot />
      </div>
      <div className="mt-6">
        <QuickQuestionChips />
      </div>
    </AppShell>
  );
}
