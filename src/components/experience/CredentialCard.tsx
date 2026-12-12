"use client";

import React from "react";
import { VerifiedCredential } from "@/types/portfolio";
import { Spotlight } from "@/components/primitives/Spotlight";
import { Calendar, FileText, ArrowUpRight, Award } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CredentialCardProps {
  credential: VerifiedCredential;
  className?: string;
}

export const CredentialCard: React.FC<CredentialCardProps> = ({
  credential,
  className,
}) => {
  const isFeatured = Boolean(credential.featured || credential.isPriority);
  const certificateHref = credential.fileUrl || credential.verificationUrl || "#";

  return (
    <Spotlight
      color={isFeatured ? "rgba(99, 102, 241, 0.18)" : "rgba(139, 92, 246, 0.14)"}
      size={340}
      className={cn("w-full h-full rounded-2xl flex flex-col", className)}
    >
      <article
        aria-label={`${credential.title} from ${credential.issuer}`}
        className={cn(
          "group relative h-full flex-1 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 overflow-hidden font-sans",
          "bg-[#0d0d11]/85 border border-white/[0.08] shadow-card",
          "transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-indigo-500/30 hover:shadow-[0_0_24px_-8px_rgba(99,102,241,0.2)]",
          isFeatured && "border-indigo-500/25"
        )}
      >
        <div className="space-y-4">
          {/* Top Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.07]">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium font-sans bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 whitespace-nowrap">
              {credential.issuerShort || credential.issuer}
            </span>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium font-sans bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              Verified
            </span>
          </div>

          {/* Title & Metadata */}
          <div className="space-y-2">
            <h4 className="font-sans text-base sm:text-[17px] font-bold text-white tracking-tight leading-snug">
              {credential.title}
            </h4>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-sans text-gray-400">
              <span className="inline-flex items-center gap-1.5 text-gray-300">
                <FileText className="w-3.5 h-3.5 text-indigo-400 shrink-0" aria-hidden="true" />
                <span>{credential.type}</span>
              </span>
              {credential.date && (
                <>
                  <span className="text-white/20" aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-gray-400 shrink-0" aria-hidden="true" />
                    <span>{credential.date}</span>
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Verified Topics */}
          {credential.skills && credential.skills.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {credential.skills.map((skill) => (
                <span
                  key={skill}
                  className="font-sans px-2.5 py-1 rounded-md text-xs font-medium bg-white/[0.04] border border-white/10 text-gray-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5 text-xs font-sans text-gray-400 min-w-0">
            <Award className="w-3.5 h-3.5 text-indigo-400 shrink-0" aria-hidden="true" />
            <span className="truncate font-sans text-xs text-gray-400">
              {credential.credentialId
                ? `ID: ${credential.credentialId}`
                : "Verified Credential"}
            </span>
          </div>

          <a
            href={certificateHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View certificate for ${credential.title}`}
            data-credential-id={credential.id}
            className="inline-flex items-center gap-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-3.5 py-1.5 text-xs font-sans font-medium text-gray-200 hover:text-white transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <span>View</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </article>
    </Spotlight>
  );
};
