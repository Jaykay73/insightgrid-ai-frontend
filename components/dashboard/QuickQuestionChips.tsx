"use client";

import { useRouter } from "next/navigation";
import { MessageSquareText } from "lucide-react";

const prompts = [
  "What are the top products by revenue?",
  "Are there missing values?",
  "Which region performs best?",
  "What trends should I watch?",
  "Show strongest correlations."
];

export function QuickQuestionChips() {
  const router = useRouter();
  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-soft">
      <h3 className="text-lg font-semibold text-navy">Quick questions</h3>
      <p className="mt-1 text-sm text-slate-500">Jump into Ask Data with a structured prompt.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            onClick={() => router.push(`/ask-data?q=${encodeURIComponent(prompt)}`)}
            className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:border-primary hover:bg-blue-100"
          >
            <MessageSquareText className="h-4 w-4" />
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
