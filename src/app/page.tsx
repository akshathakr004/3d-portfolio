"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/animated-background";
import ProjectsSection from "@/components/sections/projects";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";
import SectionWrapper from "@/components/ui/section-wrapper";
import { SectionHeader } from "@/components/sections/section-header";

function MainPage() {
  return (
    <SmoothScroll>
      <AnimatedBackground />
      <main className={cn("bg-slate-100 dark:bg-transparent canvas-overlay-mode")}>
        <HeroSection />
        <SectionWrapper id="about" className="mx-auto flex min-h-[60vh] max-w-7xl items-center px-4 py-24">
          <div className="mx-auto grid w-full max-w-5xl gap-10 md:grid-cols-[1fr_1.2fr] md:items-end">
            <SectionHeader id="about" title="A little about me" />
            <div className="space-y-5 text-lg leading-8 text-muted-foreground">
              <p>
                I&apos;m Akshatha Krishnapur, a UI/UX designer and visual artist. I enjoy shaping clear digital experiences and creating character-focused artwork.
              </p>
              <p>
                This portfolio brings my product design, illustration, cursor concepts, and cover design together in one place.
              </p>
            </div>
          </div>
        </SectionWrapper>
        <ProjectsSection />
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}

export default MainPage;
