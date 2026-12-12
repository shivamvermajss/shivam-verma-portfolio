"use client";

import React, { useState } from "react";
import { IdentityCard } from "./IdentityCard";
import { EducationIdentityCard } from "./EducationIdentityCard";
import { TechnicalFocusCard } from "./TechnicalFocusCard";
import { ExplorationGrid } from "./ExplorationGrid";
import { Reveal } from "@/components/primitives/Reveal";
import { portfolioData } from "@/data/portfolioData";
import { cn } from "@/lib/utils";

export type BentoCardId = "identity" | "education" | "technical-focus";

export const BENTO_CONNECTIONS: Record<BentoCardId, BentoCardId[]> = {
  identity: ["education", "technical-focus"],
  education: ["identity"],
  "technical-focus": ["identity"],
};

export interface AboutBentoProps {
  className?: string;
}

export const AboutBento: React.FC<AboutBentoProps> = ({ className }) => {
  const [activeCardId, setActiveCardId] = useState<BentoCardId | null>(null);
  const about = portfolioData.about;

  const isNodeActive = (id: BentoCardId) => activeCardId === id;
  const isNodeConnected = (id: BentoCardId) =>
    activeCardId !== null && BENTO_CONNECTIONS[activeCardId]?.includes(id);

  const handleHoverChange = (id: BentoCardId, isHovered: boolean) => {
    if (isHovered) {
      setActiveCardId(id);
    } else {
      setActiveCardId((current) => (current === id ? null : current));
    }
  };

  return (
    <div className={cn("space-y-4 font-sans", className)}>
      {/* Top Developer Profile Card */}
      <Reveal variant="fade-up" delay={0.06}>
        <IdentityCard
          isActive={isNodeActive("identity")}
          isConnected={isNodeConnected("identity")}
          onHoverChange={(isHovered) => handleHoverChange("identity", isHovered)}
        />
      </Reveal>

      {/* 2-Card Split Row: Education & Technical Focus */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
        <Reveal variant="fade-up" delay={0.1} className="h-full">
          <EducationIdentityCard
            isActive={isNodeActive("education")}
            isConnected={isNodeConnected("education")}
            onHoverChange={(isHovered) => handleHoverChange("education", isHovered)}
          />
        </Reveal>

        <Reveal variant="fade-up" delay={0.14} className="h-full">
          <TechnicalFocusCard
            isActive={isNodeActive("technical-focus")}
            isConnected={isNodeConnected("technical-focus")}
            onHoverChange={(isHovered) => handleHoverChange("technical-focus", isHovered)}
          />
        </Reveal>
      </div>

      {/* 2x2 Engineering Principles Grid */}
      {about?.explorationCards && about.explorationCards.length > 0 && (
        <Reveal variant="fade-up" delay={0.18}>
          <ExplorationGrid
            cards={about.explorationCards}
            heading={about.explorationHeading}
          />
        </Reveal>
      )}
    </div>
  );
};
