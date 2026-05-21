"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { ChartData } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function BarChartCard({ title, data }: { title: string; data: ChartData[] }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-soft">
      <h3 className="text-lg font-semibold text-navy">{title}</h3>
      <div className="mt-5 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid stroke="#E2E8F0" vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} />
            <YAxis tickFormatter={(value) => `$${Number(value) / 1000000}M`} tickLine={false} axisLine={false} fontSize={12} />
            <Tooltip formatter={(value) => formatCurrency(Number(value))} cursor={{ fill: "#DBEAFE", opacity: 0.45 }} />
            <Bar dataKey="value" radius={[10, 10, 0, 0]} fill="#2563EB" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
