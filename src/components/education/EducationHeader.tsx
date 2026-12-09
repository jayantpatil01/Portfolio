"use client";

import React from "react";
import { motion } from "framer-motion";

export function EducationHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="mb-16 lg:mb-20 max-w-2xl"
    >
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#FF6D29] mb-4">
        THE FOUNDATION
      </p>
      <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
        Every journey starts somewhere.
      </h2>
      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#BABABA]">
        A journey of learning, growth, and experiences that shaped the
        developer I am today.
      </p>
    </motion.div>
  );
}
