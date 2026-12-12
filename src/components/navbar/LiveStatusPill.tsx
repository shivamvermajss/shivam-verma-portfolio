"use client";

import React from "react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { AvailabilityStatus } from "@/types/portfolio";
import { cn } from "@/lib/utils";

export interface LiveStatusPillProps {
  statusText?: string | AvailabilityStatus;
  onClick?: () => void;
  compact?: boolean;
  className?: string;
}

export const LiveStatusPill: React.FC<LiveStatusPillProps> = ({
  statusText = "Available for Work",
  onClick,
  compact = false,
  className,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const label = typeof statusText === "object" ? statusText.label : statusText;

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onClick) {
      onClick();
    } else {
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <a
      href="#contact"
      onClick={handleClick}
      aria-label={`Status: ${label}. Click to jump to contact.`}
      className={cn(
        "group inline-flex items-center gap-2 text-xs font-sans font-medium text-emerald-400 hover:text-emerald-300 transition-colors duration-200 select-none outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-full",
        className
      )}
    >
      {/* Subtle Pulse Beacon */}
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        {!prefersReducedMotion && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70 duration-1000" />
        )}
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_8px_#22C55E]" />
      </span>

      {!compact && <span className="whitespace-nowrap">{label}</span>}
    </a>
  );
};
