"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Briefcase, ArrowUpRight } from "lucide-react";
import type { PortfolioExperience } from "@/types/portfolio";

interface ExperienceSectionProps {
  experiences: PortfolioExperience[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="relative bg-atmosphere-subtle py-24 lg:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#FF6D29] mb-4">
              02 / Experience
            </p>
            <h2 className="text-[clamp(2.2rem,4.5vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-white">
              Professional journey.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#BABABA]">
            3 years of hands-on full-stack development across independent client
            engagements and collaborative engineering teams.
          </p>
        </div>

        {/* Editorial Timeline */}
        <div className="relative border-l border-white/15 pl-6 sm:pl-12 space-y-12 sm:space-y-16">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative border-b border-white/10 pb-14 last:border-b-0 last:pb-0"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className={`absolute -left-[33px] sm:-left-[57px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                  exp.isCurrent
                    ? "border-[#FF6D29] bg-[#FF6D29] shadow-[0_0_14px_rgba(255,109,41,0.65)]"
                    : "border-[#FF6D29] bg-[#1B0D08]"
                }`}
              />

              {/* Top Row: Role & Metadata */}
              <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-4 mb-8">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl sm:text-3xl font-semibold text-white">
                      {exp.position}
                    </h3>
                    {exp.isCurrent && (
                      <span className="rounded-full border border-[#FF6D29]/50 bg-[#FF6D29]/10 px-3 py-0.5 text-[11px] font-medium uppercase tracking-wider text-[#FF6D29]">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-base font-medium text-[#BABABA]">
                    {exp.company}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-[#BABABA]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#FF6D29]">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {exp.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5 text-[#FF6D29]" aria-hidden="true" />
                    {exp.employmentType}
                  </span>
                  {exp.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#FF6D29]" aria-hidden="true" />
                      {exp.location}
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom 2-Column Details */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                {/* Responsibilities */}
                <div className="lg:col-span-7 space-y-3">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/60">
                    Responsibilities
                  </p>
                  <ul className="space-y-2.5 text-sm sm:text-base text-[#BABABA] leading-relaxed">
                    {exp.responsibilities.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <ArrowUpRight
                          className="mt-1 h-4 w-4 shrink-0 text-[#FF6D29]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contributions & Tech Stack */}
                <div className="lg:col-span-5 space-y-6">
                  {exp.contributions.length > 0 && (
                    <div className="border-l-2 border-[#FF6D29] pl-4 space-y-1.5">
                      <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#FF6D29]">
                        Key Impact
                      </p>
                      <ul className="space-y-1.5 text-sm text-white/90 leading-relaxed">
                        {exp.contributions.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.technologies.length > 0 && (
                    <div className="space-y-2.5">
                      <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/60">
                        Technologies
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-[#BABABA]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
