"use client";

import { useEffect, useState } from "react";
import { useNotify } from "@/components/Notifications";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any>(null);
  const [novaCategoria, setNovaCategoria] = useState("");
  const [tipo, setTipo] = useState("despesas");

  const notify = useNotify();

  useEffect(() => {
    fetch("/api/categories/get")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  async function adicionarCategoria(e: any) {
    e.preventDefault();

    const res = await fetch("/api/categories/add", {
      method: "POST",
      body: JSON.stringify({ tipo, nome: novaCategoria }),
    });

    const data = await res.json();

    if (res.ok) {
      setCategories(data.categories);
      setNovaCategoria("");
      notify("Categoria adicionada!", "success");
    } else {
      notify(data.error, "error");
    }
  }

  async function apagarCategoria(nome: string) {
    const res = await fetch("/api/categories/delete", {
      method: "POST",
      body: JSON.stringify({ tipo, nome }),
    });

    const data = await res.json();

    if (res.ok) {
      setCategories(data.categories);
      notify("Categoria removida!", "info");
    } else {
      notify(data.error, "error");
    }
  }

  if (!categories) return <p className="text-white">A carregar...</p>;

  return (
    <div className="text-white fade-in">
      <h1 className="text-4xl font-bold mb-6">Categorias Personalizadas</h1>

      {/* Formulário */}
      <form onSubmit={adicionarCategoria} className="glass p-6 rounded-xl mb-10 w-1/2">
        <label className="block mb-4">
          <span className="opacity-80">Tipo</span>
          <select
            className="input mt-1 w-full"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
          >
            <option value="despesas">Despesas</option>
            <option value="ganhos">Ganhos</option>
          </select>
        </label>

        <label className="block mb-4">
          <span className="opacity-80">Nova Categoria</span>
          <input
            type="text"
            className="input mt-1 w-full"
            value={novaCategoria}
            onChange={(e) => setNovaCategoria(e.target.value)}
            required
          />
        </label>

        <button className="btn btn-primary w-full mt-4">
          Adicionar Categoria
        </button>
      </form>

      {/* Listas */}
      <div className="grid grid-cols-2 gap-6">

        {/* Despesas */}
        <div className="glass p-6 rounded-xl">
          <h2 className="text-2xl mb-4">Categorias de Despesas</h2>

          <ul className="space-y-3">
            {categories.despesas.map((c: string) => (
              <li key={c} className="glass p-3 rounded flex justify-between">
                <span>{c}</span>
                <button
                  onClick={() => apagarCategoria(c)}
                  className="btn btn-danger px-3 py-1"
                >
                  Apagar
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Ganhos */}
        <div className="glass p-6 rounded-xl">
          <h2 className="text-2xl mb-4">Categorias de Ganhos</h2>

          <ul className="space-y-3">
            {categories.ganhos.map((c: string) => (
              <li key={c} className="glass p-3 rounded flex justify-between">
                <span>{c}</span>
                <button
                  onClick={() => apagarCategoria(c)}
                  className="btn btn-danger px-3 py-1"
                >
                  Apagar
                </button>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}
