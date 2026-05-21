import type { Severity } from "@/lib/types";
import { cn } from "@/lib/utils";

const tones: Record<Severity, string> = {
  Low: "bg-emerald-50 text-emerald-700",
  Medium: "bg-amber-50 text-amber-700",
  High: "bg-red-50 text-red-700"
};

export function SeverityBadge({ severity }: { severity: Severity }) {
  return <span className={cn("rounded-full px-3 py-1 text-xs font-bold", tones[severity])}>{severity}</span>;
}
