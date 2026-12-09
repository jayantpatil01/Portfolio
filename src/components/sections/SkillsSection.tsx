"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Server, Database, Wrench, Globe, ArrowUpRight, Cpu, Bot } from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiSequelize,
  SiGit,
  SiGithub,
  SiPostman,
  SiExpo,
  SiPhp,
  SiLaravel,
  SiPython,
  SiDotnet,
  SiPostgresql,
  SiSqlite,
  SiMongodb,
  SiRedis,
  SiDocker,
  SiGooglegemini,
  SiN8N,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import type { PortfolioSkill } from "@/types/portfolio";

interface SkillsSectionProps {
  skills: PortfolioSkill[];
}

const categoryOrder = ["Frontend", "Backend", "Database", "Tools & Workflow"];

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  "Tools & Workflow": Wrench,
};

const skillBrandMeta: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
    color: string;
    note: string;
  }
> = {
  "React.js": {
    icon: SiReact,
    color: "#61DAFB",
    note: "Component-driven interfaces, hooks, and state architecture.",
  },
  "Next.js": {
    icon: SiNextdotjs,
    color: "#FFFFFF",
    note: "App Router, Server Components, SEO, and production builds.",
  },
  JavaScript: {
    icon: SiJavascript,
    color: "#F7DF1E",
    note: "Modern ES6+ async patterns, DOM, and browser APIs.",
  },
  TypeScript: {
    icon: SiTypescript,
    color: "#3178C6",
    note: "End-to-end type safety across UI, forms, and data models.",
  },
  HTML: {
    icon: SiHtml5,
    color: "#E34F26",
    note: "Semantic, accessible markup structured for screen readers and SEO.",
  },
  CSS: {
    icon: SiCss,
    color: "#1572B6",
    note: "Fluid layouts, custom properties, and responsive grid systems.",
  },
  "Tailwind CSS": {
    icon: SiTailwindcss,
    color: "#06B6D4",
    note: "Rapid, consistent design-system styling with zero runtime overhead.",
  },
  "React Native": {
    icon: SiReact,
    color: "#61DAFB",
    note: "Cross-platform mobile apps for iOS and Android.",
  },
  Expo: {
    icon: SiExpo,
    color: "#FFFFFF",
    note: "Fast React Native development, builds, and OTA updates.",
  },
  "Node.js": {
    icon: SiNodedotjs,
    color: "#339933",
    note: "Scalable server-side runtime for APIs and backend services.",
  },
  "Express.js": {
    icon: SiExpress,
    color: "#FFFFFF",
    note: "Structured middleware, routing, and RESTful backend endpoints.",
  },
  "REST APIs": {
    icon: Globe,
    color: "#FF6D29",
    note: "Clean resource contracts, validation, and predictable error handling.",
  },
  PHP: {
    icon: SiPhp,
    color: "#777BB4",
    note: "Server-side web scripting and backend application logic.",
  },
  Laravel: {
    icon: SiLaravel,
    color: "#FF2D20",
    note: "MVC architecture, Eloquent ORM, and rapid backend delivery.",
  },
  Python: {
    icon: SiPython,
    color: "#3776AB",
    note: "Backend scripting, automation, and AI API integrations.",
  },
  ".NET": {
    icon: SiDotnet,
    color: "#512BD4",
    note: "Structured enterprise backend services and APIs.",
  },
  Java: {
    icon: FaJava,
    color: "#ED8B00",
    note: "Object-oriented programming and backend fundamentals.",
  },
  MySQL: {
    icon: SiMysql,
    color: "#4479A1",
    note: "Normalized relational schemas, indexing, and query optimization.",
  },
  PostgreSQL: {
    icon: SiPostgresql,
    color: "#4169E1",
    note: "Advanced relational queries, JSONB, and data integrity.",
  },
  SQLite: {
    icon: SiSqlite,
    color: "#003B57",
    note: "Lightweight embedded SQL databases for local and mobile apps.",
  },
  MongoDB: {
    icon: SiMongodb,
    color: "#47A248",
    note: "Flexible document-based NoSQL schemas and aggregations.",
  },
  Redis: {
    icon: SiRedis,
    color: "#DC382D",
    note: "In-memory caching, rate limiting, and session storage.",
  },
  "Sequelize ORM": {
    icon: SiSequelize,
    color: "#52B0E7",
    note: "Model associations, versioned migrations, and parameterized queries.",
  },
  "Gemini API": {
    icon: SiGooglegemini,
    color: "#8E75B2",
    note: "Integrating Google Gemini models into web applications.",
  },
  "OpenAI API": {
    icon: Bot,
    color: "#FFFFFF",
    note: "Building AI-powered features and structured completions.",
  },
  "Groq API": {
    icon: Cpu,
    color: "#F55036",
    note: "Ultra-fast LLM inference for real-time AI workflows.",
  },
  Docker: {
    icon: SiDocker,
    color: "#2496ED",
    note: "Containerized development and consistent production deployments.",
  },
  "VPS Hosting": {
    icon: Server,
    color: "#FF6D29",
    note: "Linux server setup, reverse proxies, and production hosting.",
  },
  Git: {
    icon: SiGit,
    color: "#F05032",
    note: "Clean branching workflows, rebasing, and version history.",
  },
  GitHub: {
    icon: SiGithub,
    color: "#FFFFFF",
    note: "Code reviews, pull requests, and collaborative delivery.",
  },
  Postman: {
    icon: SiPostman,
    color: "#FF6C37",
    note: "API endpoint testing, collections, and environment validation.",
  },
  "VS Code": {
    icon: VscVscode,
    color: "#007ACC",
    note: "Primary editor with TypeScript, ESLint, and debugging workflows.",
  },
  n8n: {
    icon: SiN8N,
    color: "#EA4B71",
    note: "End-to-end workflow automation, webhooks, and AI agent pipelines.",
  },
};

export function SkillsSection({ skills }: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState("Frontend");
  const [selectedSkill, setSelectedSkill] = useState<PortfolioSkill>(skills[0]);

  const availableCategories = categoryOrder.filter((cat) =>
    skills.some((s) => s.category === cat)
  );

  const filteredSkills = skills.filter((s) => s.category === activeCategory);

  const currentSpotlight =
    filteredSkills.find((s) => s.id === selectedSkill?.id) ||
    filteredSkills[0] ||
    skills[0];

  const spotlightMeta = skillBrandMeta[currentSpotlight.name] || {
    icon: Code2,
    color: "#FF6D29",
    note: "Production-tested technology in my full-stack workflow.",
  };
  const SpotlightIcon = spotlightMeta.icon;

  return (
    <section
      id="skills"
      className="relative bg-[#161316] py-16 lg:py-32 border-t border-white/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header + Sliding Filter Tabs */}
        <div className="mb-10 lg:mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#FF6D29] mb-4">
              04 / Technical Stack
            </p>
            <h2 className="text-[clamp(2.2rem,4.5vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-white">
              Tools &amp; technologies.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-2"
          >
            {availableCategories.map((cat) => {
              const isActive = activeCategory === cat;
              const CatIcon = categoryIcons[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? "text-[#161316]"
                      : "border border-white/15 text-[#BABABA] hover:border-white/35 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeSkillTab"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#FF6D29]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {CatIcon && <CatIcon className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>{cat}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split Spotlight + Architectural List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Live Spotlight Stage */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSpotlight.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="relative overflow-hidden border border-white/10 bg-[#1B0D08] p-8 sm:p-10"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-20 blur-3xl"
                  style={{ backgroundColor: spotlightMeta.color }}
                />

                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#FF6D29]">
                      {currentSpotlight.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#BABABA]" aria-hidden="true" />
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="flex h-16 w-16 items-center justify-center border border-white/10 bg-[#161316]">
                      <SpotlightIcon
                        className="h-9 w-9"
                        style={{ color: spotlightMeta.color }}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-white">
                      {currentSpotlight.name}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-[#BABABA]">
                    {spotlightMeta.note}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Elevated Tactile Studio Tiles */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill, idx) => {
                const brand = skillBrandMeta[skill.name];
                const BrandIcon = brand?.icon || Code2;
                const iconColor = brand?.color || "#FF6D29";
                const isSelected = currentSpotlight.id === skill.id;

                return (
                  <motion.button
                    key={skill.id}
                    type="button"
                    layout
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.22 }}
                    whileHover={{ y: -3 }}
                    onMouseEnter={() => setSelectedSkill(skill)}
                    onClick={() => setSelectedSkill(skill)}
                    className={`group relative overflow-hidden rounded-xl border p-4 text-left transition-all duration-200 ${
                      isSelected
                        ? "border-[#FF6D29] bg-gradient-to-br from-[#421C0C]/70 via-[#211008] to-[#161316] text-white shadow-[0_8px_28px_rgba(255,109,41,0.18)]"
                        : "border-white/10 bg-gradient-to-br from-[#1B0D08] to-[#161316] text-[#BABABA] hover:border-white/25 hover:text-white"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-5 -top-5 h-16 w-16 rounded-full blur-xl transition-opacity duration-300 ${
                        isSelected ? "opacity-30" : "opacity-0 group-hover:opacity-20"
                      }`}
                      style={{ backgroundColor: iconColor }}
                    />

                    <div className="relative z-10 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#161316]/90">
                          <BrandIcon
                            className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
                            style={{ color: iconColor }}
                            aria-hidden="true"
                          />
                        </div>
                        <span className="text-[10px] font-medium tracking-widest text-white/35">
                          0{idx + 1}
                        </span>
                      </div>

                      <p className="truncate text-sm font-semibold text-white">
                        {skill.name}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Continuous Marquee Strip */}
        <div className="mt-16 border-y border-white/10 py-5 overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="flex w-max items-center gap-10 whitespace-nowrap"
          >
            {[...skills, ...skills].map((skill, i) => {
              const brand = skillBrandMeta[skill.name];
              const BrandIcon = brand?.icon || Code2;
              const iconColor = brand?.color || "#FF6D29";
              return (
                <div
                  key={`${skill.id}-${i}`}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-[#BABABA]"
                >
                  <BrandIcon
                    className="h-4 w-4"
                    style={{ color: iconColor }}
                    aria-hidden="true"
                  />
                  <span>{skill.name}</span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
