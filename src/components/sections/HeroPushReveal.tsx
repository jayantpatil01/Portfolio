"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
  Briefcase,
  Sparkles,
} from "lucide-react";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiMysql,
} from "react-icons/si";
import { MagneticButton } from "@/components/animations/MagneticButton";
import type { PortfolioSettings } from "@/types/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface HeroPushRevealProps {
  settings: PortfolioSettings;
}

export function HeroPushReveal({ settings }: HeroPushRevealProps) {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        ".hero-curtain",
        { scaleY: 1, transformOrigin: "top center" },
        { scaleY: 0, duration: 0.55, ease: "power4.inOut" }
      )
        .fromTo(
          ".hero-reveal-line",
          { yPercent: 115, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.65, stagger: 0.08 },
          "-=0.35"
        )
        .fromTo(
          ".hero-fade",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.08 },
          "-=0.5"
        )
        .fromTo(
          ".hero-card",
          { y: 32, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, duration: 0.85 },
          "-=0.6"
        );

      if (heroRef.current && contentRef.current) {
        gsap.to(contentRef.current, {
          yPercent: -10,
          opacity: 0.3,
          scale: 0.985,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full overflow-hidden bg-atmosphere flex flex-col justify-between pt-24 pb-8 lg:pt-32 lg:pb-12"
    >
      {/* Push-reveal entrance curtain */}
      <div
        aria-hidden="true"
        className="hero-curtain pointer-events-none fixed inset-0 z-40 bg-[#161316]"
      />

      {/* Interactive cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-500"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255, 109, 41, 0.16), transparent 60%)`,
        }}
      />

      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
          backgroundSize: "88px 88px",
        }}
      />

      {/* Oversized architectural watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-0 select-none text-[clamp(6rem,16vw,14rem)] font-semibold leading-none tracking-[-0.04em] text-white/[0.025]"
      >
        PATIL
      </div>

      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-10 my-auto"
      >
        {/* ================= MOBILE DEDICATED HERO (< lg) ================= */}
        <div className="lg:hidden flex flex-col justify-between gap-6">
          {/* Compact Top Bar */}
          <div className="hero-fade flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
            <div className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF6D29]" aria-hidden="true" />
              <span className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#BABABA]">
                {settings.location}
              </span>
            </div>
            {settings.availableForFreelance && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6D29]/40 bg-[#1B0D08]/70 px-2.5 py-1 text-[10px] font-medium text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF6D29]" />
                Available
              </span>
            )}
          </div>

          {/* Compact Identity Strip */}
          <div className="hero-card flex items-center gap-3">
            {settings.profilePhotoUrl ? (
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#FF6D29]/60">
                <Image
                  src={settings.profilePhotoUrl}
                  alt={settings.fullName}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#FF6D29]/50 bg-[#161316] text-sm font-semibold text-[#FF6D29]">
                JP
              </div>
            )}
            <div>
              <p className="text-sm font-semibold tracking-[0.08em] uppercase text-white">
                {settings.fullName}
              </p>
              <p className="text-xs text-[#FF6D29]">
                Full-Stack Developer &amp; Product Engineer
              </p>
            </div>
          </div>

          {/* Mobile Editorial Headline */}
          <h1 className="text-[2.15rem] sm:text-[2.75rem] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
            <span className="block overflow-hidden pb-1.5 -mb-1.5">
              <span className="hero-reveal-line block">Building digital</span>
            </span>
            <span className="block overflow-hidden pb-1.5 -mb-1.5">
              <span className="hero-reveal-line block">
                experiences that{" "}
                <span className="underline decoration-[#FF6D29] decoration-2 underline-offset-4">
                  move
                </span>
              </span>
            </span>
            <span className="block overflow-hidden pb-1.5 -mb-1.5">
              <span className="hero-reveal-line block">businesses forward.</span>
            </span>
          </h1>

          <p className="hero-fade text-sm leading-relaxed text-[#BABABA]">
            {settings.subheadline}
          </p>

          {/* Compact Core Stack Icons */}
          <div className="hero-fade flex flex-wrap items-center gap-2">
            {[
              { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
              { name: "React", icon: SiReact, color: "#61DAFB" },
              { name: "TS", icon: SiTypescript, color: "#3178C6" },
              { name: "Node", icon: SiNodedotjs, color: "#339933" },
              { name: "MySQL", icon: SiMysql, color: "#4479A1" },
            ].map((tech) => (
              <span
                key={tech.name}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#161316]/75 px-2.5 py-1 text-[11px] font-medium text-white/90"
              >
                <tech.icon
                  className="h-3 w-3"
                  style={{ color: tech.color }}
                  aria-hidden="true"
                />
                <span>{tech.name}</span>
              </span>
            ))}
          </div>

          {/* Mobile CTAs */}
          <div className="hero-fade grid grid-cols-2 gap-3 pt-1">
            <Link
              href="/#projects"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FF6D29] px-4 py-3 text-xs font-semibold text-[#161316]"
            >
              <span>My Work</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-[#1B0D08]/60 px-4 py-3 text-xs font-medium text-white"
            >
              <span>Let&apos;s Talk</span>
            </Link>
          </div>
        </div>

        {/* ================= DESKTOP HERO (lg+) ================= */}
        <div className="hidden lg:block">
        {/* Top Metadata Row */}
        <div className="hero-fade mb-6 lg:mb-10 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 border-b border-white/10 pb-4 lg:pb-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#1B0D08]/50 px-3 sm:px-4 py-1 sm:py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6D29]" aria-hidden="true" />
            <p className="whitespace-nowrap text-[10px] sm:text-xs font-medium tracking-[0.12em] sm:tracking-[0.2em] uppercase text-white/90">
              Independent Developer
              <span className="mx-1.5 sm:mx-2 text-[#FF6D29]">/</span>
              <span className="text-[#BABABA]">{settings.location}</span>
            </p>
          </div>

          {settings.availableForFreelance && (
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#FF6D29]/40 bg-[#1B0D08]/70 px-4 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6D29] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6D29]" />
              </span>
              <span className="text-xs font-medium tracking-wide text-white">
                Available for freelance projects
              </span>
            </div>
          )}
        </div>

        {/* Main Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
          {/* Left: Oversized Editorial Headline */}
          <div className="lg:col-span-7 space-y-5 lg:space-y-8">
            <h1 className="text-[clamp(2.2rem,8.5vw,5.25rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-white">
              <span className="block overflow-hidden pb-2 -mb-2">
                <span className="hero-reveal-line block">Building digital</span>
              </span>
              <span className="block overflow-hidden pb-2 -mb-2">
                <span className="hero-reveal-line block">
                  experiences that{" "}
                  <span className="text-white underline decoration-[#FF6D29] decoration-2 underline-offset-8">
                    move
                  </span>
                </span>
              </span>
              <span className="block overflow-hidden pb-2 -mb-2">
                <span className="hero-reveal-line block">
                  businesses forward.
                </span>
              </span>
            </h1>

            {/* CTAs */}
            <div className="hero-fade flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <MagneticButton className="w-full sm:w-auto">
                <Link
                  href="/#projects"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#FF6D29] px-7 py-3.5 text-sm font-semibold text-[#161316] transition-all duration-200 hover:bg-white shadow-lg shadow-[#FF6D29]/20"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </MagneticButton>

              <MagneticButton className="w-full sm:w-auto">
                <Link
                  href="/#contact"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-white/25 bg-[#1B0D08]/60 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-all duration-200 hover:border-[#FF6D29] hover:text-[#FF6D29]"
                >
                  <span>Let&apos;s Work Together</span>
                </Link>
              </MagneticButton>
            </div>
          </div>

          {/* Right: Editorial Studio Identity Card */}
          <div className="lg:col-span-5">
            <div className="hero-card border border-white/15 bg-[#161316]/75 backdrop-blur-md p-5 sm:p-8 space-y-4 sm:space-y-6">
              <div className="flex items-center gap-4">
                {settings.profilePhotoUrl ? (
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#FF6D29]/60">
                    <Image
                      src={settings.profilePhotoUrl}
                      alt={settings.fullName}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#FF6D29]/50 bg-[#211008] text-lg font-semibold text-[#FF6D29]">
                    JP
                  </div>
                )}

                <div>
                  <p className="text-lg sm:text-xl font-semibold tracking-[0.06em] uppercase text-white">
                    {settings.fullName}
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#FF6D29]">
                    Full-Stack Developer &amp; Product Engineer
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#BABABA]">
                {settings.subheadline}
              </p>

              <div className="border-t border-white/10 pt-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/60 mb-3 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF6D29]" aria-hidden="true" />
                  <span>Core Stack</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
                    { name: "React.js", icon: SiReact, color: "#61DAFB" },
                    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
                    { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
                    { name: "MySQL", icon: SiMysql, color: "#4479A1" },
                  ].map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/90"
                    >
                      <tech.icon
                        className="h-3.5 w-3.5"
                        style={{ color: tech.color }}
                        aria-hidden="true"
                      />
                      <span>{tech.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Bottom Status Bar & Scroll Indicator */}
      <div className="hero-fade relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10 pt-10">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-6 text-xs sm:text-sm text-[#BABABA]">
          <div className="flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-[#FF6D29]" aria-hidden="true" />
              <span>{settings.experienceYears} of Experience</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#FF6D29]" aria-hidden="true" />
              <span>Location: {settings.location}</span>
            </span>
          </div>

          <Link
            href="/#about"
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#BABABA] hover:text-white transition-colors"
          >
            <span>Scroll to explore</span>
            <ArrowDown
              className="h-4 w-4 text-[#FF6D29] transition-transform duration-300 group-hover:translate-y-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
