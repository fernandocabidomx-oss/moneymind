// /components/NotificationProvider.tsx

"use client";

import { useNotification } from "@/context/NotificationContext";
import Notification from "./Notification";

export default function NotificationProviderUI() {
  const { notifications } = useNotification();

  return (
    <div className="fixed top-4 right-4 space-y-3 z-50">
      {notifications.map((n) => (
        <Notification key={n.id} type={n.type} message={n.message} />
      ))}
    </div>
  );
}
