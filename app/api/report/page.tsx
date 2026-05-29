"use client";

import { useEffect, useState } from "react";
import { useNotify } from "@/components/Notifications";

export default function ReportsPage() {
  const [user, setUser] = useState<any>(null);
  const notify = useNotify();

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (u) setUser(JSON.parse(u));
  }, []);

  function exportCSV() {
    fetch("/api/report/csv", {
      method: "POST",
      body: JSON.stringify({ userId: user.id }),
    })
      .then((res) => res.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "relatorio.csv";
        a.click();
        notify("CSV exportado!", "success");
      });
  }

  function exportPDF() {
    fetch("/api/report/pdf", {
      method: "POST",
      body: JSON.stringify({ userId: user.id }),
    })
      .then((res) => res.text())
      .then((html) => {
        const newWindow = window.open();
        newWindow.document.write(html);
        newWindow.document.close();
        notify("PDF gerado! Use CTRL+P para guardar.", "info");
      });
  }

  return (
    <div className="text-white">
      <h1 className="text-4xl font-bold mb-6">Relatórios</h1>

      <div className="bg-white/10 p-6 rounded-xl space-y-6">
        <button
          onClick={exportCSV}
          className="bg-blue-600 p-3 rounded w-full"
        >
          Exportar CSV
        </button>

        <button
          onClick={exportPDF}
          className="bg-purple-600 p-3 rounded w-full"
        >
          Gerar PDF
        </button>
      </div>
    </div>
  );
}
