# Developer Portfolio

A modern, animated developer portfolio built with Next.js 16, React 19, and Tailwind CSS v4. Features a bento grid layout, interactive 3D scene, cursor effects, and smooth page transitions.

![Next.js](https://img.shields.io/badge/Next.js-16.1.1-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.3-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38B2AC?style=flat-square&logo=tailwind-css)

## ✨ Features

- **Bento Grid Layout** - Modern card-based layout with responsive design
- **3D Interactive Scene** - Three.js powered torus knot with OrbitControls
- **Cursor Glow Effect** - Purple/blue gradient following the cursor
- **Card Spotlight** - Radial gradient spotlight on card hover
- **Page Transitions** - Smooth fade and slide animations between pages
- **Scroll Animations** - Elements animate in when scrolled into view
- **Tech Dependency Graph** - Interactive React Flow visualization of tech stack
- **Dark Theme** - Sleek dark mode design with subtle gradients

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Bento grid with hero, 3D scene, projects, and about section |
| Work | `/work` | Project listing with featured and other projects |
| Project | `/work/[slug]` | Individual project case study with details |
| Stack | `/stack` | Technology categories and interactive dependency graph |

## 🛠 Tech Stack

### Core
- **Next.js 16.1.1** - React framework with App Router
- **React 19.2.3** - UI library
- **TypeScript 5** - Type safety
- **Tailwind CSS v4** - Utility-first styling

### Libraries
- **three** + **@react-three/fiber** + **@react-three/drei** - 3D graphics
- **framer-motion** - Animations and page transitions
- **@xyflow/react** - Interactive node-based graphs
- **lucide-react** - Icon library

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- bun, npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/my-next-gen.git
   cd my-next-gen
   ```

2. **Install dependencies**
   ```bash
   # Using bun (recommended)
   bun install

   # Or using npm
   npm install

   # Or using yarn
   yarn install

   # Or using pnpm
   pnpm install
   ```

3. **Run the development server**
   ```bash
   bun dev
   # or
   npm run dev
   ```

4. **Open in browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home page
│   ├── layout.tsx            # Root layout with metadata
│   ├── globals.css           # Global styles & custom CSS
│   ├── HomePageClient.tsx    # Home page client component
│   ├── work/
│   │   ├── page.tsx          # Work listing page
│   │   ├── WorkPageClient.tsx
│   │   └── [slug]/
│   │       ├── page.tsx      # Dynamic project page
│   │       └── ProjectPageClient.tsx
│   └── stack/
│       ├── page.tsx          # Stack page
│       └── StackPageClient.tsx
├── components/
│   ├── Navigation.tsx        # Header navigation
│   ├── Footer.tsx            # Footer component
│   ├── BentoGrid.tsx         # Grid layout wrapper
│   ├── ThreeScene.tsx        # 3D canvas component
│   ├── CursorGlow.tsx        # Cursor follower effect
│   ├── CardSpotlight.tsx     # Card hover spotlight
│   ├── PageTransition.tsx    # Page animation wrapper
│   ├── ScrollReveal.tsx      # Scroll-triggered animations
│   ├── TechGraph.tsx         # React Flow tech graph
│   ├── AboutSection.tsx      # About section component
│   └── cards/
│       ├── HeroCard.tsx      # Main intro card
│       ├── ProjectCard.tsx   # Project preview cards
│       ├── TechStackCard.tsx # Tech icons card
│       ├── SocialCard.tsx    # Social media card
│       ├── StatsCard.tsx     # Stats display card
│       └── ThemeToggle.tsx   # Theme toggle card
└── data/
    ├── projects.ts           # Project data & case studies
    └── stack.ts              # Technology categories
```

## 📝 Scripts

| Command | Description |
|---------|-------------|
| `bun dev` | Start development server |
| `bun build` | Build for production |
| `bun start` | Start production server |
| `bun lint` | Run ESLint |

## 🎨 Customization

### Personal Information

1. **About Section** - Edit `src/components/AboutSection.tsx`
   - Update name, bio, location, experience
   - Modify highlights and experience timeline

2. **Hero Card** - Edit `src/components/cards/HeroCard.tsx`
   - Change headline and description
   - Update CTA buttons

3. **Navigation** - Edit `src/components/Navigation.tsx`
   - Update logo/brand name
   - Modify navigation links

### Projects

Edit `src/data/projects.ts` to add your projects:

```typescript
{
  slug: "your-project",
  title: "Project Title",
  description: "Short description",
  longDescription: "Detailed description...",
  tags: ["Next.js", "TypeScript"],
  year: "2024",
  role: "Full Stack Developer",
  duration: "3 months",
  challenge: "The challenge...",
  solution: "The solution...",
  results: ["Result 1", "Result 2"],
  features: [
    { title: "Feature", description: "Description" }
  ],
  techStack: ["React", "Node.js"],
  featured: true,
  liveUrl: "https://example.com",
  githubUrl: "https://github.com/..."
}
```

### Tech Stack

Edit `src/data/stack.ts` to update your technologies:

```typescript
{
  id: "frontend",
  name: "Frontend",
  description: "UI technologies",
  technologies: [
    { name: "React", proficiency: "expert", years: 5 },
    { name: "TypeScript", proficiency: "advanced", years: 3 }
  ]
}
```

### Styling

- **Colors** - Modify Tailwind classes throughout components
- **Animations** - Adjust `framer-motion` variants in client components
- **3D Scene** - Customize `src/components/ThreeScene.tsx`

## 🔧 Configuration Files

| File | Purpose |
|------|---------|
| `next.config.ts` | Next.js configuration |
| `tsconfig.json` | TypeScript configuration |
| `postcss.config.mjs` | PostCSS configuration |
| `eslint.config.mjs` | ESLint configuration |

## 📱 Responsive Design

The portfolio is fully responsive:
- **Mobile** - Single column layout, simplified navigation
- **Tablet** - 3-column bento grid
- **Desktop** - 4-column bento grid with full features

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms

```bash
# Build the project
bun build

# The output will be in .next folder
# Follow your platform's deployment guide for Next.js
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using Next.js, React, and Tailwind CSS
