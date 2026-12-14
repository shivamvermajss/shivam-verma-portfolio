"use client";

import React, { useState, useRef, useMemo } from "react";
import { motion } from "motion/react";
import { NavBrand } from "./NavBrand";
import { NavLinks } from "./NavLinks";
import { LiveStatusPill } from "./LiveStatusPill";
import { MobileNavToggle } from "./MobileNavToggle";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { SPRING_PRESETS } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { navigationItems, portfolioData } from "@/data/portfolioData";
import { NavItem, AvailabilityStatus } from "@/types/portfolio";
import { FileText } from "lucide-react";

export interface NavbarProps {
  brandName?: string;
  brandDescriptor?: string;
  availabilityText?: string | AvailabilityStatus;
  items?: NavItem[];
  resumeUrl?: string;
  onResumeClick?: () => void;
  className?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  brandName = portfolioData.personal.name || "Shivam Verma",
  brandDescriptor = portfolioData.personal.title || "Full Stack Developer",
  availabilityText = portfolioData.personal.availability || "Available for Work",
  items = navigationItems,
  resumeUrl = portfolioData.personal.resumeUrl || portfolioData.resume?.documentUrl || "/resume.pdf",
  onResumeClick,
  className,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);

  const sectionIds = useMemo(() => items.map((item) => item.id), [items]);
  const { activeSection, scrollToSection, scrollToTop } = useScrollSpy(sectionIds, {
    offset: 112,
    rootMargin: "-112px 0px -55% 0px",
  });
  const { isScrolled } = useScrollDirection({ threshold: 20 });
  const prefersReducedMotion = useReducedMotion();

  const handleBrandClick = () => {
    setIsMobileMenuOpen(false);
    scrollToTop();
  };

  const handleContactClick = () => {
    scrollToSection("contact");
  };

  const handleResume = (e: React.MouseEvent) => {
    if (onResumeClick) {
      e.preventDefault();
      onResumeClick();
    }
  };

  return (
    <>
      <header
        role="banner"
        className="fixed top-0 inset-x-0 z-50 bg-gradient-to-b from-[#070709] via-[#070709]/95 to-transparent pt-4 pb-6 pointer-events-none font-sans"
      >
        <motion.nav
          role="navigation"
          aria-label="Main Navigation"
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING_PRESETS.smooth}
          className={cn(
            "mx-auto w-[calc(100%-2rem)] max-w-5xl transition-all duration-300 pointer-events-auto",
            className
          )}
        >
          {/* Floating Pill Outer Glass Shell */}
          <div
            className={cn(
              "relative flex items-center justify-between gap-2 px-3 py-1.5 md:px-3.5 md:py-2 rounded-full transition-all duration-300",
              "bg-[#0a0a0c]/95 backdrop-blur-xl border border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.14)]",
              isScrolled && "bg-[#0a0a0c]/98 border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.95)]"
            )}
          >
            {/* Left Zone: Brand / SV Monogram */}
            <div className="flex items-center min-w-0 shrink">
              <NavBrand
                name={brandName}
                descriptor={brandDescriptor}
                onClick={handleBrandClick}
              />
            </div>

            {/* Middle Zone: Navigation Links (Collapsed below md) */}
            <div className="hidden md:flex items-center shrink-0">
              <NavLinks
                items={items}
                activeId={activeSection}
                onSelect={scrollToSection}
              />
            </div>

            {/* Right Zone: Inline Status + Resume CTA + Mobile Menu Toggle */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Borderless Inline Availability Status */}
              <LiveStatusPill
                statusText={availabilityText}
                onClick={handleContactClick}
                className="hidden sm:inline-flex md:hidden lg:inline-flex items-center gap-2 text-xs font-sans font-medium text-emerald-400 mr-2"
              />

              {/* Primary Resume CTA */}
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onResumeClick ? handleResume : undefined}
                aria-label="View Resume (PDF in new tab)"
                className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-sans font-medium text-xs px-4 py-2 rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 shrink-0"
              >
                <FileText className="w-3.5 h-3.5 opacity-90 shrink-0" aria-hidden="true" />
                <span>Resume</span>
              </a>

              {/* Mobile Menu Toggle Button */}
              <div className="md:hidden">
                <MobileNavToggle
                  ref={toggleButtonRef}
                  isOpen={isMobileMenuOpen}
                  onToggle={() => setIsMobileMenuOpen((prev) => !prev)}
                />
              </div>
            </div>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileNavDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        items={items}
        activeId={activeSection}
        onSelect={scrollToSection}
        statusText={availabilityText}
        resumeUrl={resumeUrl}
        onResumeClick={onResumeClick}
        triggerRef={toggleButtonRef}
      />
    </>
  );
};
