"use client";

import { motion } from "framer-motion";
import { SearchCheck } from "lucide-react";

const steps = ["Checking data quality", "Finding outliers", "Detecting correlations", "Searching for trends", "Building watchlist"];

export function InsightLoadingState() {
  return (
    <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
      <div className="flex items-center gap-3">
        <SearchCheck className="h-5 w-5 animate-pulse text-primary" />
        <p className="font-semibold text-navy">Scanning dataset</p>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-5">
        {steps.map((step, index) => (
          <motion.div
            key={step}
            initial={{ opacity: 0.35 }}
            animate={{ opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 1.3, repeat: Infinity, delay: index * 0.15 }}
            className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-blue-700"
          >
            {step}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
