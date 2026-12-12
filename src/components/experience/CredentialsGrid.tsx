"use client";

import React, { useState } from "react";
import { credentialsData } from "@/data/credentials";
import { VerifiedCredential } from "@/types/portfolio";
import { CredentialCard } from "./CredentialCard";
import { CertificateModal } from "./CertificateModal";
import { Reveal } from "@/components/primitives/Reveal";
import { Award } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CredentialsGridProps {
  className?: string;
  onSelectCredential?: (credential: VerifiedCredential) => void;
}

export const CredentialsGrid: React.FC<CredentialsGridProps> = ({
  className,
  onSelectCredential,
}) => {
  const [selectedCredential, setSelectedCredential] = useState<VerifiedCredential | null>(null);
  const [triggerEl, setTriggerEl] = useState<HTMLElement | null>(null);

  const handleOpenCredential = (cred: VerifiedCredential, element?: HTMLElement) => {
    setSelectedCredential(cred);
    if (element) {
      setTriggerEl(element);
    }
    if (onSelectCredential) {
      onSelectCredential(cred);
    }
  };

  const handleCloseCredential = () => {
    setSelectedCredential(null);
    if (triggerEl) {
      setTimeout(() => {
        triggerEl.focus();
      }, 50);
    }
  };

  return (
    <div className={cn("space-y-6 font-sans", className)}>
      {/* Clean Subsection Header */}
      <Reveal variant="fade-up">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-300 font-sans">
              <Award className="w-3.5 h-3.5 text-indigo-400" aria-hidden="true" />
              <span>Certifications</span>
            </div>
            <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-white">
              Verified Certifications & Simulations
            </h3>
            <p className="font-sans text-sm text-gray-400 max-w-2xl leading-relaxed">
              Industry-recognized certifications in AI foundations, Python programming, and software engineering.
            </p>
          </div>
        </div>
      </Reveal>

      {/* 3-Card Responsive Sub-Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-stretch">
        {credentialsData.map((cred, idx) => (
          <Reveal key={cred.id} variant="fade-up" delay={idx * 0.06} className="h-full">
            <CredentialCard
              credential={cred}
              onView={(selected, trigger) => handleOpenCredential(selected, trigger)}
            />
          </Reveal>
        ))}
      </div>

      {/* Credential Document Preview Modal */}
      <CertificateModal
        credential={selectedCredential}
        isOpen={Boolean(selectedCredential)}
        onClose={handleCloseCredential}
      />
    </div>
  );
};
