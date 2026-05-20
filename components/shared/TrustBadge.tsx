import { BadgeCheck, Brain, Calculator, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap = {
  computed: Calculator,
  explain: Brain,
  validated: ShieldCheck,
  backend: BadgeCheck
};

export function TrustBadge({
  label = "Computed with Pandas/NumPy",
  tone = "computed",
  className
}: {
  label?: string;
  tone?: keyof typeof iconMap;
  className?: string;
}) {
  const Icon = iconMap[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700",
        className
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
    </span>
  );
}
