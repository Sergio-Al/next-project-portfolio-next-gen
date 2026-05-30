"use client";

import { Moon, Sun } from "lucide-react";
import CardSpotlight from "@/components/CardSpotlight";
import { useTheme } from "@/context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <CardSpotlight
      className="group col-span-1 theme-card border rounded-3xl flex items-center justify-center transition-colors duration-500 cursor-pointer"
      onClick={toggleTheme}
    >
      <div className="relative w-16 h-8 bg-[var(--card-bg)] rounded-full border border-[var(--card-border)] flex items-center px-1 transition-colors hover:opacity-80">
        <div
          className={`w-6 h-6 bg-[var(--text-primary)] rounded-full shadow-md transform transition-transform duration-300 ${
            isDark ? "translate-x-8" : "translate-x-0"
          }`}
        />
        <Moon
          className={`w-3.5 h-3.5 absolute left-2 transition-colors duration-300 ${
            isDark ? "text-[var(--text-muted)]" : "text-blue-500"
          }`}
        />
        <Sun
          className={`w-3.5 h-3.5 absolute right-2 transition-opacity duration-300 ${
            isDark ? "opacity-0 text-[var(--text-muted)]" : "opacity-100 text-yellow-500"
          }`}
        />
      </div>
      <span className="sr-only">Toggle theme</span>
    </CardSpotlight>
  );
}
