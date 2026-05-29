// /app/despesas/editar/[id]/page.tsx

import { getDespesas, updateDespesa } from "@/lib/despesas";

export default function EditarDespesa({ params }) {
  const despesas = getDespesas();
  const despesa = despesas.find((d) => d.id == params.id);

  async function atualizar(formData) {
    "use server";

    const atualizada = {
      categoria: formData.get("categoria"),
      valor: Number(formData.get("valor")),
      data: formData.get("data"),
    };

    updateDespesa(params.id, atualizada);
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Editar Despesa</h1>

      <form action={atualizar} className="space-y-4">
        <input
          name="categoria"
          defaultValue={despesa.categoria}
          className="border p-2 w-full"
          required
        />

        <input
          name="valor"
          type="number"
          defaultValue={despesa.valor}
          className="border p-2 w-full"
          required
        />

        <input
          name="data"
          type="date"
          defaultValue={despesa.data}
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
