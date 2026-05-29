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
    return NextResponse.json({ alerts: [] });
  }

  const { ganhos, despesas, saldo, goals } = userFinance;

  const totalGanhos = ganhos.reduce((a: number, g: any) => a + g.valor, 0);
  const totalDespesas = despesas.reduce((a: number, d: any) => a + d.valor, 0);

  const alerts: string[] = [];

  // ALERTA 1 — saldo negativo
  if (saldo < 0) {
    alerts.push("⚠️ O seu saldo está negativo. Atenção aos gastos.");
  }

  // ALERTA 2 — despesas muito altas
  if (totalDespesas > totalGanhos * 0.8) {
    alerts.push("⚠️ As suas despesas ultrapassaram 80% dos seus ganhos.");
  }

  // ALERTA 3 — categoria mais cara
  if (despesas.length > 0) {
    const categorias: any = {};
    despesas.forEach((d: any) => {
      categorias[d.categoria] = (categorias[d.categoria] || 0) + d.valor;
    });

    const categoriaMaisCara = Object.entries(categorias).sort((a: any, b: any) => b[1] - a[1])[0];
    alerts.push(`📌 A categoria mais cara este mês é "${categoriaMaisCara[0]}".`);
  }

  // ALERTA 4 — metas atrasadas
  if (goals && goals.length > 0) {
    goals.forEach((g: any) => {
      const progresso = g.atual / g.objetivo;

      if (progresso < 0.2) {
        alerts.push(`📉 A meta "${g.titulo}" está abaixo de 20% do progresso.`);
      }
    });
  }

  // ALERTA 5 — recomendação de poupança
  if (totalGanhos > 0 && saldo < totalGanhos * 0.1) {
    alerts.push("💡 Sugestão: tente poupar pelo menos 10% dos seus ganhos mensais.");
  }

  return NextResponse.json({ alerts });
}
