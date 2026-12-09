export const siteConfig = {
  name: "Jayant Patil",
  title: "Jayant Patil — Full-Stack Developer & Freelance Digital Product Engineer",
  shortTitle: "Jayant Patil",
  role: "Full-Stack Developer & Freelance Digital Product Engineer",
  location: "Nagpur, India",
  experienceYears: "3+ Years",
  availability: "Available for freelance projects",
  description:
    "24-year-old Full-Stack Developer with 3 years of professional experience building modern web applications, scalable backend systems, and digital products.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "jayantpatildev@gmail.com",
  socials: {
    github: "https://github.com/jayantpatil01",
    linkedin: "https://www.linkedin.com/in/jayantpatil01/",
    twitter: process.env.NEXT_PUBLIC_TWITTER_URL || "",
  },
  resumeUrl: "/resume/Jayant-Patil-Resume.pdf",
};

export type SiteConfig = typeof siteConfig;
