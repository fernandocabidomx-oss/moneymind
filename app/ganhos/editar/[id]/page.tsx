// /app/ganhos/editar/[id]/page.tsx

import { getGanhos, updateGanho } from "@/lib/ganhos";

export default function EditarGanho({ params }) {
  const ganhos = getGanhos();
  const ganho = ganhos.find((g) => g.id == params.id);

  async function atualizar(formData) {
    "use server";

    const atualizado = {
      origem: formData.get("origem"),
      valor: Number(formData.get("valor")),
      data: formData.get("data"),
    };

    updateGanho(params.id, atualizado);
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Editar Ganho</h1>

      <form action={atualizar} className="space-y-4">
        <input
          name="origem"
          defaultValue={ganho.origem}
          className="border p-2 w-full"
          required
        />

        <input
          name="valor"
          type="number"
          defaultValue={ganho.valor}
          className="border p-2 w-full"
          required
        />

        <input
          name="data"
          type="date"
          defaultValue={ganho.data}
          className="border p-2 w-full"
          required
        />

        <button className="px-4 py-2 bg-blue-600 text-white rounded">
          Guardar
        </button>
      </form>
    </div>
  );
}
