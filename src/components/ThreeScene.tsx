"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import { Box, Maximize2 } from "lucide-react";

function PlaceholderGeometry() {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh rotation={[0.5, 0.5, 0]}>
        <torusKnotGeometry args={[1, 0.3, 128, 16]} />
        <meshStandardMaterial
          color="#ffffff"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <PlaceholderGeometry />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
}

function LoadingFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="relative w-32 h-32 animate-float">
        {/* Artistic representation of a 3D object placeholder */}
        <div className="absolute inset-0 border border-[var(--card-border-hover)] rotate-45 transform"></div>
        <div className="absolute inset-2 border border-[var(--card-border)] rotate-[60deg] transform"></div>
        <div className="absolute inset-4 border border-[var(--card-border)] rotate-[15deg] transform backdrop-blur-sm opacity-50"></div>
        <Box
          className="text-[var(--text-muted)] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          size={32}
          strokeWidth={1.5}
        />
      </div>
    </div>
  );
}

export default function ThreeScene() {
  return (
    <div className="group relative col-span-1 md:col-span-1 lg:col-span-2 row-span-2 bg-[var(--background)] border border-[var(--card-border)] rounded-3xl overflow-hidden hover:border-[var(--card-border-hover)] transition-colors duration-300">
      <div className="absolute inset-0 w-full h-full cursor-move">
        <Suspense fallback={<LoadingFallback />}>
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
            <Scene />
          </Canvas>
        </Suspense>

        {/* UI Overlay for the 3D space */}
        <div className="absolute bottom-6 left-6 pointer-events-none">
          <div className="text-xs font-medium text-[var(--text-primary)] tracking-tight transition-colors duration-300">
            Interactive Scene
          </div>
          <div className="text-[10px] text-[var(--text-muted)] font-mono mt-1 transition-colors duration-300">
            THREE.JS / WEBGL
          </div>
        </div>

        <div className="absolute top-6 right-6">
          <Maximize2
            className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            size={16}
            strokeWidth={1.5}
          />
        </div>
      </div>
    </div>
  );
}
