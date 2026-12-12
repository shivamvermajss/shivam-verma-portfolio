"use client";

import React from "react";
import { BentoTiltWrapper } from "./BentoTiltWrapper";
import { portfolioData } from "@/data/portfolioData";
import { MapPin, Code2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface IdentityCardProps {
  className?: string;
  isActive?: boolean;
  isConnected?: boolean;
  onHoverChange?: (isHovered: boolean) => void;
}

export const IdentityCard: React.FC<IdentityCardProps> = ({
  className,
  isActive = false,
  isConnected = false,
  onHoverChange,
}) => {
  const { personal } = portfolioData;
  const availabilityLabel =
    typeof personal.availability === "string"
      ? personal.availability
      : personal.availability.label;

  return (
    <BentoTiltWrapper
      cardId="identity"
      isActive={isActive}
      isConnected={isConnected}
      onHoverChange={onHoverChange}
      spotlightColor="rgba(99, 102, 241, 0.22)"
      spotlightSize={380}
      className={cn("w-full h-full", className)}
    >
      <article
        aria-label={`Developer Identity: ${personal.name}`}
        className="relative h-full rounded-[24px] p-6 sm:p-7 flex flex-col justify-between overflow-hidden font-sans"
      >
        {/* Subtle decorative atmosphere */}
        <div
          className={cn(
            "pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-indigo-500/15 blur-3xl transition-opacity duration-300",
            isActive ? "opacity-100" : isConnected ? "opacity-75" : "opacity-40"
          )}
          aria-hidden="true"
        />

        <div className="space-y-4">
          {/* Header Row: Monogram & Status Pill */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
            <div className="flex items-center gap-3.5">
              {/* SV Monogram Badge */}
              <div
                className={cn(
                  "relative flex items-center justify-center w-12 h-12 rounded-2xl gradient-primary text-white font-sans font-bold text-base shadow-accent shrink-0 transition-transform duration-200",
                  isActive && "scale-105"
                )}
              >
                <span>SV</span>
                <div
                  className={cn(
                    "absolute inset-0 rounded-2xl border pointer-events-none transition-colors duration-200",
                    isActive ? "border-white/40 shadow-[0_0_12px_rgba(255,255,255,0.3)]" : "border-white/25"
                  )}
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3
                  className={cn(
                    "font-sans text-xl sm:text-2xl font-bold tracking-tight transition-colors duration-200",
                    isActive ? "text-white" : "text-[#F5F5F7]"
                  )}
                >
                  {personal.name}
                </h3>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-indigo-300 font-sans">
                  <Code2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" aria-hidden="true" />
                  <span>{personal.title}</span>
                </div>
              </div>
            </div>

            <span
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium font-sans bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 shrink-0 transition-all duration-200",
                isActive && "border-emerald-500/40 shadow-[0_0_12px_rgba(34,197,94,0.2)]"
              )}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              <span>{availabilityLabel}</span>
            </span>
          </div>

          {/* Subtitle */}
          <p className="font-sans text-sm text-gray-300 leading-relaxed">
            {personal.tagline}
          </p>
        </div>

        {/* Footer: Location & Role */}
        <div className="pt-4 mt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs font-sans text-gray-400">
          <span className="flex items-center gap-1.5 text-gray-300">
            <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" aria-hidden="true" />
            <span>{personal.location}</span>
          </span>

          <span
            className={cn(
              "flex items-center gap-1.5 transition-colors duration-200",
              isActive || isConnected ? "text-indigo-300" : "text-gray-300"
            )}
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" aria-hidden="true" />
            <span>Full-Stack Engineer</span>
          </span>
        </div>
      </article>
    </BentoTiltWrapper>
  );
};
