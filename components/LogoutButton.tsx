// /components/LogoutButton.tsx

"use client";

export default function LogoutButton() {
  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    window.location.href = "/login";
  }

  return (
    <button onClick={logout} className="px-3 py-1 bg-red-600 text-white rounded">
      Sair
    </button>
  );
}
