// /app/protected/page.tsx

import { getSession } from "@/lib/auth";

export default function ProtectedPage() {
  const user = getSession();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Área Protegida</h1>
      <p>Bem-vindo, {user?.nome}!</p>
    </div>
  );
}
