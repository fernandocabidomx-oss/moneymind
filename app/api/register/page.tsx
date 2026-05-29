"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function register() {
    fetch("/api/register", {
      method: "POST",
      body: JSON.stringify({ email, password })
    })
      .then(async (res) => {
        if (!res.ok) {
          const data = await res.json();
          setError(data.error);
          return;
        }

        router.push("/login");
      });
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen text-white">
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl border border-white/20 w-96 space-y-6">

        <h1 className="text-3xl font-bold text-center">Criar Conta</h1>

        {error && <p className="text-red-400 text-center">{error}</p>}

        <input
          className="w-full p-3 rounded-xl bg-white/10 border border-white/20 outline-none"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full p-3 rounded-xl bg-white/10 border border-white/20 outline-none"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={register}
          className="w-full p-3 bg-white/20 border border-white/30 rounded-xl font-bold hover:bg-white/30 transition"
        >
          Registar
        </button>

        <p className="text-center text-white/70">
          Já tens conta? <a href="/login" className="text-white underline">Entrar</a>
        </p>

      </div>
    </div>
  );
}
