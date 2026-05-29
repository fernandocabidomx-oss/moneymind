// /app/dashboard/page.tsx

import LineChartFinance from "@/components/LineChartFinance";
import DonutCategories from "@/components/DonutCategories";
import InsightsAI from "@/components/InsightsAI";
import { gerarInsights } from "@/lib/insights";
import finance from "@/data/finance.json";

export default function DashboardPage() {
  const insights = gerarInsights(finance);

  return (
    <div className="space-y-6">
      <h1 className="title">Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card overflow-x-auto">
          <LineChartFinance data={finance} />
        </div>

        <div className="card overflow-x-auto">
          <DonutCategories data={finance.despesas} />
        </div>
      </div>

      <div className="card">
        <InsightsAI insights={insights} />
      </div>
    </div>
  );
}
