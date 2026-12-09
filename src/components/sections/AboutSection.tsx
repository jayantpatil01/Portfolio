"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FileDown,
  ArrowUpRight,
  Layout,
  Server,
  Database,
  Gauge,
} from "lucide-react";
import type { PortfolioSettings } from "@/types/portfolio";

interface AboutSectionProps {
  settings: PortfolioSettings;
}

const engineeringPillars = [
  {
    number: "01",
    title: "Frontend Engineering",
    icon: Layout,
    detail:
      "Accessible, component-driven React & Next.js interfaces with fluid typography and intentional motion.",
  },
  {
    number: "02",
    title: "Backend & API Architecture",
    icon: Server,
    detail:
      "Structured Node.js & Express.js REST APIs with Zod validation, clean error handling, and role-based security.",
  },
  {
    number: "03",
    title: "Database Design",
    icon: Database,
    detail:
      "Normalized MySQL schemas, versioned Sequelize migrations, and query patterns built for data integrity.",
  },
  {
    number: "04",
    title: "Performance & UX",
    icon: Gauge,
    detail:
      "Server-first rendering, optimized assets, and clear user flows that respect both speed and usability.",
  },
];

export function AboutSection({ settings }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative bg-[#1B0D08] py-16 lg:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-10 lg:mb-16">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#FF6D29] mb-4">
            01 / About
          </p>
          <h2 className="text-[clamp(2.2rem,4.5vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-white">
            A little about me.
          </h2>
        </div>

        {/* Cardless Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Editorial Stats & Actions (No Card) */}
          <div className="lg:col-span-4 space-y-8 border-t border-white/15 pt-6">
            <div>
              <p className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
                {settings.experienceYears}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#BABABA]">
                Professional Experience
              </p>
            </div>

            <div className="border-t border-white/10 pt-6 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#BABABA]">Based in</span>
                <span className="font-medium text-white">{settings.location}</span>
              </div>
              {settings.availableForFreelance && (
                <div className="flex items-center justify-between">
                  <span className="text-[#BABABA]">Availability</span>
                  <span className="inline-flex items-center gap-2 font-medium text-white">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                    Open to work
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col items-start gap-4 border-t border-white/10 pt-6">
              {settings.resumeUrl && (
                <a
                  href={settings.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#161316] transition-colors hover:bg-[#FF6D29]"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              )}
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#BABABA] hover:text-white transition-colors"
              >
                <span>Start a conversation</span>
                <ArrowUpRight className="h-4 w-4 text-[#FF6D29]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Narrative & Hairline Engineering Pillars */}
          <div className="lg:col-span-8 space-y-12 border-t border-white/15 pt-6">
            <div className="space-y-5">
              <p className="text-xl sm:text-2xl font-normal leading-relaxed text-white">
                {settings.aboutIntro}
              </p>
              <p className="text-base leading-relaxed text-[#BABABA]">
                {settings.aboutApproach}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 border-t border-white/10 pt-10">
              {engineeringPillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="border-l-2 border-[#453027] pl-5 space-y-2 transition-colors hover:border-[#FF6D29]"
                >
                  <div className="flex items-center gap-2.5">
                    <pillar.icon className="h-4 w-4 text-[#FF6D29]" aria-hidden="true" />
                    <span className="text-xs font-medium tracking-widest text-[#FF6D29]">
                      {pillar.number}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#BABABA]">
                    {pillar.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
