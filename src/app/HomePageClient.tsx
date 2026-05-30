"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import ThreeScene from "@/components/ThreeScene";
import HeroCard from "@/components/cards/HeroCard";
import TechStackCard from "@/components/cards/TechStackCard";
import ProjectCard from "@/components/cards/ProjectCard";
import SocialCard from "@/components/cards/SocialCard";
import StatsCard from "@/components/cards/StatsCard";
import ThemeToggle from "@/components/cards/ThemeToggle";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

interface AnimatedCardProps {
  children: ReactNode;
  index: number;
}

function AnimatedCard({ children, index }: AnimatedCardProps) {
  return (
    <motion.div
      variants={itemVariants}
      initial="hidden"
      animate="visible"
      transition={{
        duration: 0.5,
        delay: 0.1 + index * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="contents"
    >
      {children}
    </motion.div>
  );
}

export default function HomePageClient() {
  return (
    <PageTransition>
      <main className="relative z-10 pt-32 pb-20 px-4 md:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[180px]">
          {/* Hero / Intro Card */}
          <AnimatedCard index={0}>
            <HeroCard />
          </AnimatedCard>

          {/* 3D Asset Space (Three.js Container) */}
          <AnimatedCard index={1}>
            <ThreeScene />
          </AnimatedCard>

          {/* Tech Stack */}
          <AnimatedCard index={2}>
            <TechStackCard />
          </AnimatedCard>

          {/* Project Card 1 */}
          <AnimatedCard index={3}>
            <ProjectCard
              variant="featured"
              title="E-Commerce Dashboard"
              description="A comprehensive analytics platform for online retailers featuring real-time data visualization."
              tag="Featured"
            />
          </AnimatedCard>

          {/* Social / Connect */}
          <AnimatedCard index={4}>
            <SocialCard
              platform="Twitter"
              username="@username"
              href="https://twitter.com"
            />
          </AnimatedCard>

          {/* Stats / Experience */}
          <AnimatedCard index={5}>
            <StatsCard value="4+" label="Years Exp" />
          </AnimatedCard>

          {/* Dark Mode Toggle Aesthetic */}
          <AnimatedCard index={6}>
            <ThemeToggle />
          </AnimatedCard>

          {/* Project Card 2 */}
          <AnimatedCard index={7}>
            <ProjectCard
              variant="simple"
              title="System Architecture"
              description="Scalable backend patterns designed for high throughput."
            />
          </AnimatedCard>
        </div>

        {/* About Section */}
        <AboutSection />

        {/* Contact Section */}
        <ContactSection />

        <Footer />
      </main>
    </PageTransition>
  );
}
