"use client";

import React from "react";
import { skillsData } from "@/data/skills";
import { FullStackAnchorCard } from "./FullStackAnchorCard";
import { SkillCard } from "./SkillCard";
import { TechConstellation } from "./TechConstellation";
import { Reveal } from "@/components/primitives/Reveal";
import { cn } from "@/lib/utils";

export interface SkillBentoGridProps {
  className?: string;
}

export const SkillBentoGrid: React.FC<SkillBentoGridProps> = ({ className }) => {
  return (
    <div className={cn("space-y-6 sm:space-y-8 font-sans", className)}>
      {/* Balanced Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
        {/* 1. Core Full-Stack Anchor Card (Col-span 2 on desktop) */}
        <div className="relative col-span-1 md:col-span-2 lg:col-span-2 hover:z-30 focus-within:z-30">
          <Reveal variant="fade-up" delay={0.05} className="h-full">
            <FullStackAnchorCard />
          </Reveal>
        </div>

        {/* 2. Programming Languages Card */}
        <div className="relative col-span-1 hover:z-30 focus-within:z-30">
          <Reveal variant="fade-up" delay={0.08} className="h-full">
            <SkillCard
              category={skillsData.languages}
              badgeVariant="accent"
              spotlightColor="rgba(139, 92, 246, 0.16)"
            />
          </Reveal>
        </div>

        {/* 3. Frontend Engineering */}
        <div className="relative col-span-1 hover:z-30 focus-within:z-30">
          <Reveal variant="fade-up" delay={0.1} className="h-full">
            <SkillCard
              category={skillsData.frontend}
              badgeVariant="default"
              spotlightColor="rgba(139, 92, 246, 0.14)"
            />
          </Reveal>
        </div>

        {/* 4. Backend & Systems */}
        <div className="relative col-span-1 hover:z-30 focus-within:z-30">
          <Reveal variant="fade-up" delay={0.12} className="h-full">
            <SkillCard
              category={skillsData.backend}
              badgeVariant="default"
              spotlightColor="rgba(99, 102, 241, 0.14)"
            />
          </Reveal>
        </div>

        {/* 5. Real-Time Systems */}
        <div className="relative col-span-1 hover:z-30 focus-within:z-30">
          <Reveal variant="fade-up" delay={0.14} className="h-full">
            <SkillCard
              category={skillsData.realtime}
              badgeVariant="accent"
              spotlightColor="rgba(34, 197, 94, 0.12)"
            />
          </Reveal>
        </div>

        {/* 6. Databases & Storage */}
        <div className="relative col-span-1 hover:z-30 focus-within:z-30">
          <Reveal variant="fade-up" delay={0.16} className="h-full">
            <SkillCard
              category={skillsData.database}
              badgeVariant="default"
              spotlightColor="rgba(59, 130, 246, 0.14)"
            />
          </Reveal>
        </div>

        {/* 7. Tools & Delivery */}
        <div className="relative col-span-1 hover:z-30 focus-within:z-30">
          <Reveal variant="fade-up" delay={0.18} className="h-full">
            <SkillCard
              category={skillsData.tools}
              badgeVariant="default"
              spotlightColor="rgba(168, 85, 247, 0.12)"
            />
          </Reveal>
        </div>

        {/* 8. Core Computer Science */}
        <div className="relative col-span-1 hover:z-30 focus-within:z-30">
          <Reveal variant="fade-up" delay={0.2} className="h-full">
            <SkillCard
              category={skillsData.coreCS}
              badgeVariant="default"
              spotlightColor="rgba(139, 92, 246, 0.14)"
            />
          </Reveal>
        </div>
      </div>

      {/* Interactive Architecture Constellation */}
      <Reveal variant="fade-up" delay={0.22}>
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-1">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" aria-hidden="true" />
            <h3 className="text-xs font-semibold tracking-wider uppercase text-gray-400 font-sans">
              Architecture Constellation
            </h3>
          </div>

          <TechConstellation />

          <p className="text-xs text-gray-400 font-sans text-center">
            Hover nodes to trace full-stack architecture relationships
          </p>
        </div>
      </Reveal>
    </div>
  );
};
