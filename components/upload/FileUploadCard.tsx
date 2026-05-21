"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, FileSpreadsheet, UploadCloud } from "lucide-react";
import { uploadDataset } from "@/lib/api";
import { cn } from "@/lib/utils";
import { UploadProgress } from "./UploadProgress";
import { UploadSuccessState } from "./UploadSuccessState";

const accepted = [".csv", ".xlsx", ".xls"];

export function FileUploadCard() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "uploading" | "success">("idle");

  function selectFile(selected?: File) {
    setError("");
    if (!selected) return;
    const valid = accepted.some((extension) => selected.name.toLowerCase().endsWith(extension));
    if (!valid) {
      setError("Please upload a CSV, XLSX, or XLS file.");
      return;
    }
    setFile(selected);
  }

  async function analyze() {
    if (!file) {
      setError("Choose a dataset before analysis.");
      return;
    }
    setStatus("uploading");
    setProgress(12);
    const timer = window.setInterval(() => setProgress((value) => Math.min(value + 18, 92)), 220);
    try {
      await uploadDataset(file);
      window.clearInterval(timer);
      setProgress(100);
      setStatus("success");
      window.setTimeout(() => router.push("/dashboard"), 700);
    } catch {
      window.clearInterval(timer);
      setStatus("idle");
      setError("Upload failed. Check the backend connection or continue in mock mode.");
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] border border-line bg-white p-6 shadow-soft">
      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          selectFile(event.dataTransfer.files[0]);
        }}
        className={cn(
          "group flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border-2 border-dashed border-blue-200 bg-blue-50/40 p-8 text-center transition hover:border-primary hover:bg-blue-50",
          file && "border-primary bg-blue-50"
        )}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".csv,.xlsx,.xls"
          className="hidden"
          onChange={(event) => selectFile(event.target.files?.[0])}
        />
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white text-primary shadow-soft transition group-hover:scale-105">
          {file ? <FileSpreadsheet className="h-8 w-8" /> : <UploadCloud className="h-8 w-8" />}
        </div>
        <h2 className="mt-5 text-xl font-semibold text-navy">{file ? file.name : "Drop your dataset here"}</h2>
        <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">
          {file ? `${(file.size / 1024 / 1024).toFixed(2)} MB selected` : "Upload CSV, XLSX, or XLS files. InsightGrid AI will use mock analysis until a backend is connected."}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {accepted.map((item) => (
            <span key={item} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm">
              {item.toUpperCase()}
            </span>
          ))}
        </div>
      </div>

      {status === "uploading" && <UploadProgress progress={progress} />}
      {status === "success" && <UploadSuccessState />}
      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={analyze}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-glow"
        >
          <CheckCircle2 className="h-4 w-4" />
          Analyze Dataset
        </motion.button>
        <button
          onClick={() => router.push("/dashboard")}
          className="rounded-2xl border border-line bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Continue with demo data
        </button>
      </div>
    </motion.div>
  );
}
