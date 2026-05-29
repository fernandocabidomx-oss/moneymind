// /app/ganhos/page.tsx

import { getGanhos, deleteGanho } from "@/lib/ganhos";
import Link from "next/link";

export default function GanhosPage() {
  const ganhos = getGanhos();

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Ganhos</h1>

      <Link
        href="/ganhos/novo"
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Novo Ganho
      </Link>

      <div className="space-y-4">
        {ganhos.map((g) => (
          <div
            key={g.id}
            className="p-4 bg-white rounded shadow flex flex-col md:flex-row justify-between gap-4"
          >
            <div>
              <p><strong>Origem:</strong> {g.origem}</p>
              <p><strong>Valor:</strong> {g.valor}€</p>
              <p><strong>Data:</strong> {g.data}</p>
            </div>

            <div className="flex gap-3">
              <Link
                href={`/ganhos/editar/${g.id}`}
                className="px-3 py-1 bg-yellow-500 text-white rounded"
              >
                Editar
              </Link>

              <form action={async () => deleteGanho(g.id)}>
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
