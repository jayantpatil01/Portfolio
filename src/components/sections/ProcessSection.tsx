"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, Map, Code2, CheckCircle2, Rocket, LifeBuoy } from "lucide-react";

const processSteps = [
  {
    step: "01",
    title: "Discovery",
    icon: Compass,
    description:
      "Understand your product idea, business goals, target users, and technical requirements.",
  },
  {
    step: "02",
    title: "Planning",
    icon: Map,
    description:
      "Define the system architecture, database schema, API contracts, and project milestones.",
  },
  {
    step: "03",
    title: "Design & Development",
    icon: Code2,
    description:
      "Build the frontend and backend with attention to UI/UX craft, clean code, and scalability.",
  },
  {
    step: "04",
    title: "Testing",
    icon: CheckCircle2,
    description:
      "Validate functionality, API reliability, responsiveness across devices, and performance.",
  },
  {
    step: "05",
    title: "Deployment",
    icon: Rocket,
    description:
      "Configure production environments, database migrations, and deliver the completed product.",
  },
  {
    step: "06",
    title: "Support",
    icon: LifeBuoy,
    description:
      "Provide ongoing maintenance, monitoring, and iterative improvements where agreed.",
  },
];

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative bg-[#1B0D08] py-16 lg:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 lg:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#FF6D29] mb-4">
              06 / Development Process
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
              From concept to launch.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#BABABA]">
            A structured, transparent workflow designed to ship reliable
            software without surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
          {processSteps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-[#1B0D08] p-8 lg:p-10 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="inline-block text-sm font-semibold tracking-widest text-[#FF6D29]">
                  {item.step}
                </span>
                <item.icon className="h-5 w-5 text-[#FF6D29]" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-[#BABABA]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
