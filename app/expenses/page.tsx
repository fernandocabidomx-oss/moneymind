"use client";

import { useEffect, useState } from "react";
import { useNotify } from "@/components/Notifications";

export default function ExpensesPage() {
  const [user, setUser] = useState<any>(null);
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [categoria, setCategoria] = useState("");
  const [despesas, setDespesas] = useState<any[]>([]);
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
        .then((data) => setDespesas(data.despesas || []));
    }

    fetch("/api/categories/get")
      .then((res) => res.json())
      .then((data) => setCategorias(data.despesas));
  }, []);

  async function adicionarDespesa(e: any) {
    e.preventDefault();

    const res = await fetch("/api/expenses", {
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
      setDespesas((prev) => [...prev, data.despesa]);
      setDescricao("");
      setValor("");
      notify("Despesa adicionada com sucesso!", "success");
    } else {
      notify("Erro ao adicionar despesa", "error");
    }
  }

  async function apagarDespesa(id: number) {
    await fetch("/api/expenses/delete", {
      method: "POST",
      body: JSON.stringify({ userId: user.id, id }),
    });

    setDespesas((prev) => prev.filter((d) => d.id !== id));
    notify("Despesa removida", "info");
  }

  return (
    <div className="text-white fade-in">
      <h1 className="text-4xl font-bold mb-6">Despesas</h1>

      <form onSubmit={adicionarDespesa} className="glass p-6 rounded-xl mb-10">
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

        <button className="btn btn-danger mt-4 w-full">
          Adicionar Despesa
        </button>
      </form>

      <div className="glass p-6 rounded-xl">
        <h2 className="text-2xl mb-4">Histórico</h2>

        {despesas.length === 0 && <p>Sem despesas registadas.</p>}

        <ul className="space-y-4">
          {despesas.map((d) => (
            <li key={d.id} className="glass p-4 rounded flex justify-between">
              <div>
                <p className="text-lg">{d.descricao}</p>
                <p className="text-sm opacity-70">{d.categoria}</p>
              </div>

              <div className="flex items-center gap-4">
                <p className="text-red-400 font-bold">€ {d.valor}</p>

                <button
                  onClick={() => apagarDespesa(d.id)}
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
