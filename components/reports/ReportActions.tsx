"use client";

import { Copy, Download, FileDown } from "lucide-react";

export function ReportActions() {
  return (
    <div className="flex flex-wrap gap-3">
      <button className="inline-flex items-center gap-2 rounded-2xl border border-line bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50">
        <Copy className="h-4 w-4" />
        Copy Report
      </button>
      <button className="inline-flex items-center gap-2 rounded-2xl border border-line bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50">
        <Download className="h-4 w-4" />
        Download Markdown
      </button>
      <button className="inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-glow">
        <FileDown className="h-4 w-4" />
        Export PDF
      </button>
    </div>
  );
}
