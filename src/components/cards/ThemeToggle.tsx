"use client";

import { Moon, Sun } from "lucide-react";
import CardSpotlight from "@/components/CardSpotlight";

export default function ThemeToggle() {
  return (
    <CardSpotlight className="group col-span-1 bg-neutral-900/40 border border-white/10 rounded-3xl flex items-center justify-center hover:border-white/20 transition-colors duration-500 cursor-pointer">
      <div className="relative w-16 h-8 bg-neutral-800 rounded-full border border-neutral-700 flex items-center px-1 transition-colors group-hover:bg-neutral-700">
        <div className="w-6 h-6 bg-white rounded-full shadow-md transform translate-x-8 transition-transform"></div>
        <Moon className="w-3.5 h-3.5 text-neutral-500 absolute left-2" />
        <Sun className="w-3.5 h-3.5 text-black absolute right-2 opacity-0" />
      </div>
    </CardSpotlight>
  );
}
