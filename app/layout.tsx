// /app/layout.tsx

import "./globals.css";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { NotificationProvider } from "@/context/NotificationContext";
import NotificationProviderUI from "@/components/NotificationProvider";

export default function RootLayout({ children }) {
  return (
    <html lang="pt">
      <body className="flex">
        <NotificationProvider>
          <NotificationProviderUI />

          <Sidebar />

          <div className="flex-1">
            <Navbar />
            <main className="p-6">{children}</main>
          </div>
        </NotificationProvider>
      </body>
    </html>
  );
}
