import CardSpotlight from "@/components/CardSpotlight";

interface StatsCardProps {
  value: string;
  label: string;
}

export default function StatsCard({ value, label }: StatsCardProps) {
  return (
    <CardSpotlight className="group col-span-1 bg-neutral-900/40 border border-white/10 rounded-3xl p-6 flex flex-col justify-center items-center hover:border-white/20 transition-colors duration-500 text-center">
      <div className="text-4xl font-medium text-white tracking-tighter mb-1">
        {value}
      </div>
      <div className="text-xs text-neutral-500 uppercase tracking-wide">
        {label}
      </div>
    </CardSpotlight>
  );
}
