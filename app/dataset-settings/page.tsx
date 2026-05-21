import { Download, RefreshCcw, Trash2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { mockDatasetProfile } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

const rows = [
  ["Dataset name", mockDatasetProfile.filename],
  ["Dataset ID", mockDatasetProfile.dataset_id],
  ["Uploaded date", mockDatasetProfile.uploadedAt],
  ["File type", mockDatasetProfile.fileType],
  ["Rows", formatNumber(mockDatasetProfile.rows)],
  ["Columns", formatNumber(mockDatasetProfile.columns)]
];

export default function DatasetSettingsPage() {
  return (
    <AppShell>
      <PageHeader title="Dataset Settings" subtitle="Manage dataset metadata, reprocessing, export controls, and destructive actions." />
      <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
        <div className="rounded-2xl border border-line bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-navy">Dataset metadata</h2>
          <dl className="mt-6 divide-y divide-line">
            {rows.map(([label, value]) => (
              <div key={label} className="grid gap-2 py-4 sm:grid-cols-2">
                <dt className="text-sm font-semibold text-slate-500">{label}</dt>
                <dd className="text-sm font-semibold text-navy">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="space-y-5">
          <div className="rounded-2xl border border-line bg-white p-6 shadow-soft">
            <h2 className="text-xl font-semibold text-navy">Actions</h2>
            <div className="mt-5 grid gap-3">
              <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-glow">
                <RefreshCcw className="h-4 w-4" />
                Reprocess dataset
              </button>
              <button className="inline-flex items-center justify-center gap-2 rounded-2xl border border-line bg-white px-5 py-3 text-sm font-semibold text-slate-700">
                <Download className="h-4 w-4" />
                Download metadata
              </button>
            </div>
          </div>
          <div className="rounded-2xl border border-red-100 bg-red-50 p-6">
            <h2 className="text-xl font-semibold text-red-950">Warning zone</h2>
            <p className="mt-2 text-sm leading-6 text-red-800">Deleting a dataset removes its profile, generated insights, and report history.</p>
            <button className="mt-5 inline-flex items-center justify-center gap-2 rounded-2xl bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-sm">
              <Trash2 className="h-4 w-4" />
              Delete dataset
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
