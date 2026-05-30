import Navigation from "@/components/Navigation";
import CursorGlow from "@/components/CursorGlow";
import HomePageClient from "./HomePageClient";

export default function Home() {
  return (
    <div className="text-[var(--foreground)] antialiased min-h-screen selection:bg-purple-500/20 selection:text-[var(--text-primary)] transition-colors duration-300">
      {/* Cursor Glow Effect */}
      <CursorGlow />

      {/* Background Texture */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-grid"></div>

      <Navigation />

      <HomePageClient />

      {/* Gradient Glow Effect at bottom */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[100px] bg-[var(--glow-color)] blur-[100px] pointer-events-none rounded-full transition-colors duration-300"></div>
    </div>
  );
}
