import {
  portfolioExperiences,
  portfolioProjects,
  portfolioServices,
  portfolioSettings,
  portfolioSkills,
} from "@/data/portfolio";
import type {
  PortfolioExperience,
  PortfolioProject,
  PortfolioService,
  PortfolioSettings,
  PortfolioSkill,
} from "@/types/portfolio";

export async function getPortfolioData(): Promise<{
  settings: PortfolioSettings;
  projects: PortfolioProject[];
  experiences: PortfolioExperience[];
  skills: PortfolioSkill[];
  services: PortfolioService[];
}> {
  return {
    settings: portfolioSettings,
    projects: portfolioProjects,
    experiences: portfolioExperiences,
    skills: portfolioSkills,
    services: portfolioServices,
  };
}

export async function getProjectBySlug(
  slug: string
): Promise<PortfolioProject | null> {
  return portfolioProjects.find((p) => p.slug === slug) ?? null;
}
