import { Code2, Database, Cpu, Layers, Globe } from "lucide-react";
import CardSpotlight from "@/components/CardSpotlight";

export default function TechStackCard() {
  const icons = [
    { Icon: Code2, label: "Code" },
    { Icon: Database, label: "Database" },
    { Icon: Cpu, label: "CPU" },
    { Icon: Layers, label: "Layers" },
    { Icon: Globe, label: "Globe" },
  ];

  return (
    <CardSpotlight className="group col-span-1 theme-card border rounded-3xl p-6 flex flex-col justify-center transition-colors duration-300">
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] to-transparent"></div>
      <h3 className="text-sm font-medium text-[var(--text-primary)] mb-4 relative z-10 transition-colors duration-300">
        Stack
      </h3>
      <div className="flex flex-wrap gap-3 relative z-10">
        {icons.map(({ Icon, label }) => (
          <div
            key={label}
            className="p-2 bg-[var(--card-bg)] rounded-md border border-[var(--card-border)] hover:border-[var(--card-border-hover)] transition-colors duration-300"
          >
            <Icon className="w-5 h-5 text-[var(--text-primary)]" strokeWidth={1.5} />
          </div>
        ))}
      </div>
    </CardSpotlight>
  );
}
