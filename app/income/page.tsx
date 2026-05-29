"use client";

import { useEffect, useState } from "react";
import { useNotify } from "@/components/Notifications";

export default function IncomePage() {
  const [user, setUser] = useState<any>(null);
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [categoria, setCategoria] = useState("");
  const [ganhos, setGanhos] = useState<any[]>([]);
  const [categorias, setCategorias] = useState<string[]>([]);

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
        .then((data) => setGanhos(data.ganhos || []));
    }

    fetch("/api/categories/get")
      .then((res) => res.json())
      .then((data) => setCategorias(data.ganhos));
  }, []);

  async function adicionarGanho(e: any) {
    e.preventDefault();

    const res = await fetch("/api/income", {
      method: "POST",
      body: JSON.stringify({
        userId: user.id,
        descricao,
        valor: Number(valor),
        categoria,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      setGanhos((prev) => [...prev, data.ganho]);
      setDescricao("");
      setValor("");
      notify("Ganho adicionado com sucesso!", "success");
    } else {
      notify("Erro ao adicionar ganho", "error");
    }
  }

  async function apagarGanho(id: number) {
    await fetch("/api/income/delete", {
      method: "POST",
      body: JSON.stringify({ userId: user.id, id }),
    });

    setGanhos((prev) => prev.filter((g) => g.id !== id));
    notify("Ganho removido", "info");
  }

  return (
    <div className="text-white fade-in">
      <h1 className="text-4xl font-bold mb-6">Ganhos</h1>

      <form onSubmit={adicionarGanho} className="glass p-6 rounded-xl mb-10">
        <div className="grid grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Descrição"
            className="input"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Valor (€)"
            className="input"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            required
          />

          <select
            className="input"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            required
          >
            <option value="">Selecionar categoria</option>
            {categorias.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <button className="btn btn-success mt-4 w-full">
          Adicionar Ganho
        </button>
      </form>

      <div className="glass p-6 rounded-xl">
        <h2 className="text-2xl mb-4">Histórico</h2>

        {ganhos.length === 0 && <p>Sem ganhos registados.</p>}

        <ul className="space-y-4">
          {ganhos.map((g) => (
            <li key={g.id} className="glass p-4 rounded flex justify-between">
              <div>
                <p className="text-lg">{g.descricao}</p>
                <p className="text-sm opacity-70">{g.categoria}</p>
              </div>

              <div className="flex items-center gap-4">
                <p className="text-green-400 font-bold">€ {g.valor}</p>

                <button
                  onClick={() => apagarGanho(g.id)}
                  className="btn btn-danger px-3 py-1"
                >
                  Apagar
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
