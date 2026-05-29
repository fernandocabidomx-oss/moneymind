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
    return NextResponse.json({
      insights: ["Nenhum dado financeiro encontrado para gerar insights."]
    });
  }

  const { ganhos, despesas, saldo, goals } = userFinance;

  const totalGanhos = ganhos.reduce((a: number, g: any) => a + g.valor, 0);
  const totalDespesas = despesas.reduce((a: number, d: any) => a + d.valor, 0);

  const insights: string[] = [];

  // Insight 1 — Gastos elevados
  if (totalDespesas > totalGanhos * 0.7) {
    insights.push("As suas despesas representam mais de 70% dos seus ganhos. Considere rever gastos mensais.");
  }

  // Insight 2 — Saldo baixo
  if (saldo < 0) {
    insights.push("O seu saldo está negativo. É recomendável reduzir despesas ou aumentar fontes de rendimento.");
  } else if (saldo < totalGanhos * 0.1) {
    insights.push("O seu saldo está baixo em relação aos seus ganhos. Considere poupar uma percentagem fixa mensal.");
  }

  // Insight 3 — Categoria mais cara
  if (despesas.length > 0) {
    const categorias: any = {};
    despesas.forEach((d: any) => {
      categorias[d.categoria] = (categorias[d.categoria] || 0) + d.valor;
    });

    const categoriaMaisCara = Object.entries(categorias).sort((a: any, b: any) => b[1] - a[1])[0];
    insights.push(`A categoria onde mais gasta é "${categoriaMaisCara[0]}" (€${categoriaMaisCara[1]}).`);
  }

  // Insight 4 — Metas atrasadas
  if (goals && goals.length > 0) {
    goals.forEach((g: any) => {
      if (g.atual < g.objetivo * 0.3) {
        insights.push(`A meta "${g.titulo}" está abaixo de 30% do progresso. Considere aumentar o valor mensal destinado a ela.`);
      }
    });
  }

  // Insight 5 — Sugestão de poupança
  if (totalGanhos > 0) {
    const recomendacao = Math.round(totalGanhos * 0.15);
    insights.push(`Recomendação: poupar pelo menos €${recomendacao} por mês para melhorar a estabilidade financeira.`);
  }

  return NextResponse.json({ insights });
}
