"use client";

import React from "react";

export interface NavBrandProps {
  onClick?: () => void;
  name?: string;
  descriptor?: string;
}

export const NavBrand: React.FC<NavBrandProps> = ({
  onClick,
  name = "Shivam Verma",
  descriptor = "Full Stack Developer",
}) => {
  const initials =
    name
      .trim()
      .split(/\s+/)
      .map((part) => part.charAt(0))
      .slice(0, 2)
      .join("")
      .toUpperCase() || "SV";

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onClick) {
      onClick();
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <a
      href="#"
      onClick={handleClick}
      aria-label={`${name} - ${descriptor} (scroll to top)`}
      className="group relative flex items-center gap-2.5 px-1.5 sm:px-2 py-1 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-all duration-200 select-none font-sans min-w-0"
    >
      {/* Brand Initial Badge */}
      <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-b from-indigo-500/85 to-purple-600/90 border border-white/30 shadow-[0_2px_10px_rgba(99,102,241,0.35),inset_0_1px_1px_rgba(255,255,255,0.4)] backdrop-blur-md text-white group-hover:scale-105 transition-all duration-300 shrink-0">
        <span className="font-sans font-bold text-xs tracking-tight">
          {initials}
        </span>
      </div>

      {/* Brand Text & Subtitle */}
      <div className="flex flex-col items-start leading-tight min-w-0">
        <span className="font-sans text-xs sm:text-[13px] font-semibold tracking-tight text-white/95 group-hover:text-white transition-colors duration-200 truncate">
          {name}
        </span>
        <span className="hidden sm:block text-[11px] font-sans font-medium tracking-wide text-gray-400 group-hover:text-indigo-300 transition-colors duration-200 truncate">
          {descriptor}
        </span>
      </div>
    </a>
  );
};
