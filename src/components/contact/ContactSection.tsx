"use client";

import React, { useState } from "react";
import { Reveal } from "@/components/primitives/Reveal";
import { Badge } from "@/components/primitives/Badge";
import { Divider } from "@/components/primitives/Divider";
import { Container } from "@/components/primitives/Container";
import { portfolioData } from "@/data/portfolioData";
import {
  Mail,
  MapPin,
  ExternalLink,
  FileText,
  ArrowRight,
  Circle,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Inline SVG icons for GitHub and LinkedIn
const GithubIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const ContactSection: React.FC = () => {
  const { personal, socials } = portfolioData;

  const githubSocial = socials.find((s) => s.platform.toLowerCase() === "github");
  const linkedinSocial = socials.find((s) => s.platform.toLowerCase() === "linkedin");

  const availabilityLabel =
    typeof personal.availability === "string"
      ? personal.availability
      : personal.availability.label;

  const phoneDisplay = personal.phone || "+91 9569222048";

  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full scroll-mt-28 md:scroll-mt-32 overflow-hidden font-sans"
    >
      {/* Subtle top atmosphere glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-48 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(99, 102, 241, 0.06), transparent 80%)",
        }}
        aria-hidden="true"
      />

      <Container className="relative z-10 py-16 sm:py-20 md:py-24">
        {/* Top divider */}
        <Divider gradient className="mb-12 sm:mb-16" />

        {/* ── SECTION HEADER ────────────────────────────────────────── */}
        <Reveal variant="fade-up">
          <div className="mb-10 sm:mb-12 space-y-3">
            <Badge variant="accent" dot className="font-sans">
              06 / CONTACT
            </Badge>

            <h2
              id="contact-heading"
              className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-[#F5F5F7]"
            >
              LET&apos;S BUILD{" "}
              <span className="gradient-accent-text">SOMETHING USEFUL.</span>
            </h2>

            <p className="max-w-xl font-sans text-sm sm:text-base text-gray-400 leading-relaxed">
              Open to full-stack opportunities, collaborative engineering work,
              and meaningful projects where thoughtful systems matter.
            </p>
          </div>
        </Reveal>

        {/* ── MAIN CONTACT GRID ─────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {/* PRIMARY: Email Card */}
          <Reveal variant="fade-up" delay={0.04} className="md:col-span-7">
            <div
              className={cn(
                "group relative rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between font-sans",
                "bg-[#0C0C14]/90 border border-white/[0.1]",
                "hover:border-indigo-500/40 hover:bg-[#0E0E1A]/95",
                "transition-all duration-200 ease-out",
                "shadow-[0_1px_24px_rgba(0,0,0,0.3)]"
              )}
            >
              <div>
                {/* Card label */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-7 h-7 rounded-lg bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center shrink-0">
                    <Mail className="w-3.5 h-3.5 text-indigo-400" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-sans font-semibold text-indigo-300">
                    Primary Contact
                  </span>
                </div>

                {/* Email address */}
                <a
                  href={`mailto:${personal.email}`}
                  aria-label={`Send email to ${personal.email}`}
                  className={cn(
                    "block text-lg sm:text-xl font-sans font-bold text-[#F5F5F7] break-all mb-2",
                    "hover:text-indigo-200 focus-visible:outline-none focus-visible:text-indigo-200",
                    "transition-colors duration-150"
                  )}
                >
                  {personal.email}
                </a>

                <p className="text-sm text-gray-400 font-sans mb-6">
                  {phoneDisplay} · Open to Full-Stack &amp; SDE Roles
                </p>
              </div>

              {/* Actions row */}
              <div className="flex flex-wrap gap-2.5">
                {/* Primary: Email Me */}
                <a
                  href={`mailto:${personal.email}`}
                  aria-label="Compose an email to Shivam Verma"
                  className={cn(
                    "inline-flex items-center gap-2 h-10 px-5 rounded-full",
                    "text-sm font-sans font-medium text-white",
                    "bg-gradient-to-b from-indigo-500/85 via-indigo-600/90 to-purple-600/90",
                    "border border-white/25 border-t-white/40",
                    "shadow-[0_4px_18px_rgba(99,102,241,0.35),inset_0_1px_1px_rgba(255,255,255,0.45)]",
                    "backdrop-blur-xl backdrop-saturate-150 hover:brightness-110",
                    "active:scale-[0.97]",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300",
                    "transition-all duration-200"
                  )}
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Email Me</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                {/* Secondary: Copy Email */}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={emailCopied ? "Email address copied" : "Copy email address to clipboard"}
                  className={cn(
                    "inline-flex items-center gap-2 h-10 px-5 rounded-full cursor-pointer",
                    "text-sm font-sans font-medium",
                    "backdrop-blur-xl backdrop-saturate-[180%] transition-all duration-200",
                    "active:scale-[0.97]",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                    emailCopied
                      ? "text-emerald-200 bg-emerald-500/15 border border-emerald-400/35 shadow-[0_2px_12px_rgba(34,197,94,0.2),inset_0_1px_1px_rgba(255,255,255,0.25)]"
                      : "text-white bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.14] border-t-white/[0.28] shadow-[0_4px_16px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.25)]"
                  )}
                >
                  {emailCopied ? (
                    <>
                      <Circle className="w-2 h-2 fill-emerald-400 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <span>Copy Email</span>
                  )}
                </button>
              </div>
            </div>
          </Reveal>

          {/* SECONDARY: Availability + Location signals */}
          <Reveal variant="fade-up" delay={0.08} className="md:col-span-5">
            <div className="flex flex-col gap-4 h-full font-sans">
              {/* Availability signal */}
              <div
                className={cn(
                  "flex-1 rounded-2xl p-5",
                  "bg-[#0C0C14]/90 border border-white/[0.08]",
                  "hover:border-white/[0.14] transition-colors duration-200"
                )}
              >
                <span className="text-xs font-sans font-medium text-gray-400 block mb-2.5">
                  Availability
                </span>

                <div className="flex items-center gap-2.5 mb-2">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                  <span className="text-base font-sans font-bold text-[#F5F5F7]">
                    {availabilityLabel}
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-sans text-gray-400">
                  Full-Stack &amp; MERN Stack Roles
                </p>
              </div>

              {/* Location signal */}
              <div
                className={cn(
                  "rounded-2xl p-5",
                  "bg-[#0C0C14]/90 border border-white/[0.08]",
                  "hover:border-white/[0.14] transition-colors duration-200"
                )}
              >
                <span className="text-xs font-sans font-medium text-gray-400 block mb-2.5">
                  Location
                </span>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-indigo-400/90 shrink-0" aria-hidden="true" />
                  <span className="text-sm sm:text-base font-sans font-semibold text-[#E4E4E7]">
                    Noida, Uttar Pradesh, India
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* ── PROFESSIONAL LINKS ROW ─────────────────────────────────── */}
        <Reveal variant="fade-up" delay={0.12}>
          <div className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 font-sans">
            {/* GitHub */}
            {githubSocial && (
              <a
                href={githubSocial.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${githubSocial.label} — opens in new tab`}
                className={cn(
                  "group flex items-center justify-between gap-3 rounded-2xl p-4",
                  "bg-[#0C0C14]/90 border border-white/[0.08]",
                  "hover:border-purple-500/30 hover:bg-[#0E0E1A]/95",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                  "transition-all active:scale-[0.98]"
                )}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:border-purple-500/30 transition-colors">
                    <GithubIcon className="w-4 h-4 text-gray-400 group-hover:text-indigo-200 transition-colors" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-sans text-gray-400 block">
                      GitHub
                    </span>
                    <span className="text-sm font-sans font-semibold text-[#E4E4E7] truncate block group-hover:text-indigo-200 transition-colors">
                      shivamvermajss
                    </span>
                  </div>
                </div>
                <ExternalLink
                  className="w-3.5 h-3.5 text-gray-500 group-hover:text-indigo-400 shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>
            )}

            {/* LinkedIn */}
            {linkedinSocial && (
              <a
                href={linkedinSocial.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${linkedinSocial.label} — opens in new tab`}
                className={cn(
                  "group flex items-center justify-between gap-3 rounded-2xl p-4",
                  "bg-[#0C0C14]/90 border border-white/[0.08]",
                  "hover:border-purple-500/30 hover:bg-[#0E0E1A]/95",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                  "transition-all active:scale-[0.98]"
                )}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:border-purple-500/30 transition-colors">
                    <LinkedinIcon className="w-4 h-4 text-gray-400 group-hover:text-indigo-200 transition-colors" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-sans text-gray-400 block">
                      LinkedIn
                    </span>
                    <span className="text-sm font-sans font-semibold text-[#E4E4E7] truncate block group-hover:text-indigo-200 transition-colors">
                      Shivam Verma
                    </span>
                  </div>
                </div>
                <ExternalLink
                  className="w-3.5 h-3.5 text-gray-500 group-hover:text-indigo-400 shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>
            )}

            {/* Resume */}
            <a
              href={personal.resumeUrl || "/resume/Shivam_resume.pdf"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View or download Shivam Verma's resume — opens in new tab"
              className={cn(
                "group flex items-center justify-between gap-3 rounded-2xl p-4",
                "bg-[#0C0C14]/90 border border-white/[0.08]",
                "hover:border-purple-500/30 hover:bg-[#0E0E1A]/95",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                "transition-all active:scale-[0.98]"
              )}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 group-hover:border-purple-500/35 transition-colors">
                  <FileText className="w-4 h-4 text-indigo-400/90 group-hover:text-indigo-300 transition-colors" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-sans text-gray-400 block">
                    Resume
                  </span>
                  <span className="text-sm font-sans font-semibold text-[#E4E4E7] block group-hover:text-indigo-200 transition-colors">
                    View / Download
                  </span>
                </div>
              </div>
              <ExternalLink
                className="w-3.5 h-3.5 text-gray-500 group-hover:text-indigo-400 shrink-0 transition-colors"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
