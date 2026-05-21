import type { ReportResponse } from "@/lib/types";

export function ReportPreview({ report }: { report: ReportResponse }) {
  return (
    <article className="rounded-[2rem] border border-line bg-white p-6 shadow-soft md:p-10">
      <div className="border-b border-line pb-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">InsightGrid AI Report</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy">{report.title}</h2>
        <p className="mt-2 text-sm text-slate-500">Generated {report.generatedAt} from backend-computed facts.</p>
      </div>
      <div className="prose prose-slate mt-8 max-w-none">
        {report.sections.map((section) => (
          <section key={section.heading} className="mb-8">
            <h3 className="text-xl font-semibold text-navy">{section.heading}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{section.body}</p>
            {section.bullets && (
              <ul className="mt-4 space-y-2">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
                    {bullet}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
