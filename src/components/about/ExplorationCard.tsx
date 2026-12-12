"use client";

import React from "react";
import { Spotlight } from "@/components/primitives/Spotlight";
import { ExplorationCard as ExplorationCardType } from "@/types/portfolio";
import { Layers, GitBranch, Compass, RefreshCw, Code2, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  Layers,
  GitBranch,
  Compass,
  RefreshCw,
  Code2,
};

export interface ExplorationCardProps {
  card: ExplorationCardType;
  className?: string;
}

export const ExplorationCard: React.FC<ExplorationCardProps> = ({
  card,
  className,
}) => {
  const Icon = ICON_MAP[card.iconName] || Layers;

  return (
    <Spotlight
      color="rgba(99, 102, 241, 0.14)"
      size={240}
      className={cn("w-full h-full rounded-2xl", className)}
    >
      <article
        aria-label={`${card.title}: ${card.description}`}
        className={cn(
          "group relative h-full rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 overflow-hidden font-sans",
          "bg-[#0d0d11]/85 border border-white/[0.08] shadow-card",
          "transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-indigo-500/30 hover:shadow-[0_0_24px_-8px_rgba(99,102,241,0.2)]"
        )}
      >
        <div className="space-y-2">
          {/* Top Row: Icon + Title */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
              <Icon className="w-3.5 h-3.5 text-indigo-400 group-hover:text-indigo-300 transition-colors" aria-hidden="true" />
            </div>
            <h4 className="font-sans text-sm font-bold text-white tracking-tight">
              {card.title}
            </h4>
          </div>

          {/* Description */}
          <p className="font-sans text-xs sm:text-[13px] text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
            {card.description}
          </p>
        </div>
      </article>
    </Spotlight>
  );
};
