import React from "react";
import { getPortfolioData } from "@/services/portfolio";
import { HeroPushReveal } from "@/components/sections/HeroPushReveal";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { EducationSection } from "@/components/education/EducationSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/sections/Footer";

export default async function HomePage() {
  const { settings, projects, experiences, skills, services } =
    await getPortfolioData();

  return (
    <>
      <HeroPushReveal settings={settings} />
      <AboutSection settings={settings} />
      <ExperienceSection experiences={experiences} />
      <EducationSection />
      <ProjectsSection projects={projects} />
      <SkillsSection skills={skills} />
      <ServicesSection services={services} />
      <ProcessSection />
      <ContactSection settings={settings} />
      <Footer settings={settings} />
    </>
  );
}
