"use client";

import React from "react";
import { educationMilestones } from "@/data/education";
import { EducationHeader } from "./EducationHeader";
import { EducationRoad } from "./EducationRoad";
import { EducationMilestone } from "./EducationMilestone";

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative bg-[#1B0D08] py-24 lg:py-32 border-t border-white/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <EducationHeader />

        <div className="relative">
          <EducationRoad />

          <div className="relative z-10 space-y-12 lg:space-y-16">
            {educationMilestones.map((item, index) => (
              <EducationMilestone key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
