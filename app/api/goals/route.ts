import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const { userId, titulo, objetivo, atual } = await req.json();

  const filePath = path.join(process.cwd(), "data", "finance.json");
  const finance = JSON.parse(fs.readFileSync(filePath, "utf8"));

  let userFinance = finance.find((f: any) => f.userId === userId);

  if (!userFinance) {
    userFinance = {
      userId,
      ganhos: [],
      despesas: [],
      goals: [],
      saldo: 0
    };
    finance.push(userFinance);
  }

  const novaMeta = {
    id: Date.now(),
    titulo,
    objetivo,
    atual,
    criadoEm: new Date().toISOString()
  };

  if (!userFinance.goals) userFinance.goals = [];
  userFinance.goals.push(novaMeta);

  fs.writeFileSync(filePath, JSON.stringify(finance, null, 2));

  return NextResponse.json({ success: true, goal: novaMeta });
}
