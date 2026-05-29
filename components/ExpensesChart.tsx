"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function ExpensesChart({ expenses }: any) {
  // Agrupar despesas por mês
  const monthly = expenses.reduce((acc: any, exp: any) => {
    const month = exp.date.slice(0, 7); // YYYY-MM
    acc[month] = (acc[month] || 0) + exp.amount;
    return acc;
  }, {});

  const data = Object.keys(monthly).map((month) => ({
    month,
    value: monthly[month],
  }));

  return (
    <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20 mt-8">
      <h2 className="text-xl font-bold mb-4">Despesas Mensais</h2>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="month" stroke="#fff" />
            <YAxis stroke="#fff" />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#fff" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
