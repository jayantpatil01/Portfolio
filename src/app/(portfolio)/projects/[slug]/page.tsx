import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ExternalLink, Code2, CheckCircle2 } from "lucide-react";
import { getProjectBySlug, getPortfolioData } from "@/services/portfolio";
import { portfolioProjects } from "@/data/portfolio";
import { Footer } from "@/components/sections/Footer";

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({
    slug: project.slug,
  }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: project.thumbnail ? [project.thumbnail] : [],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [project, { settings }] = await Promise.all([
    getProjectBySlug(slug),
    getPortfolioData(),
  ]);

  if (!project) {
    notFound();
  }

  return (
    <>
      <article className="min-h-screen bg-[#1B0D08] pt-28 pb-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#BABABA] hover:text-[#FF6D29] transition-colors mb-10"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <header className="space-y-6 border-b border-white/10 pb-10">
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#FF6D29]">
              <span>{project.category}</span>
              <span aria-hidden="true">•</span>
              <span className="text-[#BABABA]">{project.role}</span>
            </div>

            <h1 className="text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-white">
              {project.title}
            </h1>

            <p className="text-lg sm:text-xl leading-relaxed text-[#BABABA]">
              {project.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF6D29] px-6 py-3 text-xs font-semibold text-[#161316] hover:bg-white transition-colors"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>View Live Project</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-medium text-white hover:border-[#FF6D29] hover:text-[#FF6D29] transition-colors"
                >
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span>View Source Code</span>
                </a>
              )}
            </div>
          </header>

          {project.thumbnail && (
            <div className="relative my-12 aspect-[16/9] w-full overflow-hidden border border-white/10 bg-[#161316]">
              <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-contain"
              />
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12">
            <div className="lg:col-span-8 space-y-8">
              <section>
                <h2 className="text-xl font-semibold text-white mb-4">
                  Project Overview &amp; Architecture
                </h2>
                <div className="prose prose-invert max-w-none text-base leading-relaxed text-[#BABABA] whitespace-pre-line">
                  {project.longDescription || project.description}
                </div>
              </section>

              {project.keyFeatures.length > 0 && (
                <section className="border-t border-white/10 pt-8">
                  <h2 className="text-xl font-semibold text-white mb-4">
                    Key Features
                  </h2>
                  <ul className="space-y-3">
                    {project.keyFeatures.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-base text-[#BABABA]"
                      >
                        <CheckCircle2
                          className="h-5 w-5 shrink-0 text-[#FF6D29] mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.galleryImages.length > 1 && (
                <section className="border-t border-white/10 pt-8">
                  <h2 className="text-xl font-semibold text-white mb-6">
                    Application Screens
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.galleryImages.map((img, i) => (
                      <div
                        key={img}
                        className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#161316]"
                      >
                        <Image
                          src={img}
                          alt={`${project.title} screen ${i + 1}`}
                          fill
                          sizes="(max-width: 640px) 100vw, 480px"
                          className="object-contain"
                        />
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="border border-white/10 bg-[#161316] p-6 space-y-4">
                <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[#FF6D29]">
                  Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
      <Footer settings={settings} />
    </>
  );
}
