// /app/login/page.tsx

import { loginUser, saveSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default function LoginPage() {
  async function autenticar(formData) {
    "use server";

    const email = formData.get("email");
    const password = formData.get("password");

    const user = loginUser(email, password);

    if (!user) {
      return "Credenciais inválidas";
    }

    saveSession(user);
    redirect("/dashboard");
  }

  return (
    <div className="p-6 max-w-md mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Login</h1>

      <form action={autenticar} className="space-y-4">
        <input
          name="email"
          type="email"
          placeholder="Email"
          className="border p-2 w-full"
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="border p-2 w-full"
          required
        />

        <button className="px-4 py-2 bg-blue-600 text-white rounded">
          Entrar
        </button>
      </form>
    </div>
  );
}
