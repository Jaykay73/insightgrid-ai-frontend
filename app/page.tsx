"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, DatabaseZap, FileText, MessageSquareText, ShieldCheck, Sparkles, UploadCloud } from "lucide-react";
import { BarChartCard } from "@/components/charts/BarChartCard";
import { TrustBadge } from "@/components/shared/TrustBadge";
import { revenueByProduct } from "@/lib/mock-data";

const features = [
  ["Dataset Upload", UploadCloud],
  ["Automatic Profiling", DatabaseZap],
  ["Ask Data Chat", MessageSquareText],
  ["Auto Insights Engine", Sparkles],
  ["Data Quality Watchlist", ShieldCheck],
  ["Outlier Detection", BarChart3],
  ["Correlation Analysis", DatabaseZap],
  ["Report Generation", FileText]
];

const steps = ["Upload Dataset", "Analyze with Pandas/NumPy", "Ask Questions", "Generate Reports"];

export default function LandingPage() {
  return (
    <main className="overflow-hidden bg-white">
      <section className="relative min-h-screen px-4 pb-16 pt-6 md:px-8">
        <div className="absolute inset-0 -z-10 grid-bg opacity-70" />
        <motion.div
          className="absolute left-1/2 top-0 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-blue-200/40 blur-3xl"
          animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.7, 0.45] }}
          transition={{ duration: 7, repeat: Infinity }}
        />
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-3xl border border-line bg-white/80 px-5 py-4 backdrop-blur-xl">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white shadow-glow">
              <BarChart3 className="h-5 w-5" />
            </span>
            <span className="font-bold text-navy">InsightGrid AI</span>
          </Link>
          <Link href="/upload" className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-glow sm:inline-flex">
            Upload Dataset
          </Link>
        </nav>

        <div className="mx-auto grid max-w-7xl items-center gap-12 pt-20 lg:grid-cols-[0.92fr_1.08fr] lg:pt-24">
          <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <TrustBadge label="AI explains. Pandas calculates." />
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-navy md:text-7xl">
              Turn raw datasets into clear insights, charts, and reports.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Upload CSV or Excel files, ask questions in plain English, generate automatic insights, detect risks, and export professional reports with all calculations handled by Pandas and NumPy.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link href="/upload" className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-4 text-sm font-semibold text-white shadow-glow sm:w-auto">
                  Upload Dataset
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link href="/dashboard" className="inline-flex w-full items-center justify-center rounded-2xl border border-line bg-white px-6 py-4 text-sm font-semibold text-slate-700 shadow-sm sm:w-auto">
                  View Demo
                </Link>
              </motion.div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
            <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -left-4 top-10 z-10 rounded-2xl border border-blue-100 bg-white p-4 shadow-soft">
              <p className="text-xs font-semibold text-slate-500">Dataset uploaded</p>
              <p className="mt-1 font-semibold text-navy">sales_data.csv</p>
            </motion.div>
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 6, repeat: Infinity }} className="absolute -right-2 bottom-12 z-10 rounded-2xl border border-blue-100 bg-white p-4 shadow-soft">
              <TrustBadge label="Computed with Pandas/NumPy" />
              <div className="mt-2">
                <TrustBadge label="AI explanation" tone="explain" />
              </div>
            </motion.div>
            <div className="rounded-[2rem] border border-line bg-white p-4 shadow-glow">
              <div className="rounded-[1.5rem] bg-surface p-5">
                <div className="grid gap-4 sm:grid-cols-3">
                  {["10k rows", "8 columns", "94.2% complete"].map((item) => (
                    <div key={item} className="rounded-2xl bg-white p-4 shadow-sm">
                      <p className="text-sm font-semibold text-navy">{item}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <BarChartCard title="Revenue preview" data={revenueByProduct.slice(0, 4)} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <h2 className="text-3xl font-semibold tracking-tight text-navy">How It Works</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div key={step} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="rounded-3xl border border-line bg-white p-6 shadow-soft">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-sm font-bold text-primary">{index + 1}</span>
              <h3 className="mt-5 font-semibold text-navy">{step}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-surface px-4 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-semibold tracking-tight text-navy">Everything a data analyst workspace needs</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(([label, Icon], index) => (
              <motion.div key={label as string} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="rounded-3xl border border-line bg-white p-6 shadow-soft">
                <div className="rounded-2xl bg-blue-50 p-3 text-primary w-fit">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-semibold text-navy">{label as string}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="rounded-[2rem] bg-navy p-8 text-white md:p-12">
          <TrustBadge label="AI explains. Pandas calculates." className="border-white/10 bg-white/10 text-white" />
          <h2 className="mt-5 text-3xl font-semibold tracking-tight">AI explains. Pandas calculates.</h2>
          <p className="mt-4 max-w-3xl leading-7 text-blue-100">
            The LLM does not calculate numbers. Pandas and NumPy perform statistical operations, while AI plans analysis and explains computed results. This trust layer reduces hallucinated results and keeps answers grounded in backend-computed facts.
          </p>
        </div>
      </section>

      <section className="px-4 pb-24 md:px-8">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-blue-100 bg-blue-50 p-8 text-center md:p-12">
          <h2 className="text-3xl font-semibold tracking-tight text-navy">Start analyzing your dataset today.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">Ask questions. Get computed answers. Generate reports from real computed facts.</p>
          <Link href="/upload" className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-4 text-sm font-semibold text-white shadow-glow">
            Upload Dataset
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
