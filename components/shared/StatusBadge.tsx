import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatusBadge({ label, className }: { label: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700", className)}>
      <CheckCircle2 className="h-3.5 w-3.5" />
      {label}
    </span>
  );
}
