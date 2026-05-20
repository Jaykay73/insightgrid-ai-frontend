"use client";

import { Menu, UserRound } from "lucide-react";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { TrustBadge } from "@/components/shared/TrustBadge";

export function Topbar({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/80 backdrop-blur-xl">
      <div className="flex h-20 items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-3">
          <button className="rounded-xl border border-line bg-white p-2 text-slate-700 lg:hidden" onClick={onMenu}>
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Dataset</p>
            <h2 className="text-sm font-semibold text-navy md:text-base">sales_data.csv</h2>
          </div>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <StatusBadge label="Dataset loaded" />
          <TrustBadge />
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700">
          <UserRound className="h-5 w-5" />
        </div>
      </div>
    </header>
  );
}
