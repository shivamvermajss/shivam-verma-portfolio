"use client";

import React, { useRef } from "react";
import { Badge } from "@/components/primitives/Badge";
import { Reveal } from "@/components/primitives/Reveal";
import { portfolioData } from "@/data/portfolioData";
import { ArrowRight, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AboutStoryProps {
  className?: string;
  onOpenResume?: (triggerEl?: HTMLElement) => void;
}

export const AboutStory: React.FC<AboutStoryProps> = ({
  className,
  onOpenResume,
}) => {
  const about = portfolioData.about!;
  const resumeTriggerRef = useRef<HTMLButtonElement>(null);

  const handleContactClick = () => {
    const contact = document.getElementById("contact");
    if (contact) {
      contact.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={cn("space-y-6 font-sans", className)}>
      {/* Section Eyebrow & Heading */}
      <Reveal variant="fade-up">
        <div className="space-y-3.5">
          <div className="flex items-center gap-2">
            <Badge variant="accent" dot className="font-sans">
              {about.eyebrow}
            </Badge>
          </div>

          <h2 className="text-section-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F5F7] leading-tight font-sans">
            {about.heading.line1}{" "}
            <span className="gradient-accent-text font-extrabold">
              {about.heading.line2}
            </span>
          </h2>
        </div>
      </Reveal>

      {/* Bio Paragraph */}
      <Reveal variant="fade-up" delay={0.04}>
        <div className="text-body text-sm sm:text-base text-gray-300 leading-relaxed font-sans">
          {about.introParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </Reveal>

      {/* Compact 2x2 Quick Facts Grid */}
      <Reveal variant="fade-up" delay={0.08}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {about.attributes.map((attr) => (
            <div
              key={attr.label}
              className="rounded-xl bg-[#0d0d11]/85 border border-white/[0.08] px-4 py-3.5 space-y-1 hover:border-indigo-500/25 transition-colors"
            >
              <span className="block font-sans text-xs font-medium text-gray-400">
                {attr.label}
              </span>
              <span className="block font-sans text-sm font-semibold text-white leading-snug">
                {attr.value}
              </span>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Action Buttons */}
      <Reveal variant="fade-up" delay={0.12}>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={handleContactClick}
            aria-label="Scroll to contact section"
            className="inline-flex items-center gap-2 bg-white text-black hover:bg-gray-100 font-sans font-medium text-sm rounded-full px-5 py-2.5 transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
          >
            <span>Connect &amp; Collaborate</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          {onOpenResume && (
            <button
              ref={resumeTriggerRef}
              type="button"
              id="resume-open-trigger"
              onClick={() => onOpenResume(resumeTriggerRef.current ?? undefined)}
              aria-label="Open resume quick view"
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-sans font-medium text-sm rounded-full px-5 py-2.5 transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
            >
              <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>View Resume</span>
            </button>
          )}
        </div>
      </Reveal>
    </div>
  );
};
