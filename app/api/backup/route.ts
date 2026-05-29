import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const { userId } = await req.json();

  const usersPath = path.join(process.cwd(), "data", "users.json");
  const financePath = path.join(process.cwd(), "data", "finance.json");
  const categoriesPath = path.join(process.cwd(), "data", "categories.json");
  const alertsPath = path.join(process.cwd(), "data", "alerts.json");

  const users = JSON.parse(fs.readFileSync(usersPath, "utf8"));
  const finance = JSON.parse(fs.readFileSync(financePath, "utf8"));
  const categories = JSON.parse(fs.readFileSync(categoriesPath, "utf8"));
  const alerts = JSON.parse(fs.readFileSync(alertsPath, "utf8"));

  const user = users.find((u: any) => u.id === userId);
  if (!user) {
    return NextResponse.json({ error: "Utilizador não encontrado" }, { status: 404 });
  }

  const despesas = finance.despesas.filter((d: any) => d.userId === userId);
  const ganhos = finance.ganhos.filter((g: any) => g.userId === userId);
  const metas = finance.metas.filter((m: any) => m.userId === userId);
  const userAlerts = alerts.filter((a: any) => a.userId === userId);

  const backup = {
    user,
    despesas,
    ganhos,
    metas,
    categorias: categories,
    alertas: userAlerts,
    exportadoEm: new Date().toISOString(),
  };

  return new NextResponse(JSON.stringify(backup, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="backup_moneymind_user${userId}.json"`,
    },
  });
}
