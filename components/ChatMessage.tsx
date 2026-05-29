interface ChatMessageProps {
  sender: "user" | "ai";
  text: string;
}

export default function ChatMessage({ sender, text }: ChatMessageProps) {
  const isUser = sender === "user";

  return (
    <div
      className={`p-4 rounded-xl max-w-xl ${isUser
          ? "bg-white/20 self-end text-white"
          : "bg-white/10 border border-white/20 text-white"
        }`}
    >
      {text}
    </div>
  );
}
