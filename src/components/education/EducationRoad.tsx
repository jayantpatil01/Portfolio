"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function EducationRoad() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 75%"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0">
      {/* Desktop Winding Road */}
      <div className="hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-[320px]">
        <svg
          viewBox="0 0 320 960"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <filter id="roadGlow" x="-20%" y="-10%" width="140%" height="120%">
              <feDropShadow
                dx="0"
                dy="0"
                stdDeviation="8"
                floodColor="#FF6D29"
                floodOpacity="0.45"
              />
            </filter>
          </defs>
          {/* Outer Road Surface */}
          <path
            d="M 160 0 C 260 120, 60 240, 160 360 C 260 480, 60 600, 160 720 C 260 840, 120 900, 160 960"
            stroke="#453027"
            strokeWidth="38"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Inner Road Bed */}
          <path
            d="M 160 0 C 260 120, 60 240, 160 360 C 260 480, 60 600, 160 720 C 260 840, 120 900, 160 960"
            stroke="#211008"
            strokeWidth="26"
            strokeLinecap="round"
          />
          {/* Scroll-driven Glowing Orange Route */}
          <motion.path
            d="M 160 0 C 260 120, 60 240, 160 360 C 260 480, 60 600, 160 720 C 260 840, 120 900, 160 960"
            stroke="#FF6D29"
            strokeWidth="3"
            strokeDasharray="10 12"
            strokeLinecap="round"
            filter="url(#roadGlow)"
            style={{ pathLength }}
          />
        </svg>
      </div>

      {/* Mobile / Tablet Simplified Winding Road */}
      <div className="lg:hidden absolute inset-y-0 left-4 w-8">
        <svg
          viewBox="0 0 32 800"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M 16 0 C 26 140, 6 280, 16 420 C 26 560, 6 700, 16 800"
            stroke="#453027"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.75"
          />
          <motion.path
            d="M 16 0 C 26 140, 6 280, 16 420 C 26 560, 6 700, 16 800"
            stroke="#FF6D29"
            strokeWidth="2.5"
            strokeDasharray="8 10"
            strokeLinecap="round"
            style={{ pathLength }}
          />
        </svg>
      </div>
    </div>
  );
}
