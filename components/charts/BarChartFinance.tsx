"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function BarChartFinance({ data }: { data: any[] }) {
  return (
    <div className="glass p-6 rounded-xl fade-in" style={{ height: 350 }}>
      <h2 className="text-2xl mb-4">Ganhos vs Despesas (Mensal)</h2>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="mes" stroke="#fff" />
          <YAxis stroke="#fff" />
          <Tooltip />
          <Legend />
          <Bar dataKey="ganhos" fill="#22c55e" />
          <Bar dataKey="despesas" fill="#ef4444" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
