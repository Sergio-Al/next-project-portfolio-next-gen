import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import WorkPageClient from "./WorkPageClient";

export const metadata: Metadata = {
  title: "Work | Developer Portfolio",
  description: "A collection of projects I've built, from client work to personal experiments.",
};

export default function WorkPage() {
  return (
    <div className="text-neutral-300 antialiased min-h-screen selection:bg-neutral-800 selection:text-white">
      <CursorGlow />
      <div className="fixed inset-0 pointer-events-none z-0 bg-grid"></div>
      
      <Navigation />
      
      <WorkPageClient />
      
      <Footer />
      
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[100px] bg-purple-500/20 blur-[100px] pointer-events-none rounded-full"></div>
    </div>
  );
}
