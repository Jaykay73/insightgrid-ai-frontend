"use client";

import { SendHorizonal } from "lucide-react";
import { motion } from "framer-motion";

export function AskDataInput({
  value,
  onChange,
  onSubmit,
  loading
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  loading: boolean;
}) {
  return (
    <div className="rounded-3xl border border-line bg-white p-3 shadow-soft">
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={3}
        placeholder="Ask a question about your dataset..."
        className="min-h-24 w-full resize-none rounded-2xl border-0 bg-slate-50 p-4 text-sm text-navy outline-none ring-0 placeholder:text-slate-400"
      />
      <div className="flex items-center justify-between gap-3 px-1 pt-3">
        <p className="text-xs font-medium text-slate-500">Validated analysis plan, backend-computed facts.</p>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          disabled={loading}
          onClick={onSubmit}
          className="inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-glow disabled:opacity-60"
        >
          <SendHorizonal className="h-4 w-4" />
          Ask Data
        </motion.button>
      </div>
    </div>
  );
}
