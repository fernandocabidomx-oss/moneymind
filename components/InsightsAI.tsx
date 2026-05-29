// /components/InsightsAI.tsx

"use client";

export default function InsightsAI({ insights }) {
  return (
    <div className="p-4 bg-white rounded-lg shadow space-y-2">
      <h2 className="text-xl font-semibold">Insights Financeiros</h2>
      <ul className="list-disc pl-5 space-y-1">
        {insights.map((i, index) => (
          <li key={index}>{i}</li>
        ))}
      </ul>
    </div>
  );
}
