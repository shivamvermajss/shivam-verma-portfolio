"use client";

import React from "react";
import { skillsData } from "@/data/skills";
import { Spotlight } from "@/components/primitives/Spotlight";
import { SkillChip } from "./SkillChip";
import { cn } from "@/lib/utils";

export interface FullStackAnchorCardProps {
  className?: string;
}

export const FullStackAnchorCard: React.FC<FullStackAnchorCardProps> = ({ className }) => {
  const fullstackCategory = skillsData.fullstack;

  return (
    <Spotlight
      color="rgba(139, 92, 246, 0.16)"
      size={380}
      allowOverflow
      className={cn("w-full h-full rounded-2xl hover:z-30 focus-within:z-30", className)}
    >
      <article
        aria-label="Core Full-Stack Development Competency"
        className={cn(
          "relative flex flex-col h-full justify-start gap-4 overflow-visible font-sans",
          "bg-[#0d0d11]/80 border border-white/5 rounded-2xl p-5 sm:p-6",
          "hover:border-purple-500/20 hover:shadow-[0_0_30px_-10px_rgba(168,85,247,0.2)] transition-all duration-300"
        )}
      >
        {/* Subtle Category Tag */}
        <div className="flex items-center">
          <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium font-sans bg-purple-500/10 text-purple-300 border border-purple-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" aria-hidden="true" />
            {fullstackCategory.eyebrow}
          </span>
        </div>

        {/* Single-Line Impactful Heading & Description */}
        <div className="space-y-2">
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
            {fullstackCategory.title}
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed font-sans max-w-2xl">
            {fullstackCategory.description}
          </p>
        </div>

        {/* Primary Full-Stack Toolkit */}
        <div className="pt-4 border-t border-white/5 space-y-2.5">
          <div className="text-xs font-medium text-gray-400 font-sans">
            Core Toolkit
          </div>
          <div className="flex flex-wrap gap-2" role="list">
            {fullstackCategory.skills.map((skill) => (
              <SkillChip key={skill.id} skill={skill} />
            ))}
          </div>
        </div>
      </article>
    </Spotlight>
  );
};
