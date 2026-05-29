"use client";

import { useEffect, useState } from "react";
import { useNotify } from "@/components/Notifications";

export default function GoalsPage() {
  const [user, setUser] = useState<any>(null);
  const [goals, setGoals] = useState<any[]>([]);
  const [titulo, setTitulo] = useState("");
  const [objetivo, setObjetivo] = useState("");
  const [atual, setAtual] = useState("");

  const notify = useNotify();

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (u) {
      const parsed = JSON.parse(u);
      setUser(parsed);

      fetch("/api/finance", {
        method: "POST",
        body: JSON.stringify({ userId: parsed.id }),
      })
        .then((res) => res.json())
        .then((data) => setGoals(data.goals || []));
    }
  }, []);

  async function criarMeta(e: any) {
    e.preventDefault();

    const res = await fetch("/api/goals", {
      method: "POST",
      body: JSON.stringify({
        userId: user.id,
        titulo,
        objetivo: Number(objetivo),
        atual: Number(atual),
      }),
    });

    const data = await res.json();

    if (res.ok) {
      setGoals((prev) => [...prev, data.goal]);
      setTitulo("");
      setObjetivo("");
      setAtual("");
      notify("Meta criada com sucesso!", "success");
    } else {
      notify("Erro ao criar meta", "error");
    }
  }

  async function atualizarMeta(id: number, novoValor: number) {
    await fetch("/api/goals/update", {
      method: "POST",
      body: JSON.stringify({ userId: user.id, id, atual: novoValor }),
    });

    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, atual: novoValor } : g))
    );

    notify("Meta atualizada!", "info");
  }

  async function apagarMeta(id: number) {
    await fetch("/api/goals/delete", {
      method: "POST",
      body: JSON.stringify({ userId: user.id, id }),
    });

    setGoals((prev) => prev.filter((g) => g.id !== id));
    notify("Meta apagada!", "error");
  }

  return (
    <div className="text-white fade-in">
      <h1 className="text-4xl font-bold mb-6">Metas Financeiras</h1>

      {/* Formulário */}
      <form onSubmit={criarMeta} className="glass p-6 rounded-xl mb-10">
        <div className="grid grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Título da meta"
            className="input"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Objetivo (€)"
            className="input"
            value={objetivo}
            onChange={(e) => setObjetivo(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Valor atual (€)"
            className="input"
            value={atual}
            onChange={(e) => setAtual(e.target.value)}
            required
          />
        </div>

        <button className="btn btn-primary mt-4 w-full">
          Criar Meta
        </button>
      </form>

      {/* Lista */}
      <div className="glass p-6 rounded-xl">
        <h2 className="text-2xl mb-4">As suas metas</h2>

        {goals.length === 0 && <p>Sem metas criadas.</p>}

        <ul className="space-y-6">
          {goals.map((g) => {
            const progresso = Math.min(
              Math.round((g.atual / g.objetivo) * 100),
              100
            );

            return (
              <li key={g.id} className="glass p-4 rounded">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <p className="text-xl font-bold">{g.titulo}</p>
                    <p className="opacity-70">
                      € {g.atual} / € {g.objetivo}
                    </p>
                  </div>

                  <button
                    onClick={() => apagarMeta(g.id)}
                    className="btn btn-danger px-3 py-1"
                  >
                    Apagar
                  </button>
                </div>

                {/* Barra */}
                <div className="w-full bg-white/20 h-4 rounded">
                  <div
                    className="bg-purple-500 h-4 rounded"
                    style={{ width: `${progresso}%` }}
                  ></div>
                </div>

                {/* Atualizar */}
                <div className="mt-4 flex gap-4">
                  <input
                    type="number"
                    placeholder="Atualizar valor"
                    className="input"
                    onChange={(e) =>
                      atualizarMeta(g.id, Number(e.target.value))
                    }
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
