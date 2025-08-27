'use client';

import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import LiquidGlassEffect from "@/components/LiquidGlassEffect";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full">
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Contact />
      <LiquidGlassEffect mode="follow" />
    </main>
  );
}