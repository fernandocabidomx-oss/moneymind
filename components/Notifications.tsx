// /components/Notification.tsx

"use client";

const colors = {
  success: "bg-green-600",
  error: "bg-red-600",
  warning: "bg-yellow-500",
  info: "bg-blue-600"
};

export default function Notification({ type, message }) {
  return (
    <div
      className={`px-4 py-2 text-white rounded shadow ${colors[type]} animate-slide-in`}
    >
      {message}
    </div>
  );
}
