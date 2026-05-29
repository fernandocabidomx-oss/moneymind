// /app/ganhos/novo/page.tsx

import { addGanho } from "@/lib/ganhos";

export default function NovoGanhoPage() {
  async function criar(formData) {
    "use server";

    const novo = {
      origem: formData.get("origem"),
      valor: Number(formData.get("valor")),
      data: formData.get("data"),
    };

    addGanho(novo);
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Novo Ganho</h1>

      <form action={criar} className="space-y-4">
        <input
          name="origem"
          placeholder="Origem"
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
