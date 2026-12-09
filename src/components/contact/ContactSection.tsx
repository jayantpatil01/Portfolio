"use client";

import React from "react";
import { Mail, Code2, Globe, FileDown } from "lucide-react";
import { ContactForm } from "./ContactForm";
import type { PortfolioSettings } from "@/types/portfolio";

interface ContactSectionProps {
  settings: PortfolioSettings;
}

export function ContactSection({ settings }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative bg-atmosphere py-16 lg:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#FF6D29] mb-4">
                07 / Contact
              </p>
              <h2 className="text-[clamp(2.2rem,4.5vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-white">
                Have an idea? Let&apos;s make it real.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#BABABA]">
                Whether you&apos;re hiring or looking to build something
                meaningful, I&apos;d love to hear from you.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10">
              {settings.email && (
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-3 text-sm sm:text-base text-white hover:text-[#FF6D29] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#FF6D29]" aria-hidden="true" />
                  <span>{settings.email}</span>
                </a>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {settings.githubUrl && (
                  <a
                    href={settings.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#1B0D08]/60 px-4 py-2 text-xs font-medium text-white hover:border-[#FF6D29] hover:text-[#FF6D29] transition-colors"
                  >
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
                {settings.linkedinUrl && (
                  <a
                    href={settings.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#1B0D08]/60 px-4 py-2 text-xs font-medium text-white hover:border-[#FF6D29] hover:text-[#FF6D29] transition-colors"
                  >
                    <Globe className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {settings.resumeUrl && (
                  <a
                    href={settings.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#1B0D08]/60 px-4 py-2 text-xs font-medium text-white hover:border-[#FF6D29] hover:text-[#FF6D29] transition-colors"
                  >
                    <FileDown className="h-4 w-4" aria-hidden="true" />
                    <span>Resume</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Simple Contact Form */}
          <div className="lg:col-span-7 border border-white/15 bg-[#161316]/85 backdrop-blur-md">
            <ContactForm email={settings.email} />
          </div>
        </div>
      </div>
    </section>
  );
}
