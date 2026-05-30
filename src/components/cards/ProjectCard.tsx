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
      <CardSpotlight className="group col-span-1 md:col-span-2 row-span-1 theme-card border rounded-3xl transition-colors duration-300">
        <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-[var(--card-bg)] rounded-lg backdrop-blur-md border border-[var(--card-border)]">
              <Workflow className="w-5 h-5 text-[var(--text-primary)]" strokeWidth={1.5} />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium text-[var(--text-primary)] tracking-tight transition-colors duration-300">
              {title}
            </h3>
            <p className="text-xs text-[var(--text-muted)] mt-1 transition-colors duration-300">{description}</p>
          </div>
        </div>
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(var(--grid-color)_1px,transparent_1px),linear-gradient(90deg,var(--grid-color)_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:linear-gradient(to_bottom,black_40%,transparent_100%)]"></div>
      </CardSpotlight>
    );
  }

  return (
    <CardSpotlight className="group col-span-1 md:col-span-2 row-span-1 theme-card border rounded-3xl transition-colors duration-300 flex items-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="w-1/2 p-6 flex flex-col justify-center relative z-10">
        {tag && (
          <div className="text-[10px] text-blue-400 font-medium tracking-wider uppercase mb-1">
            {tag}
          </div>
        )}
        <h3 className="text-lg font-medium text-[var(--text-primary)] tracking-tight mb-2 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-xs text-[var(--text-muted)] line-clamp-2 transition-colors duration-300">{description}</p>
      </div>
      <div className="w-1/2 h-full relative">
        {/* Abstract representation of UI */}
        <div className="absolute top-4 left-4 w-full h-full bg-[var(--background)] border border-[var(--card-border)] rounded-tl-xl p-3 shadow-2xl transition-all duration-300 group-hover:-translate-x-1 group-hover:translate-y-1">
          <div className="flex gap-1.5 mb-3">
            <div className="w-2 h-2 rounded-full bg-[var(--card-border)]"></div>
            <div className="w-2 h-2 rounded-full bg-[var(--card-border)]"></div>
          </div>
          <div className="space-y-2">
            <div className="h-16 bg-[var(--card-bg)] rounded border border-[var(--card-border)] w-full"></div>
            <div className="flex gap-2">
              <div className="h-8 bg-[var(--card-bg)] rounded border border-[var(--card-border)] w-1/2"></div>
              <div className="h-8 bg-[var(--card-bg)] rounded border border-[var(--card-border)] w-1/2"></div>
            </div>
          </div>
        </div>
      </div>
    </CardSpotlight>
  );
}
