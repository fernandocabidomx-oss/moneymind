"use client";

import { useEffect, useState } from "react";

export default function AlertsPage() {
  const [user, setUser] = useState<any>(null);
  const [alerts, setAlerts] = useState<string[]>([]);

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (u) {
      const parsed = JSON.parse(u);
      setUser(parsed);

      fetch("/api/alerts", {
        method: "POST",
        body: JSON.stringify({ userId: parsed.id }),
      })
        .then((res) => res.json())
        .then((data) => setAlerts(data.alerts || []));
    }
  }, []);

  return (
    <div className="text-white">
      <h1 className="text-4xl font-bold mb-6">Alertas</h1>

      <div className="bg-white/10 p-6 rounded-xl backdrop-blur-md">
        {alerts.length === 0 && <p>Sem alertas no momento.</p>}

        <ul className="space-y-4">
          {alerts.map((alert, index) => (
            <li
              key={index}
              className="bg-white/5 p-4 rounded border-l-4 border-red-500"
            >
              {alert}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
