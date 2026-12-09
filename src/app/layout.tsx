import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-fallback-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      "Jayant Patil — Full-Stack Developer & Freelance Product Engineer | India",
    template: `%s | ${siteConfig.shortTitle}`,
  },
  description:
    "Hire Jayant Patil, a Full-Stack Software Developer from Nagpur, India with 2.5+ years of experience building 10+ production web apps, ERPs, and real-time platforms using Next.js, React, Node.js, TypeScript, MySQL, and PHP/Laravel. Available for full-time roles and freelance projects.",
  keywords: [
    "Jayant Patil",
    "Full-Stack Developer India",
    "Freelance Full-Stack Developer",
    "Hire Next.js Developer",
    "React Developer Nagpur",
    "Node.js Backend Developer",
    "MERN Stack Developer",
    "PHP Laravel Developer",
    "Freelance Web Application Developer",
    "SaaS & ERP Developer",
    "TypeScript Developer",
    "MySQL PostgreSQL Redis",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Technology",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title:
      "Jayant Patil — Full-Stack Developer & Freelance Digital Product Engineer",
    description:
      "Full-Stack Developer building scalable web applications, B2B ERPs, and real-time platforms with Next.js, React, Node.js, TypeScript, and MySQL. Open for full-time roles and freelance projects.",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Jayant Patil — Full-Stack Developer & Freelance Product Engineer",
    description:
      "Building scalable web applications, REST APIs, and digital products. Available for freelance projects and full-time engineering roles.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.name,
        jobTitle: siteConfig.role,
        url: siteConfig.url,
        email: siteConfig.email,
        sameAs: [siteConfig.socials.github, siteConfig.socials.linkedin].filter(
          Boolean
        ),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Nagpur",
          addressRegion: "Maharashtra",
          addressCountry: "India",
        },
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU)",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "RKDF University, Bhopal",
          },
        ],
        knowsAbout: [
          "Next.js",
          "React.js",
          "TypeScript",
          "Node.js",
          "Express.js",
          "MySQL",
          "PostgreSQL",
          "MongoDB",
          "Redis",
          "PHP",
          "Laravel",
          "Docker",
          "REST APIs",
          "n8n Automation",
          "AI API Integrations",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.url}/#service`,
        name: "Jayant Patil — Full-Stack Web Development & Consulting",
        url: siteConfig.url,
        provider: { "@id": `${siteConfig.url}/#person` },
        areaServed: ["India", "Worldwide"],
        serviceType: [
          "Full-Stack Web Development",
          "Frontend Engineering",
          "Backend & REST API Architecture",
          "Database Design",
          "E-Commerce Development",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Is Jayant Patil available for freelance projects or full-time roles?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Jayant Patil is available for both freelance web development projects and full-time Full-Stack Software Developer roles (remote or in India).",
            },
          },
          {
            "@type": "Question",
            name: "What technologies does Jayant Patil specialize in?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Jayant specializes in Next.js, React.js, TypeScript, Node.js, Express.js, MySQL, PostgreSQL, MongoDB, Redis, PHP/Laravel, Docker, and AI API integrations (Gemini, OpenAI, Groq).",
            },
          },
          {
            "@type": "Question",
            name: "How can I contact or hire Jayant Patil?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can reach Jayant directly via email at jayantpatildev@gmail.com, through the contact form on this portfolio, or on LinkedIn at linkedin.com/in/jayantpatil01.",
            },
          },
        ],
      },
    ],
  };

  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
