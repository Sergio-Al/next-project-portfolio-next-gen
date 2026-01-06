export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: string;
  role: string;
  duration: string;
  challenges: string[];
  solutions: string[];
  results: string[];
  techStack: {
    category: string;
    items: string[];
  }[];
  gallery: string[];
}

export const projects: Project[] = [
  {
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    description:
      "Full-stack marketplace with real-time inventory and payment processing",
    longDescription:
      "A comprehensive e-commerce solution built for a growing retail brand. The platform handles thousands of daily transactions with real-time inventory management, advanced search capabilities, and a seamless checkout experience.",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Redis"],
    image: "/projects/ecommerce.png",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example",
    featured: true,
    year: "2025",
    role: "Lead Developer",
    duration: "4 months",
    challenges: [
      "Managing real-time inventory across multiple warehouses",
      "Optimizing search performance for 50k+ products",
      "Implementing secure payment processing with fraud detection",
    ],
    solutions: [
      "Built a Redis-backed inventory sync system with WebSocket updates",
      "Implemented Elasticsearch with custom ranking algorithms",
      "Integrated Stripe Radar with custom fraud rules",
    ],
    results: [
      "99.9% uptime since launch",
      "40% increase in conversion rate",
      "Sub-200ms average page load time",
    ],
    techStack: [
      { category: "Frontend", items: ["Next.js", "TypeScript", "Tailwind CSS"] },
      { category: "Backend", items: ["Node.js", "PostgreSQL", "Redis"] },
      { category: "Infrastructure", items: ["Vercel", "AWS S3", "Cloudflare"] },
    ],
    gallery: [
      "/projects/ecommerce-1.png",
      "/projects/ecommerce-2.png",
      "/projects/ecommerce-3.png",
    ],
  },
  {
    slug: "ai-analytics-dashboard",
    title: "AI Analytics Dashboard",
    description: "ML-powered insights platform with predictive analytics",
    longDescription:
      "An advanced analytics dashboard that leverages machine learning to provide actionable business insights. Features include predictive forecasting, anomaly detection, and natural language querying.",
    tags: ["React", "Python", "TensorFlow", "D3.js"],
    image: "/projects/dashboard.png",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example",
    featured: true,
    year: "2025",
    role: "Full Stack Developer",
    duration: "6 months",
    challenges: [
      "Processing large datasets in real-time",
      "Building intuitive visualizations for complex data",
      "Implementing accurate prediction models",
    ],
    solutions: [
      "Implemented data streaming with Apache Kafka",
      "Created custom D3.js components with interactive filters",
      "Trained and optimized TensorFlow models for time-series forecasting",
    ],
    results: [
      "85% accuracy in 30-day revenue predictions",
      "Reduced data analysis time by 60%",
      "Adopted by 200+ enterprise users",
    ],
    techStack: [
      { category: "Frontend", items: ["React", "TypeScript", "D3.js", "Recharts"] },
      { category: "Backend", items: ["Python", "FastAPI", "TensorFlow"] },
      { category: "Data", items: ["PostgreSQL", "ClickHouse", "Kafka"] },
    ],
    gallery: [
      "/projects/dashboard-1.png",
      "/projects/dashboard-2.png",
      "/projects/dashboard-3.png",
    ],
  },
  {
    slug: "fitness-app",
    title: "Mobile Fitness App",
    description: "Cross-platform workout tracker with social features",
    longDescription:
      "A feature-rich fitness application that helps users track workouts, set goals, and connect with friends. Includes AI-powered workout recommendations and progress analytics.",
    tags: ["React Native", "Firebase", "Node.js"],
    image: "/projects/fitness.png",
    liveUrl: undefined,
    githubUrl: "https://github.com/example",
    featured: false,
    year: "2024",
    role: "Mobile Developer",
    duration: "3 months",
    challenges: [
      "Syncing offline workout data",
      "Building smooth animations on both platforms",
      "Implementing real-time social features",
    ],
    solutions: [
      "Used WatermelonDB for offline-first architecture",
      "Leveraged Reanimated 2 for 60fps animations",
      "Built real-time chat with Firebase Realtime Database",
    ],
    results: [
      "4.8 star rating on App Store",
      "50k+ downloads in first month",
      "Featured in App Store's Health & Fitness section",
    ],
    techStack: [
      { category: "Mobile", items: ["React Native", "Expo", "Reanimated"] },
      { category: "Backend", items: ["Firebase", "Cloud Functions", "Node.js"] },
      { category: "Tools", items: ["RevenueCat", "Sentry", "Amplitude"] },
    ],
    gallery: [
      "/projects/fitness-1.png",
      "/projects/fitness-2.png",
      "/projects/fitness-3.png",
    ],
  },
  {
    slug: "design-system",
    title: "Component Library",
    description: "Accessible design system with 50+ components",
    longDescription:
      "A comprehensive design system and component library built for scalability and accessibility. Used across multiple products to ensure consistent user experience.",
    tags: ["React", "Storybook", "Radix UI"],
    image: "/projects/design-system.png",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example",
    featured: false,
    year: "2024",
    role: "Frontend Architect",
    duration: "Ongoing",
    challenges: [
      "Ensuring WCAG 2.1 AA compliance across all components",
      "Supporting multiple themes and customization",
      "Maintaining backward compatibility",
    ],
    solutions: [
      "Built on Radix UI primitives with custom styling",
      "Implemented CSS custom properties for theming",
      "Established semantic versioning with automated changelog",
    ],
    results: [
      "100% accessibility score on all components",
      "Adopted by 5 internal products",
      "30% reduction in UI development time",
    ],
    techStack: [
      { category: "Core", items: ["React", "TypeScript", "Radix UI"] },
      { category: "Styling", items: ["Tailwind CSS", "CSS Variables"] },
      { category: "Tooling", items: ["Storybook", "Chromatic", "Changesets"] },
    ],
    gallery: [
      "/projects/design-system-1.png",
      "/projects/design-system-2.png",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
