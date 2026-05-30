"use client";

import { useCallback, useMemo } from "react";
import {
  ReactFlow,
  Node,
  Edge,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
  NodeProps,
  Handle,
  Position,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

// Custom node component
function TechNode({ data }: NodeProps) {
  const categoryColors: Record<string, string> = {
    frontend: "from-blue-500/20 to-cyan-500/20 border-blue-500/30",
    backend: "from-green-500/20 to-emerald-500/20 border-green-500/30",
    devops: "from-orange-500/20 to-amber-500/20 border-orange-500/30",
    database: "from-purple-500/20 to-violet-500/20 border-purple-500/30",
    tools: "from-pink-500/20 to-rose-500/20 border-pink-500/30",
    core: "from-white/20 to-neutral-500/20 border-white/30",
    security: "from-red-500/20 to-rose-500/20 border-red-500/30",
    integration: "from-teal-500/20 to-emerald-500/20 border-teal-500/30",
  };

  const colorClass = categoryColors[data.category as string] || categoryColors.core;

  return (
    <div
      className={`px-4 py-2 rounded-xl bg-gradient-to-br ${colorClass} border backdrop-blur-sm shadow-lg hover:scale-105 transition-transform cursor-pointer`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-[var(--text-muted)]/50 !border-[var(--text-muted)]/30 !w-2 !h-2"
      />
      <div className="text-center">
        <div className="text-[var(--text-primary)] font-medium text-sm">{data.label}</div>
        {data.subtitle && (
          <div className="text-[var(--text-muted)] text-xs mt-0.5">{data.subtitle}</div>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-[var(--text-muted)]/50 !border-[var(--text-muted)]/30 !w-2 !h-2"
      />
    </div>
  );
}

// Define nodes representing technologies
const initialNodes: Node[] = [
  // Core row
  {
    id: "typescript",
    type: "tech",
    position: { x: 400, y: 0 },
    data: { label: "TypeScript", category: "core", subtitle: "Foundation" },
  },
  // Frontend row
  {
    id: "react",
    type: "tech",
    position: { x: 200, y: 100 },
    data: { label: "React", category: "frontend" },
  },
  {
    id: "nextjs",
    type: "tech",
    position: { x: 400, y: 100 },
    data: { label: "Next.js", category: "frontend", subtitle: "Full Stack" },
  },
  {
    id: "tailwind",
    type: "tech",
    position: { x: 600, y: 100 },
    data: { label: "Tailwind", category: "frontend" },
  },
  // Animation/3D row
  {
    id: "framer",
    type: "tech",
    position: { x: 100, y: 200 },
    data: { label: "Framer Motion", category: "frontend" },
  },
  {
    id: "threejs",
    type: "tech",
    position: { x: 300, y: 200 },
    data: { label: "Three.js", category: "frontend" },
  },
  {
    id: "reactflow",
    type: "tech",
    position: { x: 500, y: 200 },
    data: { label: "React Flow", category: "frontend" },
  },
  // Backend row
  {
    id: "nodejs",
    type: "tech",
    position: { x: 200, y: 320 },
    data: { label: "Node.js", category: "backend" },
  },
  {
    id: "python",
    type: "tech",
    position: { x: 400, y: 320 },
    data: { label: "Python", category: "backend" },
  },
  {
    id: "graphql",
    type: "tech",
    position: { x: 600, y: 320 },
    data: { label: "GraphQL", category: "backend" },
  },
  // Database row
  {
    id: "postgresql",
    type: "tech",
    position: { x: 150, y: 440 },
    data: { label: "PostgreSQL", category: "database" },
  },
  {
    id: "prisma",
    type: "tech",
    position: { x: 350, y: 440 },
    data: { label: "Prisma", category: "database", subtitle: "ORM" },
  },
  {
    id: "redis",
    type: "tech",
    position: { x: 550, y: 440 },
    data: { label: "Redis", category: "database" },
  },
  // DevOps row
  {
    id: "docker",
    type: "tech",
    position: { x: 100, y: 560 },
    data: { label: "Docker", category: "devops" },
  },
  {
    id: "vercel",
    type: "tech",
    position: { x: 300, y: 560 },
    data: { label: "Vercel", category: "devops" },
  },
  {
    id: "aws",
    type: "tech",
    position: { x: 500, y: 560 },
    data: { label: "AWS", category: "devops" },
  },
  {
    id: "github",
    type: "tech",
    position: { x: 700, y: 560 },
    data: { label: "GitHub Actions", category: "devops", subtitle: "CI/CD" },
  },
  // Security row
  {
    id: "owasp",
    type: "tech",
    position: { x: 850, y: 100 },
    data: { label: "OWASP", category: "security", subtitle: "Security" },
  },
  {
    id: "nist",
    type: "tech",
    position: { x: 850, y: 200 },
    data: { label: "NIST", category: "security" },
  },
  {
    id: "iso27k",
    type: "tech",
    position: { x: 850, y: 300 },
    data: { label: "ISO 27001/2/3", category: "security", subtitle: "ISMS" },
  },
  // Integration row
  {
    id: "kafka",
    type: "tech",
    position: { x: 750, y: 440 },
    data: { label: "Apache Kafka", category: "integration", subtitle: "Events" },
  },
  {
    id: "eda",
    type: "tech",
    position: { x: 950, y: 440 },
    data: { label: "Event-Driven", category: "integration", subtitle: "Architecture" },
  },
  {
    id: "edi",
    type: "tech",
    position: { x: 900, y: 560 },
    data: { label: "EDI", category: "integration", subtitle: "B2B" },
  },
  {
    id: "sap",
    type: "tech",
    position: { x: 1100, y: 560 },
    data: { label: "SAP", category: "integration", subtitle: "Enterprise" },
  },
  {
    id: "mq",
    type: "tech",
    position: { x: 1100, y: 440 },
    data: { label: "Message Queues", category: "integration" },
  },
];

// Define connections between technologies
const initialEdges: Edge[] = [
  // TypeScript connections
  { id: "ts-react", source: "typescript", target: "react", animated: true },
  { id: "ts-nextjs", source: "typescript", target: "nextjs", animated: true },
  { id: "ts-nodejs", source: "typescript", target: "nodejs" },
  // React ecosystem
  { id: "react-nextjs", source: "react", target: "nextjs" },
  { id: "react-framer", source: "react", target: "framer" },
  { id: "react-three", source: "react", target: "threejs" },
  { id: "react-flow", source: "react", target: "reactflow" },
  // Next.js connections
  { id: "nextjs-tailwind", source: "nextjs", target: "tailwind" },
  { id: "nextjs-vercel", source: "nextjs", target: "vercel", animated: true },
  { id: "nextjs-nodejs", source: "nextjs", target: "nodejs" },
  // Backend connections
  { id: "nodejs-graphql", source: "nodejs", target: "graphql" },
  { id: "nodejs-prisma", source: "nodejs", target: "prisma" },
  { id: "python-aws", source: "python", target: "aws" },
  // Database connections
  { id: "prisma-pg", source: "prisma", target: "postgresql" },
  { id: "nodejs-redis", source: "nodejs", target: "redis" },
  // DevOps connections
  { id: "docker-aws", source: "docker", target: "aws" },
  { id: "vercel-github", source: "vercel", target: "github" },
  { id: "aws-github", source: "aws", target: "github" },
  // Security connections
  { id: "nextjs-owasp", source: "nextjs", target: "owasp" },
  { id: "owasp-nist", source: "owasp", target: "nist" },
  { id: "nist-iso", source: "nist", target: "iso27k" },
  { id: "aws-nist", source: "aws", target: "nist" },
  // Integration connections
  { id: "nodejs-kafka", source: "nodejs", target: "kafka", animated: true },
  { id: "kafka-eda", source: "kafka", target: "eda", animated: true },
  { id: "eda-mq", source: "eda", target: "mq" },
  { id: "kafka-edi", source: "kafka", target: "edi" },
  { id: "edi-sap", source: "edi", target: "sap" },
  { id: "mq-sap", source: "mq", target: "sap" },
  { id: "aws-kafka", source: "aws", target: "kafka" },
  { id: "redis-kafka", source: "redis", target: "kafka" },
];

const nodeTypes = {
  tech: TechNode,
};

export default function TechGraph() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const defaultEdgeOptions = useMemo(
    () => ({
      style: {
        stroke: "rgba(255, 255, 255, 0.2)",
        strokeWidth: 2,
      },
      type: "smoothstep",
    }),
    []
  );

  return (
    <div className="w-full h-[600px] bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl overflow-hidden">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        defaultEdgeOptions={defaultEdgeOptions}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.5}
        maxZoom={1.5}
        attributionPosition="bottom-left"
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="var(--graph-dots)"
        />
        <Controls
          className="!bg-[var(--card-bg)] !border-[var(--card-border)] !rounded-lg [&>button]:!bg-[var(--background)] [&>button]:!border-[var(--card-border)] [&>button]:!text-[var(--text-primary)] [&>button:hover]:!opacity-80"
          showInteractive={false}
        />
      </ReactFlow>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-[var(--card-bg)] backdrop-blur-sm border border-[var(--card-border)] rounded-lg p-3">
        <div className="text-xs text-[var(--text-muted)] mb-2 font-medium">Legend</div>
        <div className="flex flex-wrap gap-2 max-w-[280px]">
          {[
            { label: "Frontend", color: "bg-blue-500/30" },
            { label: "Backend", color: "bg-green-500/30" },
            { label: "Database", color: "bg-purple-500/30" },
            { label: "DevOps", color: "bg-orange-500/30" },
            { label: "Security", color: "bg-red-500/30" },
            { label: "Integration", color: "bg-teal-500/30" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-1.5">
              <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
              <span className="text-xs text-[var(--text-muted)]">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
