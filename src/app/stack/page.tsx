import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import StackPageClient from "./StackPageClient";

export const metadata: Metadata = {
  title: "Stack | Developer Portfolio",
  description:
    "The technologies, tools, and frameworks I use to build modern web applications.",
};

export default function StackPage() {
  return (
    <div className="text-neutral-300 antialiased min-h-screen selection:bg-neutral-800 selection:text-white">
      <CursorGlow />
      <div className="fixed inset-0 pointer-events-none z-0 bg-grid"></div>

      <Navigation />

      <StackPageClient />

      <Footer />

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[100px] bg-purple-500/20 blur-[100px] pointer-events-none rounded-full"></div>
    </div>
  );
}
