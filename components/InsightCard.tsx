import { Lightbulb } from "lucide-react";

interface InsightCardProps {
  title: string;
  description: string;
}

export default function InsightCard({ title, description }: InsightCardProps) {
  return (
    <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20 flex gap-4">
      <Lightbulb size={32} className="text-yellow-300" />

      <div>
        <h2 className="text-xl font-bold text-white">{title}</h2>
        <p className="text-white/70 mt-2">{description}</p>
      </div>
    </div>
  );
}
