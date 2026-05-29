"use client";

import { useEffect, useState } from "react";

export default function BalancePage() {
  const [balance, setBalance] = useState(0);
  const [income, setIncome] = useState(0);

  const [newBalance, setNewBalance] = useState("");
  const [newIncome, setNewIncome] = useState("");

  function loadBalance() {
    fetch("/api/balance")
      .then((res) => res.json())
      .then((data) => {
        setBalance(data.balance);
        setIncome(data.income);
      });
  }

  useEffect(() => {
    loadBalance();
  }, []);

  function updateBalance() {
    fetch("/api/balance", {
      method: "PUT",
      body: JSON.stringify({
        balance: Number(newBalance),
      }),
    }).then(() => {
      setNewBalance("");
      loadBalance();
    });
  }

  function updateIncome() {
    fetch("/api/balance", {
      method: "PUT",
      body: JSON.stringify({
        income: Number(newIncome),
      }),
    }).then(() => {
      setNewIncome("");
      loadBalance();
    });
  }

  return (
    <div className="space-y-10">
      <h1 className="text-4xl font-bold">Saldo e Rendimento</h1>

      <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20 space-y-6">

        <div>
          <p className="text-white/70">Saldo Atual</p>
          <h2 className="text-3xl font-bold text-white">€ {balance}</h2>

          <div className="flex gap-3 mt-3">
            <input
              className="flex-1 p-3 rounded-xl bg-white/10 border border-white/20 text-white outline-none"
              placeholder="Novo saldo (€)"
              type="number"
              value={newBalance}
              onChange={(e) => setNewBalance(e.target.value)}
            />

            <button
              onClick={updateBalance}
              className="px-6 bg-white/20 border border-white/30 rounded-xl text-white font-bold hover:bg-white/30 transition"
            >
              Atualizar
            </button>
          </div>
        </div>

        <div>
          <p className="text-white/70">Rendimento Mensal</p>
          <h2 className="text-3xl font-bold text-white">€ {income}</h2>

          <div className="flex gap-3 mt-3">
            <input
              className="flex-1 p-3 rounded-xl bg-white/10 border border-white/20 text-white outline-none"
              placeholder="Novo rendimento (€)"
              type="number"
              value={newIncome}
              onChange={(e) => setNewIncome(e.target.value)}
            />

            <button
              onClick={updateIncome}
              className="px-6 bg-white/20 border border-white/30 rounded-xl text-white font-bold hover:bg-white/30 transition"
            >
              Atualizar
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
