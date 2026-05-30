import CardSpotlight from "@/components/CardSpotlight";

interface StatsCardProps {
  value: string;
  label: string;
}

export default function StatsCard({ value, label }: StatsCardProps) {
  return (
    <CardSpotlight className="group col-span-1 theme-card border rounded-3xl p-6 flex flex-col justify-center items-center transition-colors duration-300 text-center">
      <div className="text-4xl font-medium text-[var(--text-primary)] tracking-tighter mb-1 transition-colors duration-300">
        {value}
      </div>
      <div className="text-xs text-[var(--text-muted)] uppercase tracking-wide transition-colors duration-300">
        {label}
      </div>
    </CardSpotlight>
  );
}
