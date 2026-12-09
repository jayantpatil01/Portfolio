"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Home, User, Briefcase, GraduationCap, FolderKanban, Cpu, Mail } from "lucide-react";
import { navigationItems } from "@/config/navigation";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { useLenis } from "@/components/animations/SmoothScrollProvider";

const navIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  home: Home,
  about: User,
  experience: Briefcase,
  education: GraduationCap,
  projects: FolderKanban,
  skills: Cpu,
  contact: Mail,
};

export function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { scrollTo } = useLenis();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (pathname === "/") {
      e.preventDefault();
      scrollTo(`#${sectionId}`);
      setMobileOpen(false);
    } else {
      setMobileOpen(false);
    }
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navigationItems
      .map((item) => document.getElementById(item.sectionId))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#1B0D08]/85 backdrop-blur-md border-b border-white/10 py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        {/* Wordmark */}
        <Link
          href="/#home"
          className="group flex items-center gap-2.5 text-white focus-visible:outline-none"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[#FF6D29] transition-transform duration-300 group-hover:scale-125" />
          <span className="text-sm font-semibold tracking-[0.14em] uppercase">
            Jayant Patil
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-7">
          {navigationItems.map((item) => {
            const isActive = activeSection === item.sectionId;
            const Icon = navIcons[item.sectionId];
            return (
              <li key={item.sectionId}>
                <Link
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.sectionId)}
                  className={`relative inline-flex items-center gap-1.5 text-sm tracking-wide transition-colors duration-200 py-1 ${
                    isActive
                      ? "text-white font-medium"
                      : "text-[#BABABA] hover:text-white"
                  }`}
                >
                  {Icon && (
                    <Icon
                      className={`h-3.5 w-3.5 ${
                        isActive ? "text-[#FF6D29]" : "text-[#BABABA]/70"
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#FF6D29]"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <MagneticButton>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#FF6D29]/60 bg-[#FF6D29]/10 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#FF6D29] hover:text-[#161316]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </MagneticButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white hover:border-[#FF6D29] transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#1B0D08]/95 backdrop-blur-lg px-6 py-6">
          <ul className="flex flex-col gap-4">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.sectionId;
              const Icon = navIcons[item.sectionId];
              return (
                <li key={item.sectionId}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.sectionId)}
                    className={`flex items-center gap-3 py-2 text-lg ${
                      isActive ? "text-[#FF6D29] font-medium" : "text-[#BABABA]"
                    }`}
                  >
                    {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6D29] px-6 py-3 text-sm font-semibold text-[#161316]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
