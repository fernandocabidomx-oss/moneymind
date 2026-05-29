// /components/LineChartFinance.tsx

"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export default function LineChartFinance({ data }) {
  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">Evolução Financeira</h2>

      <LineChart width={500} height={300} data={data.receitas}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="mes" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="valor" stroke="#2563eb" strokeWidth={3} />
      </LineChart>
    </div>
  );
}
