"use client";

import React from "react";
import { SkillCategory } from "@/data/skills";
import { Spotlight } from "@/components/primitives/Spotlight";
import { SkillChip } from "./SkillChip";
import { cn } from "@/lib/utils";

export interface SkillCardProps {
  category: SkillCategory;
  className?: string;
  colSpanClasses?: string;
  spotlightColor?: string;
  badgeVariant?: "default" | "accent" | "outline" | "success";
}

export const SkillCard: React.FC<SkillCardProps> = ({
  category,
  className,
  colSpanClasses = "col-span-1",
  spotlightColor = "rgba(139, 92, 246, 0.14)",
  badgeVariant = "default",
}) => {
  const isAccent = badgeVariant === "accent";

  return (
    <Spotlight
      color={spotlightColor}
      size={340}
      allowOverflow
      className={cn("w-full h-full rounded-2xl hover:z-30 focus-within:z-30", colSpanClasses, className)}
    >
      <article
        aria-label={`${category.title} Skills`}
        className={cn(
          "relative flex flex-col h-full justify-start gap-4 overflow-visible font-sans",
          "bg-[#0d0d11]/80 border border-white/5 rounded-2xl p-5 sm:p-6",
          "hover:border-purple-500/20 hover:shadow-[0_0_28px_-10px_rgba(168,85,247,0.18)] transition-all duration-300"
        )}
      >
        {/* Subtle Category Tag */}
        <div className="flex items-center">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium font-sans",
              isAccent
                ? "bg-purple-500/10 text-purple-300 border border-purple-500/20"
                : "bg-white/[0.04] text-gray-300 border border-white/10"
            )}
          >
            {category.eyebrow}
          </span>
        </div>

        {/* Title & Role Description */}
        <div className="space-y-1.5">
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-sans">
            {category.title}
          </h3>
          <p className="text-sm leading-relaxed text-gray-400 font-sans">
            {category.description}
          </p>
        </div>

        {/* Skills List */}
        <div className="pt-4 border-t border-white/5">
          <div className="flex flex-wrap gap-2" role="list">
            {category.skills.map((skill) => (
              <SkillChip key={skill.id} skill={skill} />
            ))}
          </div>
        </div>
      </article>
    </Spotlight>
  );
};
