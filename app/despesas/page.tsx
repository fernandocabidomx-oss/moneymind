// /app/despesas/page.tsx

import { getDespesas, deleteDespesa } from "@/lib/despesas";
import Link from "next/link";

export default function DespesasPage() {
  const despesas = getDespesas();

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Despesas</h1>

      <Link
        href="/despesas/novo"
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Nova Despesa
      </Link>

      <div className="space-y-4">
        {despesas.map((d) => (
          <div
            key={d.id}
            className="p-4 bg-white rounded shadow flex flex-col md:flex-row justify-between gap-4"
          >
            <div>
              <p><strong>Categoria:</strong> {d.categoria}</p>
              <p><strong>Valor:</strong> {d.valor}€</p>
              <p><strong>Data:</strong> {d.data}</p>
            </div>

            <div className="flex gap-3">
              <Link
                href={`/despesas/editar/${d.id}`}
                className="px-3 py-1 bg-yellow-500 text-white rounded"
              >
                Editar
              </Link>

              <form action={async () => deleteDespesa(d.id)}>
                <button className="px-3 py-1 bg-red-600 text-white rounded">
                  Apagar
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
