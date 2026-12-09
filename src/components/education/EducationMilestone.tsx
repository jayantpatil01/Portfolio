"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar, Award } from "lucide-react";
import type { EducationMilestoneItem } from "@/data/education";

interface EducationMilestoneProps {
  item: EducationMilestoneItem;
  index: number;
}

export function EducationMilestone({ item, index }: EducationMilestoneProps) {
  const isLeft = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-12"
    >
      {/* Mobile Marker */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute left-[9px] top-6 z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#FF6D29] bg-[#161316] shadow-[0_0_14px_rgba(255,109,41,0.55)]"
      >
        <span className="h-2 w-2 rounded-full bg-[#FF6D29]" />
      </div>

      {/* Left Spacer or Content */}
      <div
        className={`pl-10 lg:pl-0 lg:col-span-5 ${
          isLeft ? "lg:order-1 lg:text-right" : "lg:order-3 lg:text-left"
        }`}
      >
        <div className="group border border-white/10 bg-[#161316]/80 p-5 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6D29]/50 hover:shadow-[0_12px_32px_rgba(255,109,41,0.08)]">
          <div
            className={`flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#FF6D29] mb-3 ${
              isLeft ? "lg:justify-end" : "lg:justify-start"
            }`}
          >
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>{item.level}</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-semibold text-white">
            {item.degree}
          </h3>
          <p className="mt-1 text-sm font-medium text-white/85">
            {item.institution}
          </p>
          <p className="mt-0.5 text-xs text-[#FF6D29]">{item.fieldOfStudy}</p>

          <p className="mt-4 text-sm leading-relaxed text-[#BABABA]">
            {item.description}
          </p>

          <div
            className={`mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 text-xs text-[#BABABA] ${
              isLeft ? "lg:justify-end" : "lg:justify-start"
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#FF6D29]" aria-hidden="true" />
              {item.startYear} — {item.completionYear}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#FF6D29]" aria-hidden="true" />
              {item.location}
            </span>
            {item.grade && (
              <span className="inline-flex items-center gap-1.5 text-white/90">
                <Award className="h-3.5 w-3.5 text-[#FF6D29]" aria-hidden="true" />
                {item.grade}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Center Desktop Destination Marker */}
      <div className="hidden lg:flex lg:col-span-2 lg:order-2 justify-center">
        <div className="group relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FF6D29] bg-[#1B0D08] shadow-[0_0_20px_rgba(255,109,41,0.45)] transition-transform duration-300 hover:scale-110">
          <span className="text-xs font-semibold text-white">
            0{index + 1}
          </span>
        </div>
      </div>

      {/* Opposite Empty Column for Alternating Layout */}
      <div
        className={`hidden lg:block lg:col-span-5 ${
          isLeft ? "lg:order-3" : "lg:order-1"
        }`}
      />
    </motion.article>
  );
}
