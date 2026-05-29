import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const { userId, ganhos, despesas } = await req.json();

  const filePath = path.join(process.cwd(), "data", "finance.json");
  const finance = JSON.parse(fs.readFileSync(filePath, "utf8"));

  let userFinance = finance.find((f: any) => f.userId === userId);

  const saldo =
    ganhos.reduce((acc: number, g: any) => acc + g.valor, 0) -
    despesas.reduce((acc: number, d: any) => acc + d.valor, 0);

  if (!userFinance) {
    finance.push({
      userId,
      ganhos,
      despesas,
      saldo
    });
  } else {
    userFinance.ganhos = ganhos;
    userFinance.despesas = despesas;
    userFinance.saldo = saldo;
  }

  fs.writeFileSync(filePath, JSON.stringify(finance, null, 2));

  return NextResponse.json({ success: true });
}
