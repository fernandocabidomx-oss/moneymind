"use client";

import { useEffect, useState } from "react";

export default function InsightsPage() {
  const [user, setUser] = useState<any>(null);
  const [insights, setInsights] = useState<string[]>([]);

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (u) {
      const parsed = JSON.parse(u);
      setUser(parsed);

      fetch("/api/insights", {
        method: "POST",
        body: JSON.stringify({ userId: parsed.id }),
      })
        .then((res) => res.json())
        .then((data) => setInsights(data.insights || []));
    }
  }, []);

  return (
    <div className="text-white">
      <h1 className="text-4xl font-bold mb-6">Insights Financeiros</h1>

      <div className="bg-white/10 p-6 rounded-xl backdrop-blur-md">
        <h2 className="text-2xl mb-4">Análise Inteligente</h2>

        {insights.length === 0 && <p>Nenhum insight disponível.</p>}

        <ul className="space-y-4">
          {insights.map((i, index) => (
            <li
              key={index}
              className="bg-white/5 p-4 rounded border-l-4 border-purple-500"
            >
              {i}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
