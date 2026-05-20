"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, FileText, LayoutDashboard, MessageSquareText, Settings, Sparkles, UploadCloud, X } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/ask-data", label: "Ask Data", icon: MessageSquareText },
  { href: "/auto-insights", label: "Auto Insights", icon: Sparkles },
  { href: "/reports", label: "Reports", icon: FileText },
  { href: "/dataset-settings", label: "Dataset Settings", icon: Settings }
];

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  return (
    <>
      <button
        aria-label="Close navigation overlay"
        className={cn("fixed inset-0 z-30 bg-slate-950/30 lg:hidden", open ? "block" : "hidden")}
        onClick={onClose}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-line bg-white/95 p-5 shadow-soft transition-transform lg:static lg:translate-x-0 lg:shadow-none",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white shadow-glow">
              <BarChart3 className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-base font-bold text-navy">InsightGrid AI</span>
              <span className="text-xs font-medium text-slate-500">Data analyst workspace</span>
            </span>
          </Link>
          <button className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 lg:hidden" onClick={onClose}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <Link
          href="/upload"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.01]"
        >
          <UploadCloud className="h-4 w-4" />
          Upload Dataset
        </Link>

        <nav className="mt-8 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "group relative flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-primary",
                  active && "bg-blue-50 text-primary"
                )}
              >
                {active && <motion.span layoutId="active-nav" className="absolute inset-y-2 left-0 w-1 rounded-full bg-primary" />}
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl border border-blue-100 bg-blue-50 p-4">
          <p className="text-sm font-semibold text-navy">Trust model</p>
          <p className="mt-2 text-xs leading-5 text-slate-600">No LLM calculation. Backend-computed facts are explained by AI after Pandas/NumPy runs the plan.</p>
        </div>
      </aside>
    </>
  );
}
