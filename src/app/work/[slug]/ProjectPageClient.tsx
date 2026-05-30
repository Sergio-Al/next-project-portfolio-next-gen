"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Calendar,
  User,
  Clock,
  CheckCircle2,
  Lightbulb,
  Target,
} from "lucide-react";
import { Project } from "@/data/projects";
import PageTransition from "@/components/PageTransition";
import ScrollReveal, { StaggerReveal, StaggerItem } from "@/components/ScrollReveal";

interface ProjectPageClientProps {
  project: Project;
}

export default function ProjectPageClient({ project }: ProjectPageClientProps) {
  return (
    <PageTransition>
      <main className="relative z-10 pt-32 pb-20 px-4 md:px-6 max-w-5xl mx-auto">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors mb-12 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Work
          </Link>
        </motion.div>

        {/* Hero Section */}
        <motion.header
          className="mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Meta info */}
          <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-[var(--text-muted)]">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {project.year}
            </span>
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4" />
              {project.role}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {project.duration}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-[var(--text-primary)] mb-6 tracking-tight">
            {project.title}
          </h1>

          <p className="text-xl text-[var(--text-secondary)] leading-relaxed max-w-3xl mb-8">
            {project.longDescription}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-sm px-4 py-1.5 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-full text-[var(--text-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[var(--text-primary)] text-[var(--background)] px-5 py-2.5 rounded-lg text-sm font-medium hover:opacity-80 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                View Live Site
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-[var(--text-primary)] border border-[var(--card-border)] hover:bg-[var(--card-bg)] transition-colors"
              >
                <Github className="w-4 h-4" />
                View Source
              </a>
            )}
          </div>
        </motion.header>

        {/* Hero Image */}
        <ScrollReveal className="mb-20">
          <div className="aspect-video bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[var(--text-muted)]">Project Hero Image</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Challenge, Solution, Results Grid */}
        <section className="mb-20">
          <StaggerReveal className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Challenges */}
            <StaggerItem>
              <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 bg-red-500/10 rounded-lg">
                    <Target className="w-5 h-5 text-red-400" />
                  </div>
                  <h3 className="text-lg font-medium text-[var(--text-primary)]">Challenges</h3>
                </div>
                <ul className="space-y-3">
                  {project.challenges.map((challenge, i) => (
                    <li
                      key={i}
                      className="text-sm text-[var(--text-secondary)] leading-relaxed pl-4 border-l border-[var(--card-border)]"
                    >
                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>

            {/* Solutions */}
            <StaggerItem>
              <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <Lightbulb className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-medium text-[var(--text-primary)]">Solutions</h3>
                </div>
                <ul className="space-y-3">
                  {project.solutions.map((solution, i) => (
                    <li
                      key={i}
                      className="text-sm text-[var(--text-secondary)] leading-relaxed pl-4 border-l border-[var(--card-border)]"
                    >
                      {solution}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>

            {/* Results */}
            <StaggerItem>
              <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 bg-green-500/10 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                  </div>
                  <h3 className="text-lg font-medium text-[var(--text-primary)]">Results</h3>
                </div>
                <ul className="space-y-3">
                  {project.results.map((result, i) => (
                    <li
                      key={i}
                      className="text-sm text-[var(--text-secondary)] leading-relaxed pl-4 border-l border-green-500/30"
                    >
                      {result}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          </StaggerReveal>
        </section>

        {/* Tech Stack */}
        <section className="mb-20">
          <ScrollReveal>
            <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-8">Tech Stack</h2>
          </ScrollReveal>

          <StaggerReveal className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.techStack.map((stack) => (
              <StaggerItem key={stack.category}>
                <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6">
                  <h3 className="text-sm font-medium text-[var(--text-muted)] uppercase tracking-wider mb-4">
                    {stack.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {stack.items.map((item) => (
                      <span
                        key={item}
                        className="text-sm px-3 py-1.5 bg-[var(--background)] border border-[var(--card-border)] rounded-lg text-[var(--text-secondary)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </section>

        {/* Gallery */}
        <section className="mb-20">
          <ScrollReveal>
            <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-8">Gallery</h2>
          </ScrollReveal>

          <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.gallery.map((image, i) => (
              <StaggerItem key={i}>
                <motion.div
                  className="aspect-video bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl overflow-hidden relative group cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 group-hover:from-purple-500/10 group-hover:to-blue-500/10 transition-all" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[var(--text-muted)] text-sm">
                      Screenshot {i + 1}
                    </span>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </section>

        {/* Navigation to other projects */}
        <ScrollReveal>
          <section className="border-t border-[var(--card-border)] pt-12">
            <div className="flex justify-between items-center">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                All Projects
              </Link>
            </div>
          </section>
        </ScrollReveal>
      </main>
    </PageTransition>
  );
}
