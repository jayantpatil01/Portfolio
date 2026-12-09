import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(180),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(191)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only"),
  description: z.string().trim().min(10, "Description is required"),
  longDescription: z.string().trim().nullable().optional(),
  thumbnail: z.string().trim().url().nullable().optional().or(z.literal("")),
  galleryImages: z.array(z.string().trim()).default([]),
  technologies: z.array(z.string().trim().min(1)).default([]),
  keyFeatures: z.array(z.string().trim().min(1)).default([]),
  category: z.string().trim().min(2).max(80).default("Full-Stack"),
  liveUrl: z.string().trim().url().nullable().optional().or(z.literal("")),
  githubUrl: z.string().trim().url().nullable().optional().or(z.literal("")),
  role: z.string().trim().min(2).max(120).default("Full-Stack Developer"),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export const projectUpdateSchema = projectSchema.partial();

export const experienceSchema = z.object({
  position: z.string().trim().min(2).max(160),
  company: z.string().trim().min(2).max(160),
  employmentType: z.string().trim().min(2).max(60).default("Full-time"),
  location: z.string().trim().max(120).nullable().optional(),
  duration: z.string().trim().min(2).max(100),
  startDate: z.string().trim().max(40).nullable().optional(),
  endDate: z.string().trim().max(40).nullable().optional(),
  isCurrent: z.boolean().default(false),
  responsibilities: z.array(z.string().trim().min(1)).default([]),
  technologies: z.array(z.string().trim().min(1)).default([]),
  contributions: z.array(z.string().trim().min(1)).default([]),
  sortOrder: z.number().int().default(0),
  published: z.boolean().default(true),
});

export const experienceUpdateSchema = experienceSchema.partial();

export const skillSchema = z.object({
  name: z.string().trim().min(1).max(100),
  category: z.string().trim().min(2).max(80),
  description: z.string().trim().max(255).nullable().optional(),
  sortOrder: z.number().int().default(0),
  published: z.boolean().default(true),
});

export const skillUpdateSchema = skillSchema.partial();

export const serviceSchema = z.object({
  title: z.string().trim().min(2).max(140),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(160)
    .regex(/^[a-z0-9-]+$/),
  summary: z.string().trim().min(10),
  deliverables: z.array(z.string().trim().min(1)).default([]),
  problemsSolved: z.array(z.string().trim().min(1)).default([]),
  technologies: z.array(z.string().trim().min(1)).default([]),
  ctaText: z.string().trim().min(2).max(80).default("Discuss Your Project"),
  sortOrder: z.number().int().default(0),
  published: z.boolean().default(true),
});

export const serviceUpdateSchema = serviceSchema.partial();

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(191),
  subject: z.string().trim().min(3, "Please enter a subject.").max(200),
  projectType: z.string().trim().min(2).max(80),
  budgetRange: z.string().trim().max(80).nullable().optional(),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(5000),
  // Honeypot field to catch automated spam bots
  website: z.string().max(0).optional(),
});

export const siteSettingsSchema = z.object({
  fullName: z.string().trim().min(2).max(120).optional(),
  headline: z.string().trim().min(5).max(255).optional(),
  subheadline: z.string().trim().min(10).optional(),
  aboutIntro: z.string().trim().min(10).optional(),
  aboutApproach: z.string().trim().min(10).optional(),
  location: z.string().trim().min(2).max(100).optional(),
  experienceYears: z.string().trim().min(1).max(40).optional(),
  availableForFreelance: z.boolean().optional(),
  email: z.string().trim().email().max(191).optional(),
  githubUrl: z.string().trim().url().max(300).optional(),
  linkedinUrl: z.string().trim().url().max(300).optional(),
  twitterUrl: z.string().trim().max(300).nullable().optional(),
  resumeUrl: z.string().trim().max(300).optional(),
  profilePhotoUrl: z.string().trim().max(300).nullable().optional(),
});
