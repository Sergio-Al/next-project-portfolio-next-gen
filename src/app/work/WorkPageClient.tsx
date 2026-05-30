"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { projects, getFeaturedProjects } from "@/data/projects";
import PageTransition from "@/components/PageTransition";
import ScrollReveal, { StaggerReveal, StaggerItem } from "@/components/ScrollReveal";
import CardSpotlight from "@/components/CardSpotlight";

export default function WorkPageClient() {
  const featuredProjects = getFeaturedProjects();
  const otherProjects = projects.filter((p) => !p.featured);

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
            Selected Work
          </h1>
          <p className="text-[var(--text-secondary)] text-lg max-w-2xl leading-relaxed">
            A collection of projects I&apos;ve built, from client work to personal
            experiments. Each project represents a unique challenge and learning
            experience.
          </p>
        </motion.div>

        {/* Featured Projects */}
        <section className="mb-24">
          <ScrollReveal>
            <h2 className="text-sm font-medium text-[var(--text-muted)] uppercase tracking-wider mb-8">
              Featured Projects
            </h2>
          </ScrollReveal>

          <StaggerReveal className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featuredProjects.map((project) => (
              <StaggerItem key={project.slug}>
                <Link href={`/work/${project.slug}`}>
                  <CardSpotlight className="group h-full">
                    <div className="h-full bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl overflow-hidden hover:opacity-90 transition-all duration-500">
                      {/* Image placeholder */}
                      <div className="h-56 bg-[var(--card-bg)] relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-[var(--text-muted)] text-sm">
                            {project.title} Preview
                          </span>
                        </div>
                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <span className="flex items-center gap-2 text-white text-sm font-medium">
                            View Case Study
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-xs text-[var(--text-muted)]">
                            {project.year}
                          </span>
                          <span className="text-[var(--text-muted)]">•</span>
                          <span className="text-xs text-[var(--text-muted)]">
                            {project.role}
                          </span>
                        </div>

                        <h3 className="text-2xl font-semibold text-[var(--text-primary)] mb-3 group-hover:text-gradient transition-all">
                          {project.title}
                        </h3>

                        <p className="text-[var(--text-secondary)] text-sm mb-5 line-clamp-2">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-3 py-1 bg-[var(--background)] border border-[var(--card-border)] rounded-full text-[var(--text-muted)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-4">
                          {project.liveUrl && (
                            <span className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                              <ExternalLink className="w-3.5 h-3.5" />
                              Live
                            </span>
                          )}
                          {project.githubUrl && (
                            <span className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                              <Github className="w-3.5 h-3.5" />
                              Source
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardSpotlight>
                </Link>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </section>

        {/* Other Projects */}
        <section>
          <ScrollReveal>
            <h2 className="text-sm font-medium text-[var(--text-muted)] uppercase tracking-wider mb-8">
              More Projects
            </h2>
          </ScrollReveal>

          <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherProjects.map((project, index) => (
              <StaggerItem key={project.slug}>
                <Link href={`/work/${project.slug}`}>
                  <CardSpotlight className="group h-full">
                    <motion.div
                      className="h-full bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 hover:opacity-90 transition-all duration-500"
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs text-[var(--text-muted)]">
                          {project.year}
                        </span>
                        <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] group-hover:translate-x-1 transition-all" />
                      </div>

                      <h3 className="text-lg font-medium text-[var(--text-primary)] mb-2 group-hover:text-gradient transition-all">
                        {project.title}
                      </h3>

                      <p className="text-[var(--text-muted)] text-sm mb-4 line-clamp-2">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 3).map((tag, i) => (
                          <span
                            key={tag}
                            className="text-xs text-[var(--text-muted)]"
                          >
                            {tag}
                            {i < Math.min(project.tags.length, 3) - 1 && " •"}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </CardSpotlight>
                </Link>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </section>

        {/* CTA Section */}
        <ScrollReveal delay={0.2}>
          <section className="mt-24 text-center">
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl p-12">
              <h2 className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)] mb-4">
                Have a project in mind?
              </h2>
              <p className="text-[var(--text-secondary)] mb-8 max-w-md mx-auto">
                I&apos;m always open to discussing new projects and creative ideas.
              </p>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 bg-[var(--text-primary)] text-[var(--background)] px-6 py-3 rounded-full text-sm font-medium hover:opacity-80 transition-all"
              >
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </ScrollReveal>
      </main>
    </PageTransition>
  );
}
