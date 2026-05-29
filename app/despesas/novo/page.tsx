// /app/despesas/novo/page.tsx

import { addDespesa } from "@/lib/despesas";

export default function NovaDespesaPage() {
  async function criar(formData) {
    "use server";

    const nova = {
      categoria: formData.get("categoria"),
      valor: Number(formData.get("valor")),
      data: formData.get("data"),
    };

    addDespesa(nova);
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Nova Despesa</h1>

      <form action={criar} className="space-y-4">
        <input
          name="categoria"
          placeholder="Categoria"
          className="border p-2 w-full"
          required
        />

        <input
          name="valor"
          type="number"
          placeholder="Valor"
          className="border p-2 w-full"
          required
        />

        <input
          name="data"
          type="date"
          className="border p-2 w-full"
          required
        />

        <button className="px-4 py-2 bg-green-600 text-white rounded">
          Criar
        </button>
      </form>
    </div>
  );
}
