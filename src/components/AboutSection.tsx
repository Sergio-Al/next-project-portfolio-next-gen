"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Network,
  Code2,
  Briefcase,
  GraduationCap,
  MapPin,
  Calendar,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

const experiences = [
  {
    role: "Senior Full Stack Developer",
    company: "Tech Corp",
    period: "2022 - Present",
    description:
      "Leading development of enterprise applications with focus on security compliance and system integrations.",
  },
  {
    role: "Full Stack Developer",
    company: "Digital Agency",
    period: "2020 - 2022",
    description:
      "Built scalable web applications and implemented EDI/SAP integrations for e-commerce clients.",
  },
  {
    role: "Software Developer",
    company: "Startup Inc",
    period: "2018 - 2020",
    description:
      "Developed event-driven microservices architecture using Kafka and message queues.",
  },
];

const highlights = [
  {
    icon: Shield,
    title: "Security Focused",
    description: "OWASP principles, NIST frameworks, ISO 27001/27002/27003 compliance",
  },
  {
    icon: Network,
    title: "Enterprise Integrations",
    description: "EDI, SAP, Event-Driven Architecture, Apache Kafka",
  },
  {
    icon: Code2,
    title: "Modern Stack",
    description: "Next.js, React, TypeScript, Node.js, PostgreSQL",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 scroll-mt-20">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-sm mb-6 transition-colors duration-300">
          <span className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
            About Me
          </span>
        </div>
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-[var(--text-primary)] mb-4 transition-colors duration-300">
          Building secure, scalable
          <span className="text-[var(--text-muted)]"> solutions.</span>
        </h2>
        <p className="text-[var(--text-muted)] max-w-2xl leading-relaxed transition-colors duration-300">
          I&apos;m a full-stack developer with a passion for creating robust,
          enterprise-grade applications. With expertise in security compliance
          and system integrations, I help businesses build reliable software
          that scales.
        </p>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bio Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-2 group relative theme-card border rounded-3xl p-8 transition-colors duration-300"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-gradient-from)] to-[var(--accent-gradient-to)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />

          <div className="relative z-10">
            <div className="flex items-start gap-6 mb-8">
              {/* Avatar */}
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-[var(--card-border)] flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                <span className="text-3xl font-medium text-[var(--text-primary)]">S</span>
              </div>

              <div>
                <h3 className="text-xl font-medium text-[var(--text-primary)] mb-1 transition-colors duration-300">
                  Sergio Developer
                </h3>
                <p className="text-sm text-[var(--text-muted)] mb-3 transition-colors duration-300">
                  Full Stack Engineer & Security Specialist
                </p>
                <div className="flex flex-wrap gap-3 text-xs text-[var(--text-muted)]">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Remote
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-3 h-3" /> 6+ Years Experience
                  </span>
                  <span className="flex items-center gap-1">
                    <GraduationCap className="w-3 h-3" /> Computer Science
                  </span>
                </div>
              </div>
            </div>

            <p className="text-[var(--text-secondary)] leading-relaxed mb-6 transition-colors duration-300">
              I specialize in building enterprise applications with a strong
              focus on security and compliance. My experience spans from
              implementing OWASP security principles and ISO 27001/27002/27003
              standards to architecting complex system integrations including
              EDI, SAP, and event-driven architectures with Apache Kafka.
            </p>

            <p className="text-[var(--text-muted)] leading-relaxed mb-8 transition-colors duration-300">
              When I&apos;m not coding, you&apos;ll find me exploring new
              technologies, contributing to open-source projects, or sharing
              knowledge through technical writing and mentorship.
            </p>

            <div className="flex gap-4">
              <Link
                href="/stack"
                className="inline-flex items-center gap-2 bg-[var(--text-primary)] text-[var(--background)] px-5 py-2.5 rounded-lg text-xs font-medium hover:opacity-80 transition-all duration-300 active:scale-95"
              >
                View Tech Stack
                <ArrowUpRight className="w-3 h-3" />
              </Link>
              <a
                href="/resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-medium text-[var(--text-primary)] border border-[var(--card-border)] hover:bg-[var(--card-bg)] transition-colors duration-300"
              >
                Download Resume
              </a>
            </div>
          </div>
        </motion.div>

        {/* Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4"
        >
          {highlights.map((item, index) => (
            <div
              key={index}
              className="group relative theme-card border rounded-2xl p-5 transition-colors duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-gradient-from)] to-[var(--accent-gradient-to)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-xl bg-[var(--card-bg)] border border-[var(--card-border)] flex items-center justify-center mb-3 transition-colors duration-300">
                  <item.icon className="w-5 h-5 text-[var(--text-secondary)]" />
                </div>
                <h4 className="text-sm font-medium text-[var(--text-primary)] mb-1 transition-colors duration-300">
                  {item.title}
                </h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed transition-colors duration-300">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Experience Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-8"
      >
        <h3 className="text-lg font-medium text-[var(--text-primary)] mb-6 flex items-center gap-2 transition-colors duration-300">
          <Calendar className="w-4 h-4 text-[var(--text-muted)]" />
          Experience
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              className="group relative theme-card border rounded-2xl p-6 transition-colors duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-gradient-from)] to-[var(--accent-gradient-to)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
              <div className="relative z-10">
                <div className="text-[10px] font-medium text-[var(--text-muted)] uppercase tracking-wider mb-2 transition-colors duration-300">
                  {exp.period}
                </div>
                <h4 className="text-sm font-medium text-[var(--text-primary)] mb-1 transition-colors duration-300">
                  {exp.role}
                </h4>
                <div className="text-xs text-purple-400 mb-3">{exp.company}</div>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed transition-colors duration-300">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
