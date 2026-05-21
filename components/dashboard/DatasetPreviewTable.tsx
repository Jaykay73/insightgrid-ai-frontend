import type { DatasetPreview } from "@/lib/types";

export function DatasetPreviewTable({ preview }: { preview: DatasetPreview }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
      <div className="border-b border-line px-5 py-4">
        <h3 className="text-lg font-semibold text-navy">Dataset preview</h3>
        <p className="mt-1 text-sm text-slate-500">Sample rows from the loaded dataset.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-line text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              {preview.columns.map((column) => (
                <th key={column} className="whitespace-nowrap px-5 py-3 font-semibold">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {preview.rows.map((row, index) => (
              <tr key={index} className="hover:bg-blue-50/40">
                {preview.columns.map((column) => (
                  <td key={column} className="whitespace-nowrap px-5 py-4 text-slate-700">
                    {row[column]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
