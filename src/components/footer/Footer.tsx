"use client";

import React from "react";
import { Container } from "@/components/primitives/Container";
import { portfolioData, navigationItems } from "@/data/portfolioData";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { ArrowUp, Mail, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export const Footer: React.FC = () => {
  const { personal } = portfolioData;
  const prefersReducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer
      id="footer"
      aria-label="Site footer"
      className="relative w-full py-10 border-t border-white/10 bg-[#070709] font-sans"
    >
      <Container>
        {/* 3-Column Compact Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Column 1: Brand Identity */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className="w-9 h-9 rounded-xl flex items-center justify-center border border-indigo-500/30 bg-indigo-500/[0.08] shrink-0"
              >
                <span className="text-xs font-sans font-bold text-indigo-300 tracking-tight select-none">
                  SV
                </span>
              </div>
              <div>
                <p className="text-sm font-sans font-bold text-white leading-snug">
                  {personal.name}
                </p>
                <p className="text-xs font-sans text-gray-400">
                  {personal.title}
                </p>
              </div>
            </div>

            <p className="text-sm font-sans text-gray-400 leading-relaxed max-w-xs">
              Designing and engineering scalable full-stack web applications.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="font-sans font-semibold text-sm text-white mb-4">
              Navigation
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm font-sans">
                {navigationItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="inline-block text-sm font-sans text-gray-400 hover:text-white focus-visible:outline-none focus-visible:text-white focus-visible:underline transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 3: Direct Contact & Back to Top */}
          <div>
            <h3 className="font-sans font-semibold text-sm text-white mb-4">
              Get in Touch
            </h3>
            <div className="space-y-2 text-sm text-gray-400 font-sans">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors break-all focus-visible:outline-none focus-visible:text-white focus-visible:underline"
              >
                <Mail className="w-3.5 h-3.5 text-indigo-400 shrink-0" aria-hidden="true" />
                <span>{personal.email}</span>
              </a>
              <p className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" aria-hidden="true" />
                <span>Noida, Uttar Pradesh, India</span>
              </p>
            </div>

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Scroll back to top of page"
              className={cn(
                "group mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full",
                "bg-white/5 hover:bg-white/10 border border-white/10",
                "text-xs font-sans font-medium text-gray-200 hover:text-white",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                "transition-all cursor-pointer active:scale-95"
              )}
            >
              <ArrowUp
                className={cn(
                  "w-3.5 h-3.5 transition-transform duration-200",
                  !prefersReducedMotion && "group-hover:-translate-y-0.5"
                )}
                aria-hidden="true"
              />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400 font-sans">
          <span>© {currentYear} {personal.name}. All rights reserved.</span>
          <span>Built with Next.js, React &amp; TypeScript</span>
        </div>
      </Container>
    </footer>
  );
};
