"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { ChartData } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function LineChartCard({ title, data }: { title: string; data: ChartData[] }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-soft">
      <h3 className="text-lg font-semibold text-navy">{title}</h3>
      <div className="mt-5 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid stroke="#E2E8F0" vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} />
            <YAxis tickFormatter={(value) => `$${Number(value) / 1000000}M`} tickLine={false} axisLine={false} fontSize={12} />
            <Tooltip formatter={(value) => formatCurrency(Number(value))} />
            <Line type="monotone" dataKey="value" stroke="#2563EB" strokeWidth={3} dot={{ r: 4, fill: "#2563EB" }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
