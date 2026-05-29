import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const { tipo, nome } = await req.json();

  const filePath = path.join(process.cwd(), "data", "categories.json");
  const categories = JSON.parse(fs.readFileSync(filePath, "utf8"));

  if (!categories[tipo]) {
    return NextResponse.json({ error: "Tipo inválido" }, { status: 400 });
  }

  if (categories[tipo].includes(nome)) {
    return NextResponse.json({ error: "Categoria já existe" }, { status: 400 });
  }

  categories[tipo].push(nome);

  fs.writeFileSync(filePath, JSON.stringify(categories, null, 2));

  return NextResponse.json({ success: true, categories });
}
