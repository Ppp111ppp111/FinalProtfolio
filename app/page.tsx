"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import TechMarquee from "@/components/sections/TechMarquee";
import Achievements from "@/components/sections/Achievements";
import LearningJourney from "@/components/sections/LearningJourney";
import Blog from "@/components/sections/Blog";
import Contact from "@/components/sections/Contact";
import OpenSource from "@/components/sections/OpenSource";
import ScrollProgress from "@/components/common/ScrollProgress";

// Lazy load heavy client-only components
const CustomCursor = dynamic(() => import("@/components/common/CustomCursor"), {
  ssr: false,
});
const LoadingScreen = dynamic(() => import("@/components/common/LoadingScreen"), {
  ssr: false,
});
const CommandPalette = dynamic(
  () => import("@/components/common/CommandPalette"),
  { ssr: false }
);

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <TechMarquee />
        <OpenSource />
        <Achievements />
        <LearningJourney />
        <Blog />
        <Contact />
      </main>

      <Footer />
      <CommandPalette />
    </>
  );
}
