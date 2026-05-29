export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get("file") as File;
  const userId = formData.get("userId") as string;

  if (!file) {
    return NextResponse.json({ error: "Nenhum ficheiro enviado" }, { status: 400 });
  }

  const bytes = await file.arrayBuffer();

  const uploadDir = path.join(process.cwd(), "public", "uploads");
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const filename = `user_${userId}_${Date.now()}.png`;
  const filepath = path.join(uploadDir, filename);

  // GRAVAR A IMAGEM
  fs.writeFileSync(filepath, Buffer.from(bytes));

  // Atualizar users.json
  const usersPath = path.join(process.cwd(), "data", "users.json");
  const users = JSON.parse(fs.readFileSync(usersPath, "utf8"));

  const user = users.find((u: any) => u.id === Number(userId));
  if (!user) {
    return NextResponse.json({ error: "Utilizador não encontrado" }, { status: 404 });
  }

  user.avatar = `/uploads/${filename}`;

  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

  return NextResponse.json({ success: true, avatar: user.avatar });
}
