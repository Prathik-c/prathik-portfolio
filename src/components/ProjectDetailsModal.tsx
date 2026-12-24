"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { type ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./SocialIcons";

interface ProjectDetailsModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailsModal({ project, onClose }: ProjectDetailsModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />

      {/* Modal Card */}
      <div className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-[#c8f135]/40 bg-[#0b0d0a] p-6 sm:p-8 shadow-2xl">
        <span className="corner-bracket top-[-1px] left-[-1px] border-t-2 border-l-2" />
        <span className="corner-bracket top-[-1px] right-[-1px] border-t-2 border-r-2" />
        <span className="corner-bracket bottom-[-1px] left-[-1px] border-b-2 border-l-2" />
        <span className="corner-bracket bottom-[-1px] right-[-1px] border-b-2 border-r-2" />

        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <p className="font-display text-[11px] uppercase tracking-[0.2em] text-[#c8f135]">
              {project.categoryLabel} {"//"} {project.shortTag}
            </p>
            <h2
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#f4f6f1]"
            >
              {project.title}
            </h2>
            <p className="mt-0.5 text-sm text-[#9ca397]">{project.subtitle}</p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-white/15 text-[#9ca397] transition-colors hover:border-[#c8f135]/60 hover:text-[#f4f6f1]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Story */}
        <div className="mt-5 space-y-3 text-sm sm:text-base leading-relaxed text-[#9ca397]">
          {project.narrative.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        {/* Design Principle (SentinelAI) */}
        {project.designPrinciple && (
          <div className="mt-5 border-l-2 border-[#c8f135] bg-[#c8f135]/[0.05] px-4 py-3">
            <p className="font-display text-[10px] uppercase tracking-[0.18em] text-[#c8f135]">
              {project.designPrinciple.label}
            </p>
            <p className="mt-1 text-sm text-[#f4f6f1]">
              {project.designPrinciple.statement}
            </p>
          </div>
        )}

        {/* Full Feature Details */}
        <div className="mt-6">
          <h3 className="font-display text-[11px] uppercase tracking-[0.18em] text-[#767d72]">
            Key Capabilities & Architecture
          </h3>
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
          <p className="mt-5 inline-flex items-center gap-2 rounded-[2px] border border-[#c8f135]/30 bg-[#c8f135]/[0.05] px-3 py-1.5 font-display text-[11px] tracking-[0.06em] text-[#c8f135]">
            {project.inProgressNote}
          </p>
        )}

        {/* Stack & GitHub Link */}
        <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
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
            className="inline-flex items-center justify-center gap-2 shrink-0 rounded-[2px] bg-[#c8f135] px-4 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#070807] transition-colors hover:bg-[#d8ff4d]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>View on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
