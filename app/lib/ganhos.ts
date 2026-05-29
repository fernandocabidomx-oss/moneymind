// /lib/ganhos.ts

import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "ganhos.json");

export function getGanhos() {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

export function addGanho(novo) {
  const ganhos = getGanhos();
  novo.id = Date.now();
  ganhos.push(novo);
  fs.writeFileSync(filePath, JSON.stringify(ganhos, null, 2));
}

export function updateGanho(id, atualizado) {
  const ganhos = getGanhos();
  const index = ganhos.findIndex((g) => g.id == id);
  if (index === -1) return;

  ganhos[index] = { id, ...atualizado };
  fs.writeFileSync(filePath, JSON.stringify(ganhos, null, 2));
}

export function deleteGanho(id) {
  const ganhos = getGanhos();
  const filtrados = ganhos.filter((g) => g.id != id);
  fs.writeFileSync(filePath, JSON.stringify(filtrados, null, 2));
}
