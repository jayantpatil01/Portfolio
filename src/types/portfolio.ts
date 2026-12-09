export interface PortfolioProject {
  id: number;
  title: string;
  slug: string;
  description: string;
  longDescription: string | null;
  thumbnail: string | null;
  galleryImages: string[];
  technologies: string[];
  keyFeatures: string[];
  category: string;
  liveUrl: string | null;
  githubUrl: string | null;
  role: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
}

export interface PortfolioExperience {
  id: number;
  position: string;
  company: string;
  employmentType: string;
  location: string | null;
  duration: string;
  startDate: string | null;
  endDate: string | null;
  isCurrent: boolean;
  responsibilities: string[];
  technologies: string[];
  contributions: string[];
  sortOrder: number;
}

export interface PortfolioSkill {
  id: number;
  name: string;
  category: string;
  description: string | null;
  sortOrder: number;
}

export interface PortfolioService {
  id: number;
  title: string;
  slug: string;
  summary: string;
  deliverables: string[];
  problemsSolved: string[];
  technologies: string[];
  ctaText: string;
  sortOrder: number;
}

export interface PortfolioSettings {
  fullName: string;
  headline: string;
  subheadline: string;
  aboutIntro: string;
  aboutApproach: string;
  location: string;
  experienceYears: string;
  availableForFreelance: boolean;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  twitterUrl: string | null;
  resumeUrl: string;
  profilePhotoUrl: string | null;
}
