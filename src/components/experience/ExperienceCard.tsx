"use client";

import React from "react";
import { ExperienceItem } from "@/data/experience";
import { Spotlight } from "@/components/primitives/Spotlight";
import {
  Calendar,
  MapPin,
  TrendingUp,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Award,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface ExperienceCardProps {
  item: ExperienceItem;
  className?: string;
}

const getMetricIcon = (index: number) => {
  switch (index) {
    case 0:
      return <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0" />;
    case 1:
      return <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0" />;
    default:
      return <Zap className="w-4 h-4 text-purple-400 shrink-0" />;
  }
};

export const ExperienceCard: React.FC<ExperienceCardProps> = ({ item, className }) => {
  const hasMetrics = Boolean(item.metrics && item.metrics.length > 0);

  return (
    <Spotlight
      color={item.isCurrent ? "rgba(99, 102, 241, 0.18)" : "rgba(139, 92, 246, 0.14)"}
      size={420}
      className={cn("w-full rounded-2xl", className)}
    >
      <article
        aria-label={`${item.role} at ${item.company}`}
        className={cn(
          "relative w-full rounded-2xl p-5 sm:p-6 md:p-7 flex flex-col gap-5 overflow-hidden font-sans",
          "bg-[#0d0d11]/85 border border-white/[0.08] shadow-card",
          "transition-all duration-300 ease-out hover:border-indigo-500/30 hover:shadow-[0_0_30px_-10px_rgba(99,102,241,0.2)]",
          item.isCurrent && "border-indigo-500/20"
        )}
      >
        {/* Header Row */}
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-white/[0.08]">
          <div className="flex items-start gap-3.5 sm:gap-4">
            {/* Clean Company Monogram Badge */}
            <div
              className={cn(
                "w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0",
                "bg-gradient-to-br from-indigo-600/25 to-purple-600/20 border border-indigo-500/35",
                "shadow-[0_0_20px_rgba(99,102,241,0.18)]"
              )}
            >
              <span className="font-sans text-sm sm:text-base font-bold text-white tracking-tight">
                {item.companyMonogram}
              </span>
            </div>

            {/* Company & Role */}
            <div className="space-y-1">
              <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-white">
                {item.company}
              </h3>
              <p className="font-sans text-sm sm:text-base font-semibold text-indigo-300">
                {item.role}
              </p>
            </div>
          </div>

          {/* Duration & Location Metadata Pills */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium font-sans text-gray-300">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
              <Calendar className="w-3.5 h-3.5 text-indigo-400 shrink-0" aria-hidden="true" />
              <span>{item.period}</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
              <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" aria-hidden="true" />
              <span>{item.location}</span>
              {item.isCurrent && (
                <span className="inline-flex items-center gap-1.5 ml-1 pl-2 border-l border-white/10 text-emerald-300 font-medium">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"
                    aria-hidden="true"
                  />
                  Current
                </span>
              )}
            </span>
          </div>
        </div>

        {/* Role Summary */}
        <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-gray-300">
          {item.summary}
        </p>

        {/* Compact Impact Highlights (when present) */}
        {hasMetrics && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {item.metrics!.map((metric, idx) => (
              <div
                key={idx}
                className="p-3.5 sm:p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:border-indigo-500/25 transition-colors duration-200"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-2xl sm:text-[26px] font-bold text-white tracking-tight">
                    {metric.value}
                  </span>
                  {getMetricIcon(idx)}
                </div>
                <div className="font-sans text-xs sm:text-[13px] font-semibold text-gray-100 mt-1">
                  {metric.label}
                </div>
                <div className="font-sans text-xs text-gray-400 mt-0.5 leading-snug">
                  {metric.description}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Visible Engineering Responsibilities */}
        {item.responsibilities.length > 0 && (
          <div className="space-y-2.5">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-gray-400">
              Engineering Responsibilities
            </h4>
            <ul className="space-y-2.5">
              {item.responsibilities.map((resp, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 font-sans text-sm text-gray-300 leading-relaxed"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Applied Technologies & Optional Verified Certificate */}
        <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <div className="font-sans text-xs font-semibold uppercase tracking-wider text-gray-400">
              Technologies Applied
            </div>
            <div className="flex flex-wrap gap-2">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-sans text-xs font-medium text-gray-200 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-md hover:border-indigo-400/30 hover:bg-white/[0.08] transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {item.certificateUrl && (
            <a
              href={item.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View internship certificate for ${item.company}`}
              className="inline-flex items-center gap-1.5 self-start sm:self-end bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-3.5 py-1.5 text-xs font-sans font-medium text-gray-200 hover:text-white transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Award className="w-3.5 h-3.5 text-indigo-400 shrink-0" aria-hidden="true" />
              <span>{item.certificateLabel || "View Certificate"}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
      </article>
    </Spotlight>
  );
};
