export interface Technology {
  name: string;
  description: string;
  icon: string;
  proficiency: "expert" | "advanced" | "intermediate";
  yearsUsed: number;
}

export interface TechCategory {
  name: string;
  slug: string;
  description: string;
  technologies: Technology[];
}

export const techStack: TechCategory[] = [
  {
    name: "Frontend",
    slug: "frontend",
    description: "Building responsive, accessible, and performant user interfaces",
    technologies: [
      {
        name: "React",
        description: "Component-based UI library for building interactive interfaces",
        icon: "react",
        proficiency: "expert",
        yearsUsed: 4,
      },
      {
        name: "Next.js",
        description: "Full-stack React framework with SSR, SSG, and API routes",
        icon: "nextjs",
        proficiency: "expert",
        yearsUsed: 3,
      },
      {
        name: "TypeScript",
        description: "Type-safe JavaScript for scalable applications",
        icon: "typescript",
        proficiency: "expert",
        yearsUsed: 4,
      },
      {
        name: "Tailwind CSS",
        description: "Utility-first CSS framework for rapid UI development",
        icon: "tailwind",
        proficiency: "expert",
        yearsUsed: 3,
      },
      {
        name: "Framer Motion",
        description: "Production-ready animations for React",
        icon: "framer",
        proficiency: "advanced",
        yearsUsed: 2,
      },
      {
        name: "Three.js",
        description: "3D graphics library for WebGL experiences",
        icon: "threejs",
        proficiency: "intermediate",
        yearsUsed: 1,
      },
    ],
  },
  {
    name: "Backend",
    slug: "backend",
    description: "Designing scalable APIs and server-side architectures",
    technologies: [
      {
        name: "Node.js",
        description: "JavaScript runtime for server-side development",
        icon: "nodejs",
        proficiency: "expert",
        yearsUsed: 4,
      },
      {
        name: "Python",
        description: "Versatile language for APIs, scripts, and ML",
        icon: "python",
        proficiency: "advanced",
        yearsUsed: 3,
      },
      {
        name: "PostgreSQL",
        description: "Powerful open-source relational database",
        icon: "postgresql",
        proficiency: "expert",
        yearsUsed: 4,
      },
      {
        name: "Redis",
        description: "In-memory data store for caching and queues",
        icon: "redis",
        proficiency: "advanced",
        yearsUsed: 2,
      },
      {
        name: "GraphQL",
        description: "Query language for flexible API design",
        icon: "graphql",
        proficiency: "advanced",
        yearsUsed: 2,
      },
      {
        name: "Prisma",
        description: "Type-safe ORM for Node.js and TypeScript",
        icon: "prisma",
        proficiency: "expert",
        yearsUsed: 2,
      },
    ],
  },
  {
    name: "DevOps & Cloud",
    slug: "devops",
    description: "Deploying and scaling applications in the cloud",
    technologies: [
      {
        name: "Docker",
        description: "Containerization for consistent deployments",
        icon: "docker",
        proficiency: "advanced",
        yearsUsed: 3,
      },
      {
        name: "AWS",
        description: "Cloud infrastructure and services",
        icon: "aws",
        proficiency: "advanced",
        yearsUsed: 3,
      },
      {
        name: "Vercel",
        description: "Platform for frontend deployment and serverless",
        icon: "vercel",
        proficiency: "expert",
        yearsUsed: 3,
      },
      {
        name: "GitHub Actions",
        description: "CI/CD automation and workflows",
        icon: "github",
        proficiency: "advanced",
        yearsUsed: 3,
      },
      {
        name: "Cloudflare",
        description: "CDN, DNS, and edge computing",
        icon: "cloudflare",
        proficiency: "intermediate",
        yearsUsed: 2,
      },
    ],
  },
  {
    name: "Tools & Workflow",
    slug: "tools",
    description: "Productivity tools and development workflow",
    technologies: [
      {
        name: "Git",
        description: "Version control and collaboration",
        icon: "git",
        proficiency: "expert",
        yearsUsed: 5,
      },
      {
        name: "VS Code",
        description: "Primary code editor with extensive customization",
        icon: "vscode",
        proficiency: "expert",
        yearsUsed: 5,
      },
      {
        name: "Figma",
        description: "Design collaboration and prototyping",
        icon: "figma",
        proficiency: "advanced",
        yearsUsed: 3,
      },
      {
        name: "Linear",
        description: "Project management and issue tracking",
        icon: "linear",
        proficiency: "advanced",
        yearsUsed: 2,
      },
      {
        name: "Notion",
        description: "Documentation and knowledge management",
        icon: "notion",
        proficiency: "expert",
        yearsUsed: 3,
      },
    ],
  },
  {
    name: "Security & Compliance",
    slug: "security",
    description: "Implementing security best practices and compliance standards",
    technologies: [
      {
        name: "OWASP",
        description: "Web application security principles and Top 10 vulnerabilities",
        icon: "shield",
        proficiency: "expert",
        yearsUsed: 4,
      },
      {
        name: "NIST",
        description: "Cybersecurity framework and risk management guidelines",
        icon: "nist",
        proficiency: "advanced",
        yearsUsed: 3,
      },
      {
        name: "ISO 27001/27002",
        description: "Information security management standards and controls",
        icon: "iso",
        proficiency: "advanced",
        yearsUsed: 3,
      },
      {
        name: "ISO 27003",
        description: "ISMS implementation guidance and best practices",
        icon: "iso",
        proficiency: "advanced",
        yearsUsed: 2,
      },
      {
        name: "Security Auditing",
        description: "Penetration testing, vulnerability assessment, and remediation",
        icon: "audit",
        proficiency: "advanced",
        yearsUsed: 3,
      },
    ],
  },
  {
    name: "Integrations & Architecture",
    slug: "integrations",
    description: "Enterprise integrations and scalable system architectures",
    technologies: [
      {
        name: "EDI",
        description: "Electronic Data Interchange for B2B document exchange",
        icon: "edi",
        proficiency: "expert",
        yearsUsed: 4,
      },
      {
        name: "SAP Integration",
        description: "SAP RFC, BAPI, IDoc, and OData connectivity",
        icon: "sap",
        proficiency: "advanced",
        yearsUsed: 3,
      },
      {
        name: "Event-Driven Architecture",
        description: "Kafka, RabbitMQ, and pub/sub patterns for async systems",
        icon: "event",
        proficiency: "expert",
        yearsUsed: 4,
      },
      {
        name: "Apache Kafka",
        description: "Distributed event streaming platform",
        icon: "kafka",
        proficiency: "advanced",
        yearsUsed: 3,
      },
      {
        name: "Message Queues",
        description: "RabbitMQ, SQS, and async messaging patterns",
        icon: "queue",
        proficiency: "advanced",
        yearsUsed: 3,
      },
      {
        name: "API Gateway",
        description: "Kong, AWS API Gateway for microservices orchestration",
        icon: "gateway",
        proficiency: "advanced",
        yearsUsed: 3,
      },
    ],
  },
];

export function getTechByCategory(slug: string): TechCategory | undefined {
  return techStack.find((cat) => cat.slug === slug);
}

export function getAllTechnologies(): Technology[] {
  return techStack.flatMap((cat) => cat.technologies);
}

export function getExpertTechnologies(): Technology[] {
  return getAllTechnologies().filter((tech) => tech.proficiency === "expert");
}
