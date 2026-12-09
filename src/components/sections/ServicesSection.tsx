"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Palette, Terminal, Database, ShoppingBag, Zap } from "lucide-react";
import type { PortfolioService } from "@/types/portfolio";

const serviceIcons = [Layers, Palette, Terminal, Database, ShoppingBag, Zap];

interface ServicesSectionProps {
  services: PortfolioService[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative bg-atmosphere-subtle py-16 lg:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 lg:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#FF6D29] mb-4">
              05 / Freelance Services
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
              How I can help your business.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#BABABA]">
            From initial architecture to production deployment—direct,
            transparent engineering for startups and businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group flex flex-col justify-between border border-white/10 bg-[#161316]/80 p-8 transition-colors hover:border-[#FF6D29]/50"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium tracking-widest text-[#FF6D29]">
                    0{idx + 1}
                  </span>
                  {(() => {
                    const Icon = serviceIcons[idx % serviceIcons.length];
                    return <Icon className="h-5 w-5 text-[#FF6D29]" aria-hidden="true" />;
                  })()}
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {service.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#BABABA]">
                  {service.summary}
                </p>

                {service.deliverables.length > 0 && (
                  <div className="pt-2">
                    <p className="text-xs font-medium uppercase tracking-wider text-white/70 mb-2">
                      Deliverables
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#BABABA]">
                      {service.deliverables.map((d, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#FF6D29]"
                          />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {service.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/10 px-2.5 py-0.5 text-[11px] text-[#BABABA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-8 pt-5 border-t border-white/10">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white group-hover:text-[#FF6D29] transition-colors"
                >
                  <span>{service.ctaText}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
