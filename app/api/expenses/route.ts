import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const { userId, descricao, valor, categoria } = await req.json();

  const filePath = path.join(process.cwd(), "data", "finance.json");
  const finance = JSON.parse(fs.readFileSync(filePath, "utf8"));

  let userFinance = finance.find((f: any) => f.userId === userId);

  if (!userFinance) {
    userFinance = {
      userId,
      ganhos: [],
      despesas: [],
      saldo: 0
    };
    finance.push(userFinance);
  }

  const novaDespesa = {
    id: Date.now(),
    descricao,
    valor,
    categoria,
    data: new Date().toISOString()
  };

  userFinance.despesas.push(novaDespesa);

  userFinance.saldo =
    userFinance.ganhos.reduce((a: number, g: any) => a + g.valor, 0) -
    userFinance.despesas.reduce((a: number, d: any) => a + d.valor, 0);

  fs.writeFileSync(filePath, JSON.stringify(finance, null, 2));

  return NextResponse.json({ success: true, despesa: novaDespesa });
}
