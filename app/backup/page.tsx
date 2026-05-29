"use client";

import { useEffect, useState } from "react";
import { useNotify } from "@/components/Notifications";

export default function BackupPage() {
  const [user, setUser] = useState<any>(null);
  const notify = useNotify();

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (u) setUser(JSON.parse(u));
  }, []);

  async function fazerBackup() {
    const res = await fetch("/api/backup", {
      method: "POST",
      body: JSON.stringify({ userId: user.id }),
    });

    if (!res.ok) {
      notify("Erro ao gerar backup", "error");
      return;
    }

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `backup_moneymind_user${user.id}.json`;
    a.click();

    notify("Backup descarregado com sucesso!", "success");
  }

  if (!user) return <p className="text-white">A carregar...</p>;

  return (
    <div className="text-white fade-in">
      <h1 className="text-4xl font-bold mb-6">Backup dos Dados</h1>

      <div className="glass p-6 rounded-xl w-1/2">
        <p className="mb-6 opacity-80">
          Faça download de todos os seus dados num único ficheiro JSON.
        </p>

        <button onClick={fazerBackup} className="btn btn-primary w-full">
          Descarregar Backup
        </button>
      </div>
    </div>
  );
}
