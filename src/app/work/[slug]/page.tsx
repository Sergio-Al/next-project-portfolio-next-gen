import { Metadata } from "next";
import { notFound } from "next/navigation";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import { projects, getProjectBySlug } from "@/data/projects";
import ProjectPageClient from "./ProjectPageClient";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Developer Portfolio`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="text-[var(--foreground)] antialiased min-h-screen selection:bg-purple-500/20 selection:text-[var(--text-primary)] transition-colors duration-300">
      <CursorGlow />
      <div className="fixed inset-0 pointer-events-none z-0 bg-grid"></div>

      <Navigation />

      <ProjectPageClient project={project} />

      <Footer />

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[100px] bg-[var(--glow-color)] blur-[100px] pointer-events-none rounded-full transition-colors duration-300"></div>
    </div>
  );
}
