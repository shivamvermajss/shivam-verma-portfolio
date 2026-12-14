"use client";

import React, { useState } from "react";
import { SkillItem } from "@/data/skills";
import { cn } from "@/lib/utils";
import {
  Binary,
  Braces,
  Coffee,
  Cpu,
  Database,
  Layers,
  Radio,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";

export interface SkillChipProps {
  skill: SkillItem;
  className?: string;
}

const getSkillIcon = (skill: SkillItem) => {
  const iconClasses = "w-3.5 h-3.5 shrink-0";

  if (skill.category === "languages") {
    switch (skill.id) {
      case "js":
        return <Braces className={cn(iconClasses, "text-amber-400")} />;
      case "ts":
        return <Braces className={cn(iconClasses, "text-blue-400")} />;
      case "java":
        return <Coffee className={cn(iconClasses, "text-orange-400")} />;
      case "python":
        return <Terminal className={cn(iconClasses, "text-sky-400")} />;
      case "c":
        return <Cpu className={cn(iconClasses, "text-purple-400")} />;
      case "sql":
        return <Database className={cn(iconClasses, "text-blue-400")} />;
      default:
        return <Sparkles className={cn(iconClasses, "text-purple-300")} />;
    }
  }

  switch (skill.category) {
    case "frontend":
      return <Layers className={cn(iconClasses, "text-indigo-400")} />;
    case "backend":
      return <Server className={cn(iconClasses, "text-purple-400")} />;
    case "database":
      return <Database className={cn(iconClasses, "text-blue-400")} />;
    case "realtime":
      return <Radio className={cn(iconClasses, "text-emerald-400")} />;
    case "tools":
      return <Wrench className={cn(iconClasses, "text-gray-400")} />;
    case "coreCS":
      return <Binary className={cn(iconClasses, "text-violet-400")} />;
    default:
      return <Sparkles className={cn(iconClasses, "text-purple-300")} />;
  }
};

export const SkillChip: React.FC<SkillChipProps> = ({ skill, className }) => {
  const [isHovered, setIsHovered] = useState(false);
  const isCore = Boolean(skill.isCore);
  const hasLevel = typeof skill.level === "number";

  const ariaLabel = [
    skill.name,
    skill.levelLabel ? `(${skill.levelLabel})` : null,
    skill.description ? `: ${skill.description}` : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      tabIndex={0}
      role="listitem"
      aria-label={ariaLabel}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      className={cn(
        "group relative inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs sm:text-[13px] font-sans font-medium",
        "transition-all duration-200 ease-out cursor-default select-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/70 focus-visible:border-purple-400",
        "hover:-translate-y-0.5 hover:border-purple-500/35 hover:text-white",
        isCore
          ? "bg-purple-500/[0.1] border border-purple-500/25 text-white hover:bg-purple-500/[0.16]"
          : "bg-white/[0.04] border border-white/[0.08] text-gray-200 hover:bg-white/[0.08]",
        className
      )}
    >
      <span className="shrink-0 transition-transform duration-200 group-hover:scale-110">
        {getSkillIcon(skill)}
      </span>

      <span className={cn("tracking-tight", isCore ? "font-semibold text-white" : "font-medium text-gray-200 group-hover:text-white")}>
        {skill.name}
      </span>

      {hasLevel && (
        <span
          className="inline-flex items-center gap-0.5 ml-0.5"
          aria-hidden="true"
        >
          {[1, 2, 3, 4].map((step) => (
            <span
              key={step}
              className={cn(
                "w-1 h-1 rounded-full transition-colors duration-200",
                step <= (skill.level ?? 0)
                  ? "bg-purple-400 group-hover:bg-purple-300"
                  : "bg-white/15"
              )}
            />
          ))}
        </span>
      )}

      {/* Accessible Hover Tooltip */}
      {(skill.description || skill.levelLabel) && (
        <div
          role="tooltip"
          aria-hidden={!isHovered}
          className={cn(
            "pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-30",
            "w-max max-w-[220px] px-3 py-1.5 rounded-lg text-xs font-sans font-normal text-center leading-snug text-gray-100",
            "bg-[#13131b]/95 border border-white/10 shadow-xl backdrop-blur-md",
            "transition-all duration-200 ease-out",
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
          )}
        >
          {skill.levelLabel && (
            <span className="font-semibold text-purple-300">{skill.levelLabel} · </span>
          )}
          {skill.description}
          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-[#13131b]" />
        </div>
      )}
    </div>
  );
};
