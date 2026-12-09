import React from "react";
import Link from "next/link";
import {
  Mail,
  User,
  Briefcase,
  GraduationCap,
  FolderKanban,
  Cpu,
  ArrowUpRight,
} from "lucide-react";
import { SiGithub, SiNextdotjs, SiTypescript } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import type { PortfolioSettings } from "@/types/portfolio";

interface FooterProps {
  settings: PortfolioSettings;
}

const footerLinks = [
  { label: "About", href: "/#about", icon: User },
  { label: "Experience", href: "/#experience", icon: Briefcase },
  { label: "Education", href: "/#education", icon: GraduationCap },
  { label: "Projects", href: "/#projects", icon: FolderKanban },
  { label: "Skills", href: "/#skills", icon: Cpu },
  { label: "Contact", href: "/#contact", icon: Mail },
];

export function Footer({ settings }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#161316] py-12">
      {/* Subtle warm top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-[#FF6D29]/70 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-8">
        {/* Main Studio Bar */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          {/* Wordmark + Location */}
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FF6D29]/40 bg-[#211008] text-xs font-semibold text-[#FF6D29]">
              JP
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
                {settings.fullName}
              </p>
              <p className="text-xs text-[#BABABA]">
                Full-Stack Developer &bull; {settings.location}
              </p>
            </div>
          </div>

          {/* Quick Links with Icons */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#BABABA]"
          >
            {footerLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <item.icon
                  className="h-3.5 w-3.5 text-[#FF6D29]/80 group-hover:text-[#FF6D29] transition-colors"
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Real Brand Social Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            {settings.githubUrl && (
              <a
                href={settings.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1B0D08] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-[#FF6D29] hover:text-[#FF6D29]"
              >
                <SiGithub className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
              </a>
            )}
            {settings.linkedinUrl && (
              <a
                href={settings.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1B0D08] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-[#FF6D29] hover:text-[#FF6D29]"
              >
                <FaLinkedin className="h-3.5 w-3.5 text-[#0A66C2]" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
              </a>
            )}
            {settings.email && (
              <a
                href={`mailto:${settings.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#FF6D29]/40 bg-[#FF6D29]/10 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#FF6D29] hover:text-[#161316]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Stack Line */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#BABABA]/80">
          <p>
            &copy; {year} {settings.fullName}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-2">
            <span>Crafted with</span>
            <SiNextdotjs className="h-3.5 w-3.5 text-white" aria-hidden="true" />
            <span className="text-white">Next.js</span>
            <span>&amp;</span>
            <SiTypescript className="h-3.5 w-3.5 text-[#3178C6]" aria-hidden="true" />
            <span className="text-white">TypeScript</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
