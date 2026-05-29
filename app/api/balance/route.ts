import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const filePath = path.join(process.cwd(), "data", "balance.json");

// GET → devolve saldo e rendimento
export async function GET() {
  const data = fs.readFileSync(filePath, "utf-8");
  return NextResponse.json(JSON.parse(data));
}

// PUT → atualizar saldo ou rendimento
export async function PUT(req: Request) {
  const body = await req.json();

  const data = fs.readFileSync(filePath, "utf-8");
  const balanceData = JSON.parse(data);

  if (body.balance !== undefined) balanceData.balance = body.balance;
  if (body.income !== undefined) balanceData.income = body.income;

  fs.writeFileSync(filePath, JSON.stringify(balanceData, null, 2));

  return NextResponse.json(balanceData);
}
