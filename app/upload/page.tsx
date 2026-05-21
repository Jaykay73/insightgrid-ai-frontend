import Link from "next/link";
import { BarChart3 } from "lucide-react";
import { FileUploadCard } from "@/components/upload/FileUploadCard";
import { TrustBadge } from "@/components/shared/TrustBadge";

export default function UploadPage() {
  return (
    <main className="min-h-screen bg-surface px-4 py-6 md:px-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white shadow-glow">
            <BarChart3 className="h-5 w-5" />
          </span>
          <span className="font-bold text-navy">InsightGrid AI</span>
        </Link>
        <div className="py-14 text-center">
          <TrustBadge label="Mock mode works without backend" />
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-navy md:text-5xl">Upload your dataset</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Drag in a CSV or Excel file. When a FastAPI backend is connected, this page will call the typed upload API. Until then, it returns the demo dataset profile.
          </p>
        </div>
        <FileUploadCard />
      </div>
    </main>
  );
}
