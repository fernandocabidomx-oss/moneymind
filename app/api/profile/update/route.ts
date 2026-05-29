import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const { userId, nome, email, password } = await req.json();

  const filePath = path.join(process.cwd(), "data", "users.json");
  const users = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const user = users.find((u: any) => u.id === userId);

  if (!user) {
    return NextResponse.json({ error: "Utilizador não encontrado" }, { status: 404 });
  }

  if (nome) user.nome = nome;
  if (email) user.email = email;
  if (password) user.password = password;

  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

  return NextResponse.json({ success: true, user });
}
