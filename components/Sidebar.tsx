// /components/Sidebar.tsx

"use client";

import Link from "next/link";
import { useState } from "react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Botão Mobile */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-blue-600 text-white px-3 py-2 rounded"
        onClick={() => setOpen(!open)}
      >
        Menu
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-full w-64 bg-white border-r border-gray-200 p-6 space-y-6 transform transition-transform duration-300 z-40
        ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        <h2 className="text-xl font-bold">Menu</h2>

        <nav className="flex flex-col gap-4">
          <Link href="/dashboard">📊 Dashboard</Link>
          <Link href="/despesas">💸 Despesas</Link>
          <Link href="/ganhos">💰 Ganhos</Link>
          <Link href="/perfil">👤 Perfil</Link>
        </nav>
      </aside>
    </>
  );
}
