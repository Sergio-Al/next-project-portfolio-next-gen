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
    <CardSpotlight className="group col-span-1 bg-neutral-900/40 border border-white/10 rounded-3xl p-6 flex flex-col justify-center hover:border-white/20 transition-colors duration-500">
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 to-transparent"></div>
      <h3 className="text-sm font-medium text-white mb-4 relative z-10">
        Stack
      </h3>
      <div className="flex flex-wrap gap-3 relative z-10">
        {icons.map(({ Icon, label }) => (
          <div
            key={label}
            className="p-2 bg-neutral-800/50 rounded-md border border-white/5 hover:bg-neutral-800 transition-colors"
          >
            <Icon className="w-5 h-5 text-white" strokeWidth={1.5} />
          </div>
        ))}
      </div>
    </CardSpotlight>
  );
}
