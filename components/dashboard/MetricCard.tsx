"use client";

import { useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { AnimatedCard } from "@/components/shared/AnimatedCard";
import { formatNumber } from "@/lib/utils";

export function MetricCard({
  label,
  value,
  description,
  icon: Icon,
  suffix = ""
}: {
  label: string;
  value: number;
  description: string;
  icon: LucideIcon;
  suffix?: string;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let frame = 0;
    const total = 28;
    const timer = window.setInterval(() => {
      frame += 1;
      setDisplay(Math.round((value * frame) / total));
      if (frame >= total) window.clearInterval(timer);
    }, 22);
    return () => window.clearInterval(timer);
  }, [value]);

  return (
    <AnimatedCard className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-500">{label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-navy">
            {formatNumber(display)}
            {suffix}
          </p>
          <p className="mt-2 text-xs leading-5 text-slate-500">{description}</p>
        </div>
        <div className="rounded-2xl bg-blue-50 p-3 text-primary">
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </AnimatedCard>
  );
}
