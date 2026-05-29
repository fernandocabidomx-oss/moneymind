import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const { userId, id, atual } = await req.json();

  const filePath = path.join(process.cwd(), "data", "finance.json");
  const finance = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const userFinance = finance.find((f: any) => f.userId === userId);

  if (!userFinance || !userFinance.goals) {
    return NextResponse.json({ error: "Meta não encontrada" }, { status: 404 });
  }

  const goal = userFinance.goals.find((g: any) => g.id === id);
  if (!goal) {
    return NextResponse.json({ error: "Meta não encontrada" }, { status: 404 });
  }

  goal.atual = atual;

  fs.writeFileSync(filePath, JSON.stringify(finance, null, 2));

  return NextResponse.json({ success: true });
}
