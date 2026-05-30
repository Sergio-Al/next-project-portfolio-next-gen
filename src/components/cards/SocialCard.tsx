import { Twitter, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import CardSpotlight from "@/components/CardSpotlight";

interface SocialCardProps {
  platform?: string;
  username?: string;
  href?: string;
}

export default function SocialCard({
  platform = "Twitter",
  username = "@username",
  href = "https://twitter.com",
}: SocialCardProps) {
  return (
    <CardSpotlight className="group col-span-1">
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="relative h-full w-full theme-card border rounded-3xl p-6 flex flex-col justify-between transition-colors duration-300"
      >
      <div className="flex justify-between items-start">
        <Twitter className="w-6 h-6 text-[var(--text-primary)]" strokeWidth={1.5} />
        <ArrowUpRight
          className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors rotate-45 group-hover:rotate-0 transform duration-300"
          strokeWidth={1.5}
        />
      </div>
      <div>
        <div className="text-sm font-medium text-[var(--text-primary)] transition-colors duration-300">Follow Updates</div>
        <div className="text-xs text-[var(--text-muted)] transition-colors duration-300">{username}</div>
      </div>
      </Link>
    </CardSpotlight>
  );
}
