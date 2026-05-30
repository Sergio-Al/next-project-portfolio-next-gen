"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import {
  Code2,
  Server,
  Cloud,
  Wrench,
  Sparkles,
  TrendingUp,
  GitBranch,
  Shield,
  Network,
} from "lucide-react";
import { techStack, getExpertTechnologies } from "@/data/stack";
import PageTransition from "@/components/PageTransition";
import ScrollReveal, {
  StaggerReveal,
  StaggerItem,
} from "@/components/ScrollReveal";
import CardSpotlight from "@/components/CardSpotlight";

// Dynamic import for TechGraph to avoid SSR issues with React Flow
const TechGraph = dynamic(() => import("@/components/TechGraph"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[600px] bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl flex items-center justify-center">
      <div className="text-[var(--text-muted)] text-sm">Loading graph...</div>
    </div>
  ),
});

const categoryIcons: Record<string, React.ReactNode> = {
  frontend: <Code2 className="w-5 h-5" />,
  backend: <Server className="w-5 h-5" />,
  devops: <Cloud className="w-5 h-5" />,
  tools: <Wrench className="w-5 h-5" />,
  security: <Shield className="w-5 h-5" />,
  integration: <Network className="w-5 h-5" />,
};

const proficiencyColors: Record<string, string> = {
  expert: "bg-green-500/20 text-green-400 border-green-500/30",
  advanced: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  intermediate: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
};

export default function StackPageClient() {
  const expertTech = getExpertTechnologies();

  return (
    <PageTransition>
      <main className="relative z-10 pt-32 pb-20 px-4 md:px-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-gradient mb-6 tracking-tight">
            Tech Stack
          </h1>
          <p className="text-[var(--text-secondary)] text-lg max-w-2xl leading-relaxed">
            The technologies, tools, and frameworks I use to bring ideas to
            life. Always learning, always evolving.
          </p>
        </motion.div>

        {/* Expert Technologies Highlight */}
        <section className="mb-20">
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <Sparkles className="w-5 h-5 text-purple-400" />
              </div>
              <h2 className="text-sm font-medium text-[var(--text-muted)] uppercase tracking-wider">
                Core Expertise
              </h2>
            </div>
          </ScrollReveal>

          <StaggerReveal className="flex flex-wrap gap-3">
            {expertTech.map((tech) => (
              <StaggerItem key={tech.name}>
                <motion.div
                  className="px-4 py-2 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-full text-[var(--text-primary)] text-sm font-medium hover:opacity-80 transition-all cursor-default"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  {tech.name}
                  <span className="ml-2 text-[var(--text-muted)]">
                    {tech.yearsUsed}y
                  </span>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </section>

        {/* Technology Graph */}
        <section className="mb-20">
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-cyan-500/10 rounded-lg">
                <GitBranch className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-[var(--text-primary)]">
                  Technology Graph
                </h2>
                <p className="text-sm text-[var(--text-muted)]">
                  How my tools connect and work together
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <TechGraph />
            <p className="text-xs text-[var(--text-muted)] mt-3 text-center">
              Drag to pan • Scroll to zoom • Click nodes to explore
            </p>
          </ScrollReveal>
        </section>

        {/* Tech Categories */}
        {techStack.map((category, categoryIndex) => (
          <section key={category.slug} className="mb-16">
            <ScrollReveal delay={categoryIndex * 0.1}>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg text-[var(--text-primary)]">
                  {categoryIcons[category.slug]}
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-[var(--text-primary)]">
                    {category.name}
                  </h2>
                  <p className="text-sm text-[var(--text-muted)]">
                    {category.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
              {category.technologies.map((tech) => (
                <StaggerItem key={tech.name}>
                  <CardSpotlight className="h-full">
                    <motion.div
                      className="h-full bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-5 hover:opacity-90 transition-all duration-300"
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-lg font-medium text-[var(--text-primary)]">
                          {tech.name}
                        </h3>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full border ${
                            proficiencyColors[tech.proficiency]
                          }`}
                        >
                          {tech.proficiency}
                        </span>
                      </div>

                      <p className="text-sm text-[var(--text-muted)] mb-4 leading-relaxed">
                        {tech.description}
                      </p>

                      <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>{tech.yearsUsed} years experience</span>
                      </div>
                    </motion.div>
                  </CardSpotlight>
                </StaggerItem>
              ))}
            </StaggerReveal>
          </section>
        ))}

        {/* Learning Section */}
        <ScrollReveal delay={0.2}>
          <section className="mt-24">
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl p-8 md:p-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-orange-500/10 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-orange-400" />
                </div>
                <h2 className="text-2xl font-semibold text-[var(--text-primary)]">
                  Currently Exploring
                </h2>
              </div>

              <p className="text-[var(--text-secondary)] mb-8 max-w-2xl">
                Technology never stops evolving, and neither do I. Here&apos;s
                what I&apos;m currently diving deep into:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    name: "Rust",
                    reason: "Systems programming & WebAssembly",
                  },
                  {
                    name: "AI/ML",
                    reason: "LLMs & intelligent applications",
                  },
                  {
                    name: "Web3",
                    reason: "Blockchain & decentralized apps",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.name}
                    className="p-4 bg-[var(--background)] border border-[var(--card-border)] rounded-xl"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <h3 className="text-[var(--text-primary)] font-medium mb-1">{item.name}</h3>
                    <p className="text-sm text-[var(--text-muted)]">{item.reason}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Philosophy Section */}
        <ScrollReveal delay={0.3}>
          <section className="mt-16 text-center">
            <blockquote className="text-2xl md:text-3xl font-medium text-[var(--text-secondary)] italic max-w-3xl mx-auto">
              &ldquo;The best tool is the one that solves the problem
              effectively, not the one that&apos;s trendy.&rdquo;
            </blockquote>
            <p className="text-[var(--text-muted)] mt-4">— My development philosophy</p>
          </section>
        </ScrollReveal>
      </main>
    </PageTransition>
  );
}
