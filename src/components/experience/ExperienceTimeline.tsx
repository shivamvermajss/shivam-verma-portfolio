"use client";

import React from "react";
import { experienceData } from "@/data/experience";
import { ExperienceCard } from "./ExperienceCard";
import { Reveal } from "@/components/primitives/Reveal";
import { cn } from "@/lib/utils";

export interface ExperienceTimelineProps {
  className?: string;
}

export const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({ className }) => {
  return (
    <div className={cn("relative overflow-hidden font-sans", className)}>
      {/* Vertical Timeline Rail & Cards */}
      <div className="relative pl-6 sm:pl-8 md:pl-10 space-y-6 sm:space-y-8">
        {/* Vertical Timeline Connector Line */}
        <div
          className="absolute left-[11px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-indigo-500 via-purple-500/40 to-transparent"
          aria-hidden="true"
        />

        {experienceData.map((item, idx) => (
          <div key={item.id} className="relative">
            {/* Timeline Node */}
            {item.isCurrent ? (
              <div
                className="absolute -left-6 sm:-left-8 md:-left-10 top-6 flex items-center justify-center w-6 h-6 rounded-full bg-indigo-950 border-2 border-indigo-400 shadow-[0_0_16px_rgba(99,102,241,0.55)] z-10"
                aria-hidden="true"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
            ) : (
              <div
                className="absolute -left-6 sm:-left-8 md:-left-10 top-6 flex items-center justify-center w-6 h-6 rounded-full bg-[#0d0d11] border-2 border-white/25 z-10"
                aria-hidden="true"
              >
                <span className="w-2 h-2 rounded-full bg-indigo-400/80" />
              </div>
            )}

            <Reveal variant="fade-up" delay={idx * 0.08}>
              <ExperienceCard item={item} />
            </Reveal>
          </div>
        ))}
      </div>
    </div>
  );
};
