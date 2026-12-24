import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail, GraduationCap, Code2, Layers } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ResumeButton } from "@/components/ResumeButton";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import {
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Quick View | Prathik C — AI / ML Developer",
  description:
    "Recruiter-friendly quick summary of Prathik C's projects, technical skills, education, resume, and contact details.",
};

export default function QuickViewPage() {
  return (
    <div className="min-h-screen bg-[#070807] text-[#f4f6f1]">
      <Navbar activePath="/quick" />

      <main className="mx-auto max-w-5xl px-5 sm:px-8 py-12 sm:py-16 space-y-16">
        {/* Header / Summary */}
        <section className="border-b border-white/[0.08] pb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.16em] text-[#9ca397] hover:text-[#c8f135] transition-colors mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to interactive story</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="font-display text-xs uppercase tracking-[0.2em] text-[#c8f135] mb-2">
                Recruiter Quick View // Static Edition
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#f4f6f1]">
                {PROFILE.fullName}
              </h1>
              <p className="mt-2 font-display text-sm uppercase tracking-[0.14em] text-[#9ca397]">
                {PROFILE.role} · {PROFILE.availability}
              </p>
            </div>
            <ResumeButton variant="primary" label="Download Resume" />
          </div>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#9ca397]">
            {PROFILE.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 text-[#f4f6f1] hover:text-[#c8f135] transition-colors"
            >
              <Mail className="h-4 w-4 text-[#c8f135]" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
            <span className="text-white/20" aria-hidden="true">·</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#f4f6f1] hover:text-[#c8f135] transition-colors"
            >
              <LinkedInIcon className="h-4 w-4 text-[#c8f135]" />
              <span>linkedin.com/in/prathik-c</span>
            </a>
            <span className="text-white/20" aria-hidden="true">·</span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#f4f6f1] hover:text-[#c8f135] transition-colors"
            >
              <GitHubIcon className="h-4 w-4 text-[#c8f135]" />
              <span>github.com/Prathik-c</span>
            </a>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-24 space-y-8">
          <div className="flex items-center gap-2.5">
            <Layers className="h-4 w-4 text-[#c8f135]" aria-hidden="true" />
            <h2 className="font-display text-xs uppercase tracking-[0.22em] text-[#c8f135]">
              Projects ({PROJECTS.length})
            </h2>
          </div>

          <div className="space-y-6">
            {PROJECTS.map((project) => (
              <article
                key={project.slug}
                className="relative border border-white/[0.08] bg-[#0d0f0c] p-6 sm:p-8"
              >
                <span className="corner-bracket top-[-1px] left-[-1px] border-t border-l" />
                <span className="corner-bracket bottom-[-1px] right-[-1px] border-b border-r" />

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div>
                    <p className="font-display text-[11px] uppercase tracking-[0.18em] text-[#767d72]">
                      {project.categoryLabel} {"//"} {project.shortTag}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#f4f6f1]">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#9ca397]">{project.subtitle}</p>
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 self-start rounded-[2px] border border-white/15 px-3.5 py-2 font-display text-[11px] uppercase tracking-[0.12em] text-[#f4f6f1] transition-colors hover:border-[#c8f135]/60 hover:text-[#c8f135]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-5 space-y-2 text-sm leading-relaxed text-[#9ca397]">
                  {project.narrative.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                {project.designPrinciple && (
                  <div className="mt-5 border-l-2 border-[#c8f135] bg-[#c8f135]/[0.04] px-4 py-3">
                    <p className="font-display text-[10px] uppercase tracking-[0.18em] text-[#c8f135]">
                      {project.designPrinciple.label}
                    </p>
                    <p className="mt-1 text-sm text-[#f4f6f1]">
                      {project.designPrinciple.statement}
                    </p>
                  </div>
                )}

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-[#9ca397]">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#c8f135]" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {project.inProgressNote && (
                  <p className="mt-4 inline-flex items-center gap-2 rounded-[2px] border border-[#c8f135]/30 bg-[#c8f135]/[0.05] px-3 py-1.5 font-display text-[11px] tracking-[0.06em] text-[#c8f135]">
                    {project.inProgressNote}
                  </p>
                )}

                <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[2px] border border-white/10 bg-white/[0.02] px-2.5 py-1 font-display text-[11px] uppercase tracking-[0.08em] text-[#f4f6f1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section id="skills" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2.5">
            <Code2 className="h-4 w-4 text-[#c8f135]" aria-hidden="true" />
            <h2 className="font-display text-xs uppercase tracking-[0.22em] text-[#c8f135]">
              Technical Skills
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="border border-white/[0.08] bg-[#0d0f0c] p-5"
              >
                <h3 className="font-display text-[11px] uppercase tracking-[0.18em] text-[#767d72]">
                  {group.category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-[2px] border border-white/10 bg-[#121511] px-2.5 py-1 text-xs text-[#f4f6f1]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-4 w-4 text-[#c8f135]" aria-hidden="true" />
            <h2 className="font-display text-xs uppercase tracking-[0.22em] text-[#c8f135]">
              Education
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="border border-white/[0.08] bg-[#0d0f0c] p-6"
              >
                <p className="font-display text-[11px] uppercase tracking-[0.16em] text-[#c8f135]">
                  {edu.period}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-[#f4f6f1]">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-[#9ca397]">
                  {edu.institution} · {edu.location}
                </p>
                <p className="mt-3 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#f4f6f1]">
                  {edu.score}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Footer */}
        <section
          id="contact"
          className="scroll-mt-24 border-t border-white/[0.08] pt-12 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
        >
          <div>
            <h2 className="font-display text-xl font-bold text-[#f4f6f1]">
              Get in touch
            </h2>
            <p className="mt-1 text-sm text-[#9ca397]">
              {PROFILE.availability} · {PROFILE.email}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-[2px] border border-white/15 px-4 py-3 font-display text-xs uppercase tracking-[0.14em] text-[#f4f6f1] hover:border-[#c8f135]/60 hover:text-[#c8f135] transition-colors"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email Me</span>
            </a>
            <ResumeButton variant="primary" label="Download Resume" />
          </div>
        </section>
      </main>
    </div>
  );
}
