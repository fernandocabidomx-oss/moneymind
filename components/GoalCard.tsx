"use client";

import { useState } from "react";

interface GoalCardProps {
  id: number;
  title: string;
  current: number;
  total: number;
  onUpdate: () => void;
}

export default function GoalCard({ id, title, current, total, onUpdate }: GoalCardProps) {
  const [value, setValue] = useState("");
  const percent = Math.round((current / total) * 100);

  function updateGoal() {
    if (!value.trim()) return;

    fetch("/api/goals", {
      method: "PUT",
      body: JSON.stringify({
        id,
        current: current + Number(value),
      }),
    }).then(() => {
      setValue("");
      onUpdate();
    });
  }

  return (
    <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
      <h2 className="text-xl font-bold text-white">{title}</h2>

      <p className="text-white/70 mt-2">
        € {current} / € {total}
      </p>

      <div className="w-full bg-white/20 h-3 rounded-full mt-4">
        <div
          className="h-3 bg-white rounded-full transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>

      <p className="text-white/80 mt-2">{percent}% concluído</p>

      <div className="flex gap-3 mt-4">
        <input
          className="flex-1 p-2 rounded-xl bg-white/10 border border-white/20 text-white outline-none"
          placeholder="Adicionar progresso (€)"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          type="number"
        />

        <button
          onClick={updateGoal}
          className="px-4 bg-white/20 border border-white/30 rounded-xl text-white font-bold hover:bg-white/30 transition"
        >
          Atualizar
        </button>
      </div>
    </div>
  );
}
