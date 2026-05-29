// /lib/despesas.ts

import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "despesas.json");

export function getDespesas() {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

export function addDespesa(nova) {
  const despesas = getDespesas();
  nova.id = Date.now();
  despesas.push(nova);
  fs.writeFileSync(filePath, JSON.stringify(despesas, null, 2));
}

export function updateDespesa(id, atualizada) {
  const despesas = getDespesas();
  const index = despesas.findIndex((d) => d.id == id);
  if (index === -1) return;

  despesas[index] = { id, ...atualizada };
  fs.writeFileSync(filePath, JSON.stringify(despesas, null, 2));
}

export function deleteDespesa(id) {
  const despesas = getDespesas();
  const filtradas = despesas.filter((d) => d.id != id);
  fs.writeFileSync(filePath, JSON.stringify(filtradas, null, 2));
}
