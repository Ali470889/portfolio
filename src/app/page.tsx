'use client';

import React from 'react';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { HeroSection } from '@/components/hero/HeroSection';
import { VisionSection } from '@/components/vision/VisionSection';
import { SkillsSection } from '@/components/skills/SkillsSection';
import { ProjectsSection } from '@/components/projects/ProjectsSection';
import { ProcessSection } from '@/components/process/ProcessSection';
import { ExperienceSection } from '@/components/experience/ExperienceSection';
import { ContactSection } from '@/components/contact/ContactSection';

export default function Home() {
  useSmoothScroll();

  return (
    <div className="relative min-h-screen bg-[#0A0A0C] text-[#F5F5F5] overflow-x-hidden">
      {/* Hero Section */}
      <HeroSection />

      {/* Engineering Vision & Philosophy Manifesto */}
      <VisionSection />

      {/* Skills Matrix Bento Grid */}
      <SkillsSection />

      {/* Production Case Studies & System Architecture Showcase */}
      <ProjectsSection />

      {/* Systematic Methodology Pipeline */}
      <ProcessSection />

      {/* Career Milestones & Impact History */}
      <ExperienceSection />

      {/* Communication Channel & Contact */}
      <ContactSection />
    </div>
  );
}
