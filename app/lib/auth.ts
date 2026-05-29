// /lib/auth.ts

import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "users.json");

export function getUsers() {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

export function loginUser(email, password) {
  const users = getUsers();
  const user = users.find(
    (u) => u.email === email && u.password === password
  );
  return user || null;
}

export function saveSession(user) {
  const sessionPath = path.join(process.cwd(), "data", "session.json");
  fs.writeFileSync(sessionPath, JSON.stringify(user, null, 2));
}

export function getSession() {
  const sessionPath = path.join(process.cwd(), "data", "session.json");
  if (!fs.existsSync(sessionPath)) return null;
  const data = fs.readFileSync(sessionPath, "utf-8");
  return JSON.parse(data);
}

export function logoutUser() {
  const sessionPath = path.join(process.cwd(), "data", "session.json");
  if (fs.existsSync(sessionPath)) fs.unlinkSync(sessionPath);
}
