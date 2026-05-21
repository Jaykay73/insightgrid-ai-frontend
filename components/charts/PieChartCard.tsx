"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { ChartData } from "@/lib/types";

const colors = ["#2563EB", "#F59E0B", "#10B981"];

export function PieChartCard({ title, data }: { title: string; data: ChartData[] }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-soft">
      <h3 className="text-lg font-semibold text-navy">{title}</h3>
      <div className="mt-5 grid items-center gap-4 sm:grid-cols-[220px_1fr]">
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} dataKey="value" innerRadius={62} outerRadius={92} paddingAngle={3}>
                {data.map((entry, index) => (
                  <Cell key={entry.label} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-3">
          {data.map((item, index) => (
            <div key={item.label} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
              <span className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: colors[index % colors.length] }} />
                {item.label}
              </span>
              <span className="text-sm font-bold text-navy">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
