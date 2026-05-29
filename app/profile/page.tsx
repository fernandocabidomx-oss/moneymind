"use client";

import { useEffect, useState } from "react";
import { useNotify } from "@/components/Notifications";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatar, setAvatar] = useState("");

  const notify = useNotify();

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (u) {
      const parsed = JSON.parse(u);
      setUser(parsed);
      setNome(parsed.nome);
      setEmail(parsed.email);
      setAvatar(parsed.avatar || "");
    }
  }, []);

  async function atualizarPerfil(e: any) {
    e.preventDefault();

    const res = await fetch("/api/profile/update", {
      method: "POST",
      body: JSON.stringify({
        userId: user.id,
        nome,
        email,
        password: password || undefined,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("user", JSON.stringify(data.user));
      notify("Perfil atualizado com sucesso!", "success");
      setPassword("");
    } else {
      notify("Erro ao atualizar perfil", "error");
    }
  }

  async function uploadAvatar(e: any) {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("userId", user.id);

    const res = await fetch("/api/profile/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (res.ok) {
      setAvatar(data.avatar);
      const updatedUser = { ...user, avatar: data.avatar };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      notify("Foto de perfil atualizada!", "success");
    } else {
      notify("Erro ao enviar imagem", "error");
    }
  }

  if (!user) return <p className="text-white">A carregar...</p>;

  return (
    <div className="text-white fade-in">
      <h1 className="text-4xl font-bold mb-6">Perfil do Utilizador</h1>

      <div className="glass p-6 rounded-xl w-1/2 mb-10">
        <div className="flex items-center gap-6 mb-6">
          <img
            src={avatar || "/default-avatar.png"}
            alt="Avatar"
            className="w-24 h-24 rounded-full object-cover border border-white/20"
          />

          <label className="btn btn-primary cursor-pointer">
            Alterar Foto
            <input type="file" className="hidden" onChange={uploadAvatar} />
          </label>
        </div>

        <form onSubmit={atualizarPerfil}>
          <label className="block mb-4">
            <span className="opacity-80">Nome</span>
            <input
              type="text"
              className="input mt-1 w-full"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </label>

          <label className="block mb-4">
            <span className="opacity-80">Email</span>
            <input
              type="email"
              className="input mt-1 w-full"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="block mb-4">
            <span className="opacity-80">Nova Password (opcional)</span>
            <input
              type="password"
              className="input mt-1 w-full"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Deixar vazio para não alterar"
            />
          </label>

          <button className="btn btn-primary w-full mt-4">
            Guardar Alterações
          </button>
        </form>
      </div>
    </div>
  );
}
