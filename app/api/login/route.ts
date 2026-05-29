import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const filePath = path.join(process.cwd(), "data", "users.json");

export async function POST(req: Request) {
  const body = await req.json();
  const { email, password } = body;

  const data = fs.readFileSync(filePath, "utf-8");
  const users = JSON.parse(data);

  const user = users.find((u: any) => u.email === email && u.password === password);

  if (!user) {
    return NextResponse.json({ error: "Credenciais inválidas" }, { status: 401 });
  }

  return NextResponse.json({
    success: true,
    user: {
      id: user.id,
      email: user.email
    }
  });
}
