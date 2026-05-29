// /components/Navbar.tsx

"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm border-b border-gray-200 p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">MoneyMind</h1>

      <div className="hidden md:flex gap-4">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/despesas">Despesas</Link>
        <Link href="/ganhos">Ganhos</Link>
        <Link href="/perfil">Perfil</Link>
      </div>
    </nav>
  );
}
