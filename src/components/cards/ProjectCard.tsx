import { Workflow } from "lucide-react";
import CardSpotlight from "@/components/CardSpotlight";

interface ProjectCardProps {
  variant?: "featured" | "simple";
  title: string;
  description: string;
  tag?: string;
}

export default function ProjectCard({
  variant = "featured",
  title,
  description,
  tag,
}: ProjectCardProps) {
  if (variant === "simple") {
    return (
      <CardSpotlight className="group col-span-1 md:col-span-2 row-span-1 bg-neutral-900/40 border border-white/10 rounded-3xl hover:border-white/20 transition-colors duration-500">
        <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-white/5 rounded-lg backdrop-blur-md border border-white/10">
              <Workflow className="w-5 h-5 text-white" strokeWidth={1.5} />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium text-white tracking-tight">
              {title}
            </h3>
            <p className="text-xs text-neutral-400 mt-1">{description}</p>
          </div>
        </div>
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:linear-gradient(to_bottom,black_40%,transparent_100%)]"></div>
      </CardSpotlight>
    );
  }

  return (
    <CardSpotlight className="group col-span-1 md:col-span-2 row-span-1 bg-neutral-900/40 border border-white/10 rounded-3xl hover:border-white/20 transition-colors duration-500 flex items-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/20 via-neutral-900/0 to-neutral-900/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="w-1/2 p-6 flex flex-col justify-center relative z-10">
        {tag && (
          <div className="text-[10px] text-blue-400 font-medium tracking-wider uppercase mb-1">
            {tag}
          </div>
        )}
        <h3 className="text-lg font-medium text-white tracking-tight mb-2">
          {title}
        </h3>
        <p className="text-xs text-neutral-400 line-clamp-2">{description}</p>
      </div>
      <div className="w-1/2 h-full relative">
        {/* Abstract representation of UI */}
        <div className="absolute top-4 left-4 w-full h-full bg-neutral-950 border border-neutral-800 rounded-tl-xl p-3 shadow-2xl transition-transform group-hover:-translate-x-1 group-hover:translate-y-1">
          <div className="flex gap-1.5 mb-3">
            <div className="w-2 h-2 rounded-full bg-neutral-800"></div>
            <div className="w-2 h-2 rounded-full bg-neutral-800"></div>
          </div>
          <div className="space-y-2">
            <div className="h-16 bg-neutral-900 rounded border border-neutral-800/50 w-full"></div>
            <div className="flex gap-2">
              <div className="h-8 bg-neutral-900 rounded border border-neutral-800/50 w-1/2"></div>
              <div className="h-8 bg-neutral-900 rounded border border-neutral-800/50 w-1/2"></div>
            </div>
          </div>
        </div>
      </div>
    </CardSpotlight>
  );
}
