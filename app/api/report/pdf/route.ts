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

  const { ganhos, despesas, goals, saldo } = userFinance;

  const html = `
    <html>
      <head>
        <style>
          body { font-family: Arial; padding: 20px; }
          h1 { color: #4b0082; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #ccc; padding: 8px; }
          th { background: #eee; }
        </style>
      </head>
      <body>
        <h1>Relatório Financeiro</h1>
        <p><strong>Saldo:</strong> €${saldo}</p>

        <h2>Despesas</h2>
        <table>
          <tr><th>Descrição</th><th>Valor</th><th>Categoria</th><th>Data</th></tr>
          ${despesas
      .map(
        (d: any) =>
          `<tr><td>${d.descricao}</td><td>€${d.valor}</td><td>${d.categoria}</td><td>${d.data}</td></tr>`
      )
      .join("")}
        </table>

        <h2>Ganhos</h2>
        <table>
          <tr><th>Descrição</th><th>Valor</th><th>Categoria</th><th>Data</th></tr>
          ${ganhos
      .map(
        (g: any) =>
          `<tr><td>${g.descricao}</td><td>€${g.valor}</td><td>${g.categoria}</td><td>${g.data}</td></tr>`
      )
      .join("")}
        </table>

        <h2>Metas</h2>
        <table>
          <tr><th>Título</th><th>Progresso</th></tr>
          ${goals
      .map(
        (g: any) =>
          `<tr><td>${g.titulo}</td><td>${g.atual} / ${g.objetivo}</td></tr>`
      )
      .join("")}
        </table>
      </body>
    </html>
  `;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html",
    },
  });
}
