import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { GitHubIcon } from "@/components/SocialIcons";
import { PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found | Prathik C" };

  return {
    title: `${project.title} | Prathik C`,
    description: project.storyText,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-[#070807] text-[#f4f6f1]">
      <Navbar activePath={`/projects/${project.slug}`} />

      <main className="mx-auto max-w-3xl px-5 sm:px-8 py-12 sm:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.16em] text-[#9ca397] hover:text-[#c8f135] transition-colors mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to interactive story</span>
        </Link>

        <article className="relative border border-[#c8f135]/35 bg-[#0b0d0a] p-6 sm:p-10">
          <span className="corner-bracket top-[-1px] left-[-1px] border-t-2 border-l-2" />
          <span className="corner-bracket top-[-1px] right-[-1px] border-t-2 border-r-2" />
          <span className="corner-bracket bottom-[-1px] left-[-1px] border-b-2 border-l-2" />
          <span className="corner-bracket bottom-[-1px] right-[-1px] border-b-2 border-r-2" />

          <p className="font-display text-[11px] uppercase tracking-[0.2em] text-[#c8f135]">
            {project.categoryLabel} {"//"} {project.shortTag}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#f4f6f1]">
            {project.title}
          </h1>
          <p className="mt-1 text-base text-[#9ca397]">{project.subtitle}</p>

          <div className="mt-6 space-y-3 text-base leading-relaxed text-[#9ca397]">
            {project.narrative.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          {project.designPrinciple && (
            <div className="mt-6 border-l-2 border-[#c8f135] bg-[#c8f135]/[0.05] px-4 py-3">
              <p className="font-display text-[10px] uppercase tracking-[0.18em] text-[#c8f135]">
                {project.designPrinciple.label}
              </p>
              <p className="mt-1 text-sm sm:text-base text-[#f4f6f1]">
                {project.designPrinciple.statement}
              </p>
            </div>
          )}

          <div className="mt-8">
            <h2 className="font-display text-[11px] uppercase tracking-[0.18em] text-[#767d72]">
              Key Capabilities & Architecture
            </h2>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#f4f6f1]">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c8f135]"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.inProgressNote && (
            <p className="mt-6 inline-flex items-center gap-2 rounded-[2px] border border-[#c8f135]/30 bg-[#c8f135]/[0.05] px-3 py-1.5 font-display text-[11px] tracking-[0.06em] text-[#c8f135]">
              {project.inProgressNote}
            </p>
          )}

          <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[2px] border border-white/10 bg-[#121511] px-2.5 py-1 font-display text-[11px] uppercase tracking-[0.08em] text-[#f4f6f1]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 shrink-0 rounded-[2px] bg-[#c8f135] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#070807] transition-colors hover:bg-[#d8ff4d]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>View on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </article>
      </main>
    </div>
  );
}
