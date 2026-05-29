"use client";

import { useState } from "react";
import ChatMessage from "../../components/ChatMessage";

export default function AIPage() {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Olá! Sou o assistente MoneyMind. Como posso ajudar?" },
  ]);

  const [input, setInput] = useState("");

  function sendMessage() {
    if (!input.trim()) return;

    // Adiciona a mensagem do utilizador
    const newMessages = [...messages, { sender: "user", text: input }];

    setMessages(newMessages);

    // Resposta simulada da IA
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Esta é uma resposta automática. Em breve posso integrar IA real aqui!",
        },
      ]);
    }, 600);

    setInput("");
  }

  return (
    <div className="flex flex-col h-[80vh]">
      <h1 className="text-4xl font-bold mb-6">Assistente IA</h1>

      <div className="flex-1 flex flex-col gap-4 overflow-y-auto p-4 bg-white/5 rounded-xl border border-white/10">
        {messages.map((msg, i) => (
          <ChatMessage key={i} sender={msg.sender as any} text={msg.text} />
        ))}
      </div>

      <div className="mt-4 flex gap-3">
        <input
          className="flex-1 p-3 rounded-xl bg-white/10 border border-white/20 text-white outline-none"
          placeholder="Escreve a tua pergunta..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          onClick={sendMessage}
          className="px-6 bg-white/20 border border-white/30 rounded-xl text-white font-bold hover:bg-white/30 transition"
        >
          Enviar
        </button>
      </div>
    </div>
  );
}
