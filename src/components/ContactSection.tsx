"use client";

import { motion } from "framer-motion";
import { useState, FormEvent } from "react";
import {
  Mail,
  Send,
  MapPin,
  Clock,
  MessageSquare,
  Sparkles,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormStatus {
  type: "idle" | "loading" | "success" | "error";
  message: string;
}

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "hello@example.com",
    href: "mailto:hello@example.com",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Remote / Worldwide",
    href: null,
  },
  {
    icon: Clock,
    title: "Response Time",
    value: "Within 24 hours",
    href: null,
  },
];

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState<FormStatus>({
    type: "idle",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormStatus({ type: "loading", message: "Sending message..." });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setFormStatus({
        type: "success",
        message: "Message sent successfully! I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setFormStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Failed to send message. Please try again.",
      });
    }
  };

  return (
    <section id="contact" className="py-24 scroll-mt-20">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-sm mb-6 transition-colors duration-300">
          <MessageSquare className="w-3 h-3 text-[var(--text-secondary)]" />
          <span className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
            Get In Touch
          </span>
        </div>
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-[var(--text-primary)] mb-4 transition-colors duration-300">
          Let&apos;s work
          <span className="text-[var(--text-muted)]"> together.</span>
        </h2>
        <p className="text-[var(--text-muted)] max-w-2xl leading-relaxed transition-colors duration-300">
          Have a project in mind or just want to chat? Feel free to reach out.
          I&apos;m always open to discussing new opportunities, creative ideas,
          or ways to help bring your vision to life.
        </p>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contact Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-2 group relative theme-card border rounded-3xl p-8 transition-colors duration-300"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-gradient-from)] to-[var(--accent-gradient-to)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <h3 className="text-lg font-medium text-[var(--text-primary)] transition-colors duration-300">
                Send a Message
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name & Email Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-medium text-[var(--text-secondary)] mb-2 transition-colors duration-300"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 transition-all duration-300"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium text-[var(--text-secondary)] mb-2 transition-colors duration-300"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-2 transition-colors duration-300"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Project Inquiry"
                  className="w-full px-4 py-3 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 transition-all duration-300"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-2 transition-colors duration-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 transition-all duration-300 resize-none"
                />
              </div>

              {/* Status Message */}
              {formStatus.type !== "idle" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm ${
                    formStatus.type === "success"
                      ? "bg-green-500/10 border border-green-500/20 text-green-400"
                      : formStatus.type === "error"
                      ? "bg-red-500/10 border border-red-500/20 text-red-400"
                      : "bg-purple-500/10 border border-purple-500/20 text-purple-400"
                  }`}
                >
                  {formStatus.type === "success" && (
                    <CheckCircle className="w-4 h-4" />
                  )}
                  {formStatus.type === "error" && (
                    <AlertCircle className="w-4 h-4" />
                  )}
                  {formStatus.type === "loading" && (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  )}
                  {formStatus.message}
                </motion.div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={formStatus.type === "loading"}
                className="inline-flex items-center gap-2 bg-[var(--text-primary)] text-[var(--background)] px-6 py-3 rounded-xl text-sm font-medium hover:opacity-80 transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {formStatus.type === "loading" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>

        {/* Contact Info Sidebar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4"
        >
          {/* Contact Info Cards */}
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              {item.href ? (
                <a
                  href={item.href}
                  className="block group relative theme-card border rounded-2xl p-5 transition-colors duration-300 hover:border-purple-500/30"
                >
                  <ContactInfoCard item={item} />
                </a>
              ) : (
                <div className="group relative theme-card border rounded-2xl p-5 transition-colors duration-300">
                  <ContactInfoCard item={item} />
                </div>
              )}
            </motion.div>
          ))}

          {/* Quick Response Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="group relative theme-card border rounded-2xl p-5 transition-colors duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </div>
                <span className="text-xs font-medium text-green-400">
                  Currently Available
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed transition-colors duration-300">
                Open to freelance projects, collaborations, and full-time
                opportunities.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

interface ContactInfoCardProps {
  item: {
    icon: typeof Mail;
    title: string;
    value: string;
  };
}

function ContactInfoCard({ item }: ContactInfoCardProps) {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-gradient-from)] to-[var(--accent-gradient-to)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
      <div className="relative z-10">
        <div className="w-10 h-10 rounded-xl bg-[var(--card-bg)] border border-[var(--card-border)] flex items-center justify-center mb-3 transition-colors duration-300">
          <item.icon className="w-5 h-5 text-[var(--text-secondary)]" />
        </div>
        <h4 className="text-sm font-medium text-[var(--text-primary)] mb-1 transition-colors duration-300">
          {item.title}
        </h4>
        <p className="text-xs text-[var(--text-muted)] leading-relaxed transition-colors duration-300">
          {item.value}
        </p>
      </div>
    </>
  );
}
