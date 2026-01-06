import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BentoGrid from "@/components/BentoGrid";
import ThreeScene from "@/components/ThreeScene";
import HeroCard from "@/components/cards/HeroCard";
import TechStackCard from "@/components/cards/TechStackCard";
import ProjectCard from "@/components/cards/ProjectCard";
import SocialCard from "@/components/cards/SocialCard";
import StatsCard from "@/components/cards/StatsCard";
import ThemeToggle from "@/components/cards/ThemeToggle";
import CursorGlow from "@/components/CursorGlow";
import AboutSection from "@/components/AboutSection";

export default function Home() {
  return (
    <div className="text-neutral-300 antialiased min-h-screen selection:bg-neutral-800 selection:text-white">
      {/* Cursor Glow Effect */}
      <CursorGlow />

      {/* Background Texture */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-grid"></div>

      <Navigation />

      {/* Main Content */}
      <main className="relative z-10 pt-32 pb-20 px-4 md:px-6 max-w-7xl mx-auto">
        <BentoGrid>
          {/* Hero / Intro Card */}
          <HeroCard />

          {/* 3D Asset Space (Three.js Container) */}
          <ThreeScene />

          {/* Tech Stack */}
          <TechStackCard />

          {/* Project Card 1 */}
          <ProjectCard
            variant="featured"
            title="E-Commerce Dashboard"
            description="A comprehensive analytics platform for online retailers featuring real-time data visualization."
            tag="Featured"
          />

          {/* Social / Connect */}
          <SocialCard
            platform="Twitter"
            username="@username"
            href="https://twitter.com"
          />

          {/* Stats / Experience */}
          <StatsCard value="4+" label="Years Exp" />

          {/* Dark Mode Toggle Aesthetic */}
          <ThemeToggle />

          {/* Project Card 2 */}
          <ProjectCard
            variant="simple"
            title="System Architecture"
            description="Scalable backend patterns designed for high throughput."
          />
        </BentoGrid>

        {/* About Section */}
        <AboutSection />

        <Footer />
      </main>

      {/* Gradient Glow Effect at bottom */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[100px] bg-purple-500/20 blur-[100px] pointer-events-none rounded-full"></div>
    </div>
  );
}
