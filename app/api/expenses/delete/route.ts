import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const { userId, id } = await req.json();

  const filePath = path.join(process.cwd(), "data", "finance.json");
  const finance = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const userFinance = finance.find((f: any) => f.userId === userId);

  if (!userFinance) {
    return NextResponse.json({ error: "Utilizador não encontrado" }, { status: 404 });
  }

  userFinance.despesas = userFinance.despesas.filter((d: any) => d.id !== id);

  userFinance.saldo =
    userFinance.ganhos.reduce((a: number, g: any) => a + g.valor, 0) -
    userFinance.despesas.reduce((a: number, d: any) => a + d.valor, 0);

  fs.writeFileSync(filePath, JSON.stringify(finance, null, 2));

  return NextResponse.json({ success: true });
}
