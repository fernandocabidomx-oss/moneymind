import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const filePath = path.join(process.cwd(), "data", "users.json");

export async function POST(req: Request) {
  const body = await req.json();
  const { email, password } = body;

  // Ler utilizadores existentes
  const data = fs.readFileSync(filePath, "utf-8");
  const users = JSON.parse(data);

  // Verificar se já existe
  const exists = users.find((u: any) => u.email === email);

  if (exists) {
    return NextResponse.json(
      { error: "Email já registado" },
      { status: 400 }
    );
  }

  // Criar novo utilizador
  const newUser = {
    id: Date.now(),
    email,
    password
  };

  users.push(newUser);

  // Guardar no ficheiro
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

  return NextResponse.json({ success: true });
}
