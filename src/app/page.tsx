"use client";

import { useRef } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingBlobs } from "@/components/animations/FloatingBlobs";
import { useMiniMeltsAnimations } from "@/components/animations/useMiniMeltsAnimations";
import { Hero } from "@/components/sections/Hero";
import { AuthorityStrip } from "@/components/sections/AuthorityStrip";
import { TechSection } from "@/components/sections/TechSection";
import { ServisGrid } from "@/components/sections/ServisGrid";
import { FlavorGrid } from "@/components/sections/FlavorGrid";

export default function Home() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  useMiniMeltsAnimations(containerRef);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Navbar />
      <FloatingBlobs />
      <main ref={containerRef} id="main-content">
        <Hero />
        <TechSection />
        <AuthorityStrip />
        <ServisGrid />
        <FlavorGrid />
      </main>
      <Footer />
    </div>
  );
}
