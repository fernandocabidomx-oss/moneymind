// /lib/insights.ts

export function gerarInsights(finance) {
  const insights = [];

  const totalReceitas = finance.receitas?.reduce((acc, r) => acc + r.valor, 0) || 0;
  const totalDespesas = finance.despesas?.reduce((acc, d) => acc + d.valor, 0) || 0;
  const saldo = totalReceitas - totalDespesas;

  insights.push(`O total de receitas é ${totalReceitas}€.`);
  insights.push(`O total de despesas é ${totalDespesas}€.`);
  insights.push(`O saldo atual é ${saldo}€.`);

  if (saldo < 0) {
    insights.push("Atenção: estás a gastar mais do que ganhas.");
  } else {
    insights.push("Boa! Estás a manter um saldo positivo.");
  }

  return insights;
}
