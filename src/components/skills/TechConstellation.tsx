"use client";

import React, { useMemo, useState } from "react";
import { constellationNodes, ConstellationNode } from "@/data/skills";
import { cn } from "@/lib/utils";
import {
  Braces,
  Cpu,
  Database,
  Layers,
  Lock,
  Radio,
  Server,
  Sparkles,
} from "lucide-react";

export interface TechConstellationProps {
  className?: string;
}

const getNodeIcon = (id: string) => {
  switch (id) {
    case "center-fullstack":
      return <Cpu className="w-4 h-4 text-purple-200 shrink-0" />;
    case "node-react":
      return <Layers className="w-3.5 h-3.5 text-indigo-400 shrink-0" />;
    case "node-node":
    case "node-express":
      return <Server className="w-3.5 h-3.5 text-purple-400 shrink-0" />;
    case "node-mongo":
    case "node-sql":
      return <Database className="w-3.5 h-3.5 text-blue-400 shrink-0" />;
    case "node-socket":
      return <Radio className="w-3.5 h-3.5 text-emerald-400 shrink-0" />;
    case "node-jwt":
      return <Lock className="w-3.5 h-3.5 text-violet-400 shrink-0" />;
    case "node-js":
      return <Braces className="w-3.5 h-3.5 text-amber-400 shrink-0" />;
    default:
      return <Sparkles className="w-3.5 h-3.5 text-purple-300 shrink-0" />;
  }
};

interface ConstellationEdge {
  key: string;
  from: ConstellationNode;
  to: ConstellationNode;
}

export const TechConstellation: React.FC<TechConstellationProps> = ({ className }) => {
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);

  const activeNode = constellationNodes.find((n) => n.id === activeNodeId);
  const activeConnections = activeNode ? activeNode.connections : [];

  const edges = useMemo<ConstellationEdge[]>(() => {
    const nodeMap = new Map(constellationNodes.map((n) => [n.id, n]));
    const seen = new Set<string>();
    const result: ConstellationEdge[] = [];

    for (const node of constellationNodes) {
      for (const targetId of node.connections) {
        const target = nodeMap.get(targetId);
        if (!target) continue;

        const key = [node.id, target.id].sort().join("--");
        if (seen.has(key)) continue;
        seen.add(key);

        result.push({ key, from: node, to: target });
      }
    }

    return result;
  }, []);

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setActiveNodeId(null);
        }
      }}
      className={cn(
        "relative w-full h-[310px] sm:h-[360px] md:h-[380px] rounded-2xl overflow-hidden font-sans",
        "bg-[#0d0d11]/80 border border-white/5 flex items-center justify-center select-none",
        "hover:border-purple-500/20 transition-all duration-300",
        className
      )}
      aria-label="Interactive Full-Stack Technology Constellation"
    >
      {/* Centered Ambient Purple & Blue Gradient Glow */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.14)_0%,rgba(59,130,246,0.06)_45%,transparent_72%)] pointer-events-none"
        aria-hidden="true"
      />

      {/* Subtle Architectural Orbital Rings */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[180px] sm:w-[230px] sm:h-[230px] rounded-full border border-white/[0.04]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] rounded-full border border-white/[0.025]"
        aria-hidden="true"
      />

      {/* SVG Connection Lines */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="constellationLineActive" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#6366F1" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="constellationLineDefault" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {edges.map(({ key, from, to }) => {
          const isLineActive =
            activeNodeId === from.id || activeNodeId === to.id;
          const isDimmed = Boolean(activeNodeId) && !isLineActive;

          return (
            <line
              key={key}
              x1={`${from.x}%`}
              y1={`${from.y}%`}
              x2={`${to.x}%`}
              y2={`${to.y}%`}
              stroke={
                isLineActive
                  ? "url(#constellationLineActive)"
                  : "url(#constellationLineDefault)"
              }
              strokeWidth={isLineActive ? 2.25 : 1.25}
              strokeOpacity={isDimmed ? 0.25 : 1}
              strokeDasharray={isLineActive ? "none" : "4,4"}
              className="transition-all duration-300 ease-out"
            />
          );
        })}
      </svg>

      {/* Interactive Constellation Nodes */}
      {constellationNodes.map((node) => {
        const isHovered = activeNodeId === node.id;
        const isConnectedToActive = activeConnections.includes(node.id);
        const isDimmed =
          Boolean(activeNodeId) && !isHovered && !isConnectedToActive;
        const isCenter = Boolean(node.isCenter);

        return (
          <div
            key={node.id}
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            tabIndex={0}
            role="button"
            aria-label={`${node.name} (${node.category})`}
            aria-pressed={isHovered}
            onMouseEnter={() => setActiveNodeId(node.id)}
            onMouseLeave={() => setActiveNodeId(null)}
            onFocus={() => setActiveNodeId(node.id)}
            onBlur={() => setActiveNodeId(null)}
            onClick={(e) => {
              e.stopPropagation();
              setActiveNodeId(node.id);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveNodeId((prev) => (prev === node.id ? null : node.id));
              }
            }}
            className={cn(
              "absolute z-10 flex flex-col items-center justify-center gap-1",
              "transition-all duration-200 cursor-pointer outline-none",
              "focus-visible:ring-2 focus-visible:ring-purple-500/70 rounded-full",
              isHovered && "scale-105 z-20",
              isDimmed && "opacity-45"
            )}
          >
            {/* Node Pill */}
            <div className="relative flex items-center justify-center">
              {isCenter && (
                <span
                  className="pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-r from-purple-500/35 via-indigo-500/30 to-blue-500/35 blur-md"
                  aria-hidden="true"
                />
              )}
              <div
                className={cn(
                  "relative flex items-center justify-center gap-1.5 sm:gap-2 rounded-full backdrop-blur-md transition-all duration-300 whitespace-nowrap",
                  isCenter
                    ? "px-3.5 py-1.5 sm:px-5 sm:py-2.5 bg-gradient-to-r from-purple-600/30 via-indigo-600/30 to-blue-600/30 border border-purple-400/50 shadow-[0_0_28px_rgba(139,92,246,0.42),0_0_16px_rgba(59,130,246,0.28)] ring-4 ring-purple-500/10"
                    : "px-2.5 py-1 sm:px-3.5 sm:py-1.5 bg-[#12121a]/95 border border-white/10 shadow-md hover:border-purple-400/50 hover:bg-[#181826]",
                  isHovered &&
                    !isCenter &&
                    "border-purple-400/70 bg-purple-950/60 shadow-[0_0_22px_rgba(139,92,246,0.4)]",
                  isHovered &&
                    isCenter &&
                    "border-purple-300/75 shadow-[0_0_36px_rgba(139,92,246,0.6),0_0_20px_rgba(59,130,246,0.4)]",
                  isConnectedToActive &&
                    !isHovered &&
                    "border-indigo-400/45 bg-[#171728] shadow-[0_0_16px_rgba(99,102,241,0.22)]"
                )}
              >
                {getNodeIcon(node.id)}
                <span
                  className={cn(
                    "font-sans tracking-tight",
                    isCenter
                      ? "text-xs sm:text-sm font-semibold text-white"
                      : "text-[11px] sm:text-[13px] font-medium text-gray-100",
                    isHovered && "text-white font-semibold"
                  )}
                >
                  {node.name}
                </span>
              </div>
            </div>

            {/* Category Sub-Label */}
            <span
              className={cn(
                "text-[10.5px] sm:text-xs font-sans font-medium transition-colors duration-200 whitespace-nowrap",
                isHovered || isCenter
                  ? "text-purple-300"
                  : isConnectedToActive
                  ? "text-indigo-300/90"
                  : "text-gray-400"
              )}
            >
              {node.category}
            </span>
          </div>
        );
      })}
    </div>
  );
};
