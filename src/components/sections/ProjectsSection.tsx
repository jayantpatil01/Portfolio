"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import type { PortfolioProject } from "@/types/portfolio";

interface ProjectsSectionProps {
  projects: PortfolioProject[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const categories = [
    "All",
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative bg-[#1B0D08] py-16 lg:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 lg:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#FF6D29] mb-4">
              03 / Selected Work
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
              Featured projects.
            </h2>
          </div>

          {categories.length > 2 && (
            <div className="flex flex-wrap gap-2" aria-label="Filter projects by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-[#FF6D29] text-[#161316]"
                      : "border border-white/15 text-[#BABABA] hover:border-white/40 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="border border-white/10 bg-[#161316]/60 p-12 text-center">
            <p className="text-[#BABABA]">
              No projects published yet. Add projects from the Admin Dashboard.
            </p>
          </div>
        ) : (
          <div className="space-y-16 lg:space-y-24">
            {filtered.map((project, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-white/10 pb-16 lg:pb-24 last:border-b-0 last:pb-0"
                >
                  {/* Visual Showcase */}
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group relative block aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#161316]"
                    >
                      {project.thumbnail ? (
                        <Image
                          src={project.thumbnail}
                          alt={project.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col justify-between p-8 bg-gradient-to-br from-[#211008] via-[#421C0C]/40 to-[#161316]">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#FF6D29]">
                              {project.category}
                            </span>
                            <span className="text-xs text-[#BABABA]">
                              0{idx + 1}
                            </span>
                          </div>
                          <div>
                            <p className="text-2xl sm:text-3xl font-semibold text-white group-hover:text-[#FF6D29] transition-colors">
                              {project.title}
                            </p>
                            <p className="mt-2 text-sm text-[#BABABA]">
                              View Case Study &amp; Architecture
                            </p>
                          </div>
                        </div>
                      )}
                    </Link>
                  </div>

                  {/* Editorial Details */}
                  <div
                    className={`lg:col-span-5 space-y-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-[#FF6D29]">
                      <span>{project.category}</span>
                      <span aria-hidden="true">•</span>
                      <span className="text-[#BABABA]">{project.role}</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="hover:text-[#FF6D29] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="text-base leading-relaxed text-[#BABABA]">
                      {project.description}
                    </p>

                    {project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-[#BABABA]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#161316] transition-colors hover:bg-[#FF6D29]"
                      >
                        <span>Read Case Study</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#BABABA] hover:text-white transition-colors"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#BABABA] hover:text-white transition-colors"
                        >
                          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
