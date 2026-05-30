"use client";

import { useEffect, useState, useContext } from "react";
import { createContext } from "react";

// Import the context directly to avoid the throwing hook
const ThemeContext = createContext<{ theme: "dark" | "light" } | undefined>(undefined);

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    // Check theme from document class
    const checkTheme = () => {
      const isLight = document.documentElement.classList.contains("light");
      setTheme(isLight ? "light" : "dark");
    };
    
    checkTheme();
    
    // Watch for theme changes
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.body.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      observer.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const gradient =
    theme === "dark"
      ? "radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, rgba(59, 130, 246, 0.08) 25%, transparent 60%)"
      : "radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 25%, transparent 60%)";

  return (
    <div
      className="pointer-events-none fixed z-50 h-[500px] w-[500px] rounded-full"
      style={{
        left: position.x - 250,
        top: position.y - 250,
        background: gradient,
        opacity: isVisible ? 1 : 0,
        filter: "blur(40px)",
        transition: "opacity 0.3s ease, background 0.3s ease",
      }}
    />
  );
}
