"use client";

import React from "react";
import { ExplorationCard as ExplorationCardType } from "@/types/portfolio";
import { ExplorationCard } from "./ExplorationCard";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ExplorationGridProps {
  cards: ExplorationCardType[];
  heading?: {
    title: string;
    subtitle: string;
  };
  className?: string;
}

export const ExplorationGrid: React.FC<ExplorationGridProps> = ({
  cards,
  heading = {
    title: "How I Build & Explore",
    subtitle: "Core engineering principles behind how I design and ship software.",
  },
  className,
}) => {
  return (
    <div className={cn("space-y-3 pt-1 font-sans", className)}>
      {/* Clean subsection header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 px-0.5">
        <div className="flex items-center gap-2 text-sm font-semibold text-white font-sans">
          <Compass className="w-4 h-4 text-indigo-400 shrink-0" aria-hidden="true" />
          <span>{heading.title}</span>
        </div>

        <p className="text-xs font-sans text-gray-400">
          {heading.subtitle}
        </p>
      </div>

      {/* 2x2 Engineering Principles Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-stretch">
        {cards.map((card) => (
          <ExplorationCard key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
};
