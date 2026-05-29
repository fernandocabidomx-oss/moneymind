import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const { userId } = await req.json();

  const filePath = path.join(process.cwd(), "data", "finance.json");
  const finance = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const userFinance = finance.find((f: any) => f.userId === userId);

  if (!userFinance) {
    return NextResponse.json({ error: "Utilizador não encontrado" }, { status: 404 });
  }

  const { ganhos, despesas, goals } = userFinance;

  let csv = "Tipo,Descrição,Valor,Categoria,Data\n";

  despesas.forEach((d: any) => {
    csv += `Despesa,${d.descricao},${d.valor},${d.categoria},${d.data}\n`;
  });

  ganhos.forEach((g: any) => {
    csv += `Ganho,${g.descricao},${g.valor},${g.categoria},${g.data}\n`;
  });

  goals.forEach((g: any) => {
    csv += `Meta,${g.titulo},${g.atual}/${g.objetivo},Meta,,\n`;
  });

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": "attachment; filename=relatorio.csv",
    },
  });
}
