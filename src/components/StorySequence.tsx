"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import {
  HOW_I_BUILD,
  PIECE_ONE_DATA,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectItem,
} from "@/data/portfolio";
import { SIX_PUZZLE_PIECES, type StoryPieceMeta } from "@/lib/puzzle-geometry";
import { HeroSection } from "./HeroSection";
import { ContactSection } from "./ContactSection";
import { ProjectDetailsModal } from "./ProjectDetailsModal";

gsap.registerPlugin(ScrollTrigger);

// 5 extruded side layers keeping total -24px thickness, plain color fading #6B7F1F -> #2F380E
const SIDE_LAYERS = Array.from({ length: 5 }, (_, idx) => {
  const t = idx / 4;
  const r = Math.round(107 + (47 - 107) * t);
  const g = Math.round(127 + (56 - 127) * t);
  const b = Math.round(31 + (14 - 31) * t);
  return {
    z: -Number(((idx + 1) * 4.8).toFixed(1)),
    color: `rgb(${r}, ${g}, ${b})`,
  };
});

// Nearest-edge 3D fly-off trajectories for the 6 desktop pieces in the exit sequence
const EXIT_VECTORS = [
  { xPercent: -95, yPercent: -85, rotateX: 38, rotateY: -45, rotation: -22, z: -520 },
  { xPercent: 0, yPercent: -105, rotateX: 52, rotateY: 14, rotation: 10, z: -560 },
  { xPercent: 95, yPercent: -85, rotateX: 36, rotateY: 48, rotation: 24, z: -520 },
  { xPercent: -95, yPercent: 85, rotateX: -40, rotateY: -46, rotation: 20, z: -540 },
  { xPercent: 0, yPercent: 105, rotateX: -50, rotateY: -16, rotation: -12, z: -560 },
  { xPercent: 95, yPercent: 85, rotateX: -38, rotateY: 46, rotation: -22, z: -540 },
] as const;

// Compact mobile break offsets for the 6 interlocking SVG pieces
const MOBILE_BREAK_VECTORS = [
  { x: -18, y: -14, rotation: -8 },
  { x: 0, y: -18, rotation: 5 },
  { x: 18, y: -12, rotation: 8 },
  { x: -18, y: 14, rotation: 7 },
  { x: 0, y: 18, rotation: -6 },
  { x: 18, y: 14, rotation: -8 },
] as const;

function PieceStoryContent({
  piece,
  onOpenProject,
}: {
  piece: StoryPieceMeta;
  onOpenProject: (slug: ProjectItem["slug"]) => void;
}) {
  if (piece.index === 0) {
    return (
      <div className="w-full text-left">
        <h2 className="font-display text-[32px] md:text-[40px] font-bold tracking-tight text-white leading-[1.08]">
          {PIECE_ONE_DATA.heading}
        </h2>
        <p className="mt-1.5 font-display text-xs md:text-sm text-[#9ca397]">
          {PIECE_ONE_DATA.educationLine}
        </p>

        <div className="mt-8 space-y-5">
          <div>
            <h3 className="font-display text-sm md:text-base font-semibold uppercase tracking-[0.12em] text-[#C8F135]">
              {PIECE_ONE_DATA.whatIBuildHeading}
            </h3>
            <p className="mt-1.5 text-[16px] md:text-[20px] leading-[1.6] text-[#E5E7EB]">
              {PIECE_ONE_DATA.whatIBuildText}
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm md:text-base font-semibold uppercase tracking-[0.12em] text-[#C8F135]">
              {PIECE_ONE_DATA.goodAtHeading}
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {PIECE_ONE_DATA.goodAtTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[2px] border border-white/15 bg-white/[0.04] px-2.5 py-1 font-display text-xs uppercase tracking-[0.06em] text-[#E5E7EB]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (piece.index === 1) {
    return (
      <div className="w-full text-left">
        <h2 className="font-display text-[32px] md:text-[40px] font-bold tracking-tight text-white leading-[1.08]">
          How I Build
        </h2>
        <div className="mt-8 space-y-4">
          {HOW_I_BUILD.map((item) => (
            <div key={item.number} className="flex items-start gap-4">
              <span className="font-display text-[26px] md:text-[32px] font-bold leading-none text-[#C8F135] shrink-0 pt-0.5">
                {item.number}
              </span>
              <p className="text-[16px] md:text-[20px] leading-[1.6] text-[#E5E7EB]">
                <span className="font-semibold text-white">{item.title} </span>
                <span>{item.text}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (piece.index >= 2 && piece.index <= 4) {
    const project = PROJECTS[piece.index - 2];
    return (
      <div className="w-full text-left">
        <h2 className="font-display text-[32px] md:text-[40px] font-bold tracking-tight text-white leading-[1.08]">
          {project.title}
        </h2>
        <div className="mt-8">
          <p className="text-[16px] md:text-[20px] leading-[1.6] text-[#E5E7EB]">
            {project.storyText}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-[2px] border border-white/15 bg-white/[0.04] px-2.5 py-1 font-display text-[11px] md:text-xs uppercase tracking-[0.08em] text-[#E5E7EB]"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => onOpenProject(project.slug)}
              className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#C8F135] px-4 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#0A0A0A] transition-colors hover:bg-[#d8ff4d] cursor-pointer"
            >
              <span>View details</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full text-left">
      <h2 className="font-display text-[32px] md:text-[40px] font-bold tracking-tight text-white leading-[1.08]">
        Technical Skills
      </h2>
      <div className="mt-8 space-y-2.5">
        {SKILL_GROUPS.map((group) => (
          <p
            key={group.category}
            className="text-[16px] md:text-[20px] leading-[1.6] text-[#E5E7EB]"
          >
            <span className="font-display font-semibold text-white">
              {group.category}:{" "}
            </span>
            <span>{group.items.join(", ")}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

/**
 * Responsive scroll-controlled puzzle sequence using `gsap.matchMedia()`:
 * - Desktop (>=768px, motion allowed): Full CSS-3D pinned 6-piece sequence + fly-off exit.
 * - Mobile (<768px, motion allowed): Scroll-controlled interlocking SVG break + 3D-tilting
 *   story pieces settling flat and readable with zero horizontal overflow.
 * - Reduced motion: Clean static story & contact layout, zero animation.
 *
 * Uses CSS breakpoint visibility (`hidden md:block` / `md:hidden`) so SSR and
 * initial client render always match with zero React hydration mismatch.
 */
export function StorySequence() {
  const rootRef = useRef<HTMLDivElement>(null);

  // Desktop refs
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const baseHeroRef = useRef<HTMLDivElement>(null);
  const pieceLayerRef = useRef<HTMLDivElement>(null);
  const finalContactRef = useRef<HTMLDivElement>(null);
  const pieceRefs = useRef<Array<HTMLDivElement | null>>([]);
  const sideStackRefs = useRef<Array<HTMLDivElement | null>>([]);
  const dimOverlayRefs = useRef<Array<HTMLDivElement | null>>([]);
  const heroFragRefs = useRef<Array<HTMLDivElement | null>>([]);
  const highlightRefs = useRef<Array<SVGSVGElement | null>>([]);
  const sharpStoryRefs = useRef<Array<HTMLDivElement | null>>([]);

  // Mobile refs
  const mobileBreakRef = useRef<HTMLDivElement>(null);
  const mobileSvgPieceRefs = useRef<Array<SVGGElement | null>>([]);
  const mobileCardRefs = useRef<Array<HTMLElement | null>>([]);
  const mobileContactRef = useRef<HTMLDivElement>(null);

  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const clipPrefix = useId().replace(/:/g, "");

  const clipPathIds = useMemo(
    () => SIX_PUZZLE_PIECES.map((piece) => `${clipPrefix}-${piece.id}`),
    [clipPrefix]
  );

  const openProjectModal = useCallback((slug: ProjectItem["slug"]) => {
    const found = PROJECTS.find((p) => p.slug === slug) ?? null;
    if (!found) return;
    setActiveProject(found);
    if (window.location.pathname !== `/projects/${slug}`) {
      window.history.pushState({ projectModal: slug }, "", `/projects/${slug}`);
    }
  }, []);

  const closeProjectModal = useCallback(() => {
    setActiveProject(null);
    if (window.location.pathname.startsWith("/projects/")) {
      window.history.pushState({}, "", "/");
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const match = window.location.pathname.match(/^\/projects\/(.+)$/);
      if (match) {
        const found = PROJECTS.find((p) => p.slug === match[1]) ?? null;
        setActiveProject(found);
      } else {
        setActiveProject(null);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    let rafId = 0;

    // =========================================================================
    // DESKTOP (>= 768px) with motion enabled: Full CSS-3D pinned sequence
    // =========================================================================
    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const container = containerRef.current;
        const stage = stageRef.current;
        const baseHero = baseHeroRef.current;
        const pieceLayer = pieceLayerRef.current;
        const finalContact = finalContactRef.current;
        if (!container || !stage || !baseHero || !pieceLayer || !finalContact) {
          return;
        }

        const computeScale = () => {
          const stageW = stage.clientWidth || window.innerWidth;
          const stageH = stage.clientHeight || window.innerHeight;
          const margin = 64;
          const maxPieceWFraction = 1 / 3 + 0.044 * 2;
          const maxPieceHFraction = 0.5 + 0.064;
          const maxScaleX = (stageW - margin) / (maxPieceWFraction * stageW);
          const maxScaleY = (stageH - margin) / (maxPieceHFraction * stageH);
          return Math.min(maxScaleX, maxScaleY, 1.64);
        };

        const applySharpSizes = (scale: number) => {
          SIX_PUZZLE_PIECES.forEach((piece, idx) => {
            const el = sharpStoryRefs.current[idx];
            if (!el) return;
            el.style.width = `${(scale * 100) / 3}vw`;
            el.style.height = `${scale * 50}vh`;
            el.style.transform = `translateY(${piece.centerBiasYPct * scale}vh)`;
          });
        };

        let targetScale = computeScale();
        applySharpSizes(targetScale);

        const onResize = () => {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => {
            targetScale = computeScale();
            applySharpSizes(targetScale);
            ScrollTrigger.refresh();
          });
        };
        window.addEventListener("resize", onResize, { passive: true });

        gsap.set(baseHero, { visibility: "visible", pointerEvents: "auto" });
        gsap.set(pieceLayer, { visibility: "hidden" });
        gsap.set(finalContact, { opacity: 0, y: 28, pointerEvents: "none" });

        SIX_PUZZLE_PIECES.forEach((_, i) => {
          const el = pieceRefs.current[i];
          const sides = sideStackRefs.current[i];
          const dim = dimOverlayRefs.current[i];
          const frag = heroFragRefs.current[i];
          const highlight = highlightRefs.current[i];
          const sharpStory = sharpStoryRefs.current[i];

          if (el) {
            gsap.set(el, {
              visibility: "visible",
              xPercent: 0,
              yPercent: 0,
              rotation: 0,
              rotateX: 0,
              rotateY: 0,
              z: 0,
              scale: 1,
            });
          }
          if (sides) gsap.set(sides, { visibility: "hidden" });
          if (dim) gsap.set(dim, { opacity: 0 });
          if (frag) gsap.set(frag, { visibility: "visible", opacity: 1 });
          if (highlight) gsap.set(highlight, { opacity: 0 });
          if (sharpStory) {
            gsap.set(sharpStory, { opacity: 0, pointerEvents: "none" });
          }
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "+=575%",
            scrub: 0.5,
            pin: stage,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.set(pieceLayer, { visibility: "visible" }, 0.004).set(
          baseHero,
          { visibility: "hidden", pointerEvents: "none" },
          0.008
        );

        SIX_PUZZLE_PIECES.forEach((piece, i) => {
          const el = pieceRefs.current[i];
          const sides = sideStackRefs.current[i];
          const highlight = highlightRefs.current[i];

          if (sides) tl.set(sides, { visibility: "visible" }, 0.012);
          if (highlight) {
            tl.to(highlight, { opacity: 1, duration: 0.12, ease: "power2.out" }, 0.016);
          }
          if (el) {
            tl.to(
              el,
              {
                xPercent: piece.spread.xPct,
                yPercent: piece.spread.yPct,
                rotation: piece.spread.rotate,
                rotateX: piece.spread.rotateX,
                rotateY: piece.spread.rotateY,
                z: piece.spread.z,
                scale: piece.spread.scale,
                duration: 0.42,
                ease: "power2.inOut",
              },
              0.025
            );
          }
        });

        let cursor = 0.55;
        const enterDur = 0.34;
        const holdDur = 0.44;
        const exitDur = 0.3;

        SIX_PUZZLE_PIECES.forEach((piece, i) => {
          const el = pieceRefs.current[i];
          const dim = dimOverlayRefs.current[i];
          const frag = heroFragRefs.current[i];
          const sharpStory = sharpStoryRefs.current[i];

          if (i === 0) {
            SIX_PUZZLE_PIECES.forEach((_, j) => {
              if (j === 0) return;
              const otherEl = pieceRefs.current[j];
              const otherDim = dimOverlayRefs.current[j];
              if (otherEl) {
                tl.to(
                  otherEl,
                  { z: -220, scale: 0.76, duration: 0.24, ease: "power2.inOut" },
                  cursor
                );
              }
              if (otherDim) {
                tl.to(otherDim, { opacity: 0.72, duration: 0.24 }, cursor);
              }
            });
          }

          if (el) {
            tl.to(
              el,
              {
                xPercent: 50 - piece.cxPct,
                yPercent: 50 - piece.cyPct + piece.centerBiasYPct,
                rotation: 0,
                rotateX: 0,
                rotateY: 0,
                z: 120,
                scale: targetScale,
                duration: enterDur,
                ease: "power2.inOut",
              },
              cursor
            );
          }
          if (dim) tl.to(dim, { opacity: 0, duration: 0.2 }, cursor);
          if (frag) {
            tl.to(frag, { opacity: 0, duration: 0.14, ease: "power1.out" }, cursor + 0.06);
            tl.set(frag, { visibility: "hidden" }, cursor + 0.2);
          }
          if (sharpStory) {
            tl.set(sharpStory, { pointerEvents: "auto" }, cursor + 0.18);
            tl.to(
              sharpStory,
              { opacity: 1, duration: 0.18, ease: "power2.out" },
              cursor + 0.18
            );
          }

          const exitStart = cursor + enterDur + holdDur;

          if (sharpStory) {
            tl.to(sharpStory, { opacity: 0, duration: 0.14, ease: "power1.in" }, exitStart);
            tl.set(sharpStory, { pointerEvents: "none" }, exitStart + 0.14);
          }
          if (el) {
            tl.to(
              el,
              {
                xPercent: piece.spread.xPct,
                yPercent: piece.spread.yPct,
                rotation: piece.spread.rotate,
                rotateX: piece.spread.rotateX,
                rotateY: piece.spread.rotateY,
                z: -220,
                scale: 0.76,
                duration: exitDur,
                ease: "power2.inOut",
              },
              exitStart + 0.05
            );
          }
          if (dim) {
            tl.to(dim, { opacity: 0.72, duration: 0.22 }, exitStart + 0.08);
          }

          cursor = exitStart + 0.14;
        });

        // Exit animation: loose 3x2 gather -> fly off nearest edge -> rising contact
        const gatherStart = cursor + 0.18;
        SIX_PUZZLE_PIECES.forEach((piece, i) => {
          const el = pieceRefs.current[i];
          const dim = dimOverlayRefs.current[i];
          if (el) {
            tl.to(
              el,
              {
                xPercent: piece.spread.xPct,
                yPercent: piece.spread.yPct,
                rotation: piece.spread.rotate,
                rotateX: piece.spread.rotateX,
                rotateY: piece.spread.rotateY,
                z: piece.spread.z * 0.4,
                scale: 0.84,
                duration: 0.38,
                ease: "power2.inOut",
              },
              gatherStart
            );
          }
          if (dim) {
            tl.to(dim, { opacity: 0.12, duration: 0.3 }, gatherStart);
          }
        });

        const flyStart = gatherStart + 0.44;
        const flyStagger = 0.09;
        const flyDur = 0.36;

        SIX_PUZZLE_PIECES.forEach((_, i) => {
          const el = pieceRefs.current[i];
          const vec = EXIT_VECTORS[i];
          const startAt = flyStart + i * flyStagger;
          if (el) {
            tl.to(
              el,
              {
                xPercent: vec.xPercent,
                yPercent: vec.yPercent,
                rotateX: vec.rotateX,
                rotateY: vec.rotateY,
                rotation: vec.rotation,
                z: vec.z,
                scale: 0.68,
                duration: flyDur,
                ease: "power2.in",
              },
              startAt
            );
            tl.set(el, { visibility: "hidden" }, startAt + flyDur);
          }
        });

        const allGoneAt = flyStart + 5 * flyStagger + flyDur;
        tl.set(pieceLayer, { visibility: "hidden" }, allGoneAt);
        tl.set(finalContact, { pointerEvents: "auto" }, allGoneAt + 0.02);
        tl.to(
          finalContact,
          { opacity: 1, y: 0, duration: 0.36, ease: "power2.out" },
          allGoneAt + 0.02
        );
        tl.to({}, { duration: 0.3 }, allGoneAt + 0.4);

        return () => {
          cancelAnimationFrame(rafId);
          window.removeEventListener("resize", onResize);
        };
      }
    );

    // =========================================================================
    // MOBILE (< 768px) with motion enabled: Scroll-controlled puzzle break + cards
    // =========================================================================
    mm.add(
      "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      () => {
        const breakEl = mobileBreakRef.current;
        const svgPieces = mobileSvgPieceRefs.current.filter(Boolean) as SVGGElement[];

        if (breakEl && svgPieces.length > 0) {
          svgPieces.forEach((el, idx) => {
            const p = SIX_PUZZLE_PIECES[idx];
            gsap.set(el, {
              svgOrigin: `${p.cxPct * 10} ${p.cyPct * 10}`,
              x: 0,
              y: 0,
              rotation: 0,
              opacity: 1,
            });
          });

          const breakTl = gsap.timeline({
            scrollTrigger: {
              trigger: breakEl,
              start: "top 82%",
              end: "bottom 28%",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          });

          svgPieces.forEach((el, idx) => {
            const vec = MOBILE_BREAK_VECTORS[idx];
            breakTl.to(
              el,
              {
                x: vec.x * 2.8,
                y: vec.y * 2.4,
                rotation: vec.rotation,
                opacity: 0.85,
                ease: "power2.inOut",
              },
              0
            );
          });
        }

        // Each of the 6 story pieces enters with subtle alternating tilt & settles flat
        mobileCardRefs.current.forEach((card, idx) => {
          if (!card) return;
          const dir = idx % 2 === 0 ? -1 : 1;

          gsap.fromTo(
            card,
            {
              x: dir * 24,
              y: 36,
              rotateX: 10,
              rotateY: dir * 6,
              scale: 0.94,
              opacity: 0.15,
            },
            {
              x: 0,
              y: 0,
              rotateX: 0,
              rotateY: 0,
              scale: 1,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                end: "top 46%",
                scrub: 0.45,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        const contactEl = mobileContactRef.current;
        if (contactEl) {
          gsap.fromTo(
            contactEl,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: contactEl,
                start: "top 88%",
                end: "top 55%",
                scrub: 0.45,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        const onMobileResize = () => {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
        };
        window.addEventListener("resize", onMobileResize, { passive: true });

        return () => {
          cancelAnimationFrame(rafId);
          window.removeEventListener("resize", onMobileResize);
        };
      }
    );

    // =========================================================================
    // REDUCED MOTION: Ensure everything is flat, visible, and readable immediately
    // =========================================================================
    mm.add("(prefers-reduced-motion: reduce)", () => {
      if (baseHeroRef.current) {
        gsap.set(baseHeroRef.current, { visibility: "visible", opacity: 1 });
      }
      if (pieceLayerRef.current) {
        gsap.set(pieceLayerRef.current, { visibility: "hidden" });
      }
      if (finalContactRef.current) {
        gsap.set(finalContactRef.current, {
          opacity: 1,
          y: 0,
          pointerEvents: "auto",
        });
      }
      mobileCardRefs.current.forEach((card) => {
        if (card) {
          gsap.set(card, {
            x: 0,
            y: 0,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            opacity: 1,
          });
        }
      });
      if (mobileContactRef.current) {
        gsap.set(mobileContactRef.current, { y: 0, opacity: 1 });
      }
    });

    return () => {
      cancelAnimationFrame(rafId);
      mm.revert();
    };
  }, []);

  return (
    <div ref={rootRef} id="story-sequence" className="relative w-full bg-[#0A0A0A] overflow-x-clip">
      {/* Shared normalized SVG clipPaths calculated once */}
      <svg aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
        <defs>
          {SIX_PUZZLE_PIECES.map((piece, idx) => (
            <clipPath
              key={piece.id}
              id={clipPathIds[idx]}
              clipPathUnits="objectBoundingBox"
            >
              <path d={piece.clipPathD} />
            </clipPath>
          ))}
        </defs>
      </svg>

      {/* ================================================================= */}
      {/* DESKTOP (>= 768px): Pinned CSS-3D Puzzle Sequence                 */}
      {/* ================================================================= */}
      <div className="hidden md:block">
        <div ref={containerRef} className="relative w-full bg-[#0A0A0A]">
          <div
            ref={stageRef}
            className="relative h-screen w-full bg-[#0A0A0A]"
            style={{
              perspective: "1000px",
              perspectiveOrigin: "50% 50%",
            }}
          >
            {/* 1. START: Normal flat Hero */}
            <div ref={baseHeroRef} className="absolute inset-0 z-20">
              <HeroSection />
            </div>

            {/* 2. 3D PUZZLE LAYER */}
            <div
              ref={pieceLayerRef}
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                visibility: "hidden",
                transformStyle: "preserve-3d",
              }}
            >
              {SIX_PUZZLE_PIECES.map((piece, idx) => (
                <div
                  key={piece.id}
                  ref={(el) => {
                    pieceRefs.current[idx] = el;
                  }}
                  style={{
                    transformOrigin: `${piece.cxPct}% ${piece.cyPct}%`,
                    transformStyle: "preserve-3d",
                    willChange: "transform",
                  }}
                  className="absolute inset-0"
                >
                  {/* 5 Plain Side Layers (-4.8px .. -24px), #6B7F1F fading to #2F380E */}
                  <div
                    ref={(el) => {
                      sideStackRefs.current[idx] = el;
                    }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      visibility: "hidden",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {SIDE_LAYERS.map((layer) => (
                      <div
                        key={layer.z}
                        className="absolute inset-0"
                        style={{
                          clipPath: `url(#${clipPathIds[idx]})`,
                          transform: `translateZ(${layer.z}px)`,
                          backgroundColor: layer.color,
                        }}
                      />
                    ))}
                  </div>

                  {/* Front Face (z = 0px) */}
                  <div
                    className="absolute inset-0"
                    style={{
                      transform: "translateZ(0px)",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <div
                      className="relative h-full w-full"
                      style={{
                        clipPath: `url(#${clipPathIds[idx]})`,
                        background:
                          "linear-gradient(135deg, #20261A 0%, #11140E 100%)",
                      }}
                    >
                      <div
                        ref={(el) => {
                          heroFragRefs.current[idx] = el;
                        }}
                        className="absolute inset-0"
                      >
                        <HeroSection isFragment />
                      </div>

                      <div
                        ref={(el) => {
                          dimOverlayRefs.current[idx] = el;
                        }}
                        aria-hidden="true"
                        className="absolute inset-0 bg-[#050605]"
                        style={{ opacity: 0 }}
                      />
                    </div>

                    <svg
                      ref={(el) => {
                        highlightRefs.current[idx] = el;
                      }}
                      viewBox="0 0 1000 1000"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                      style={{ opacity: 0, transform: "translateZ(0.5px)" }}
                    >
                      <path
                        d={piece.borderPathD}
                        fill="none"
                        stroke="#C8F135"
                        strokeWidth="1"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            {/* 3. SHARP UNSCALED HTML STORY LAYER */}
            <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
              {SIX_PUZZLE_PIECES.map((piece, idx) => (
                <div
                  key={`sharp-${piece.id}`}
                  ref={(el) => {
                    sharpStoryRefs.current[idx] = el;
                  }}
                  style={{
                    paddingTop: "72px",
                    paddingLeft: "72px",
                    paddingRight: "72px",
                    paddingBottom: "64px",
                    opacity: 0,
                    pointerEvents: "none",
                  }}
                  className="absolute flex flex-col items-start justify-start"
                >
                  <PieceStoryContent piece={piece} onOpenProject={openProjectModal} />
                </div>
              ))}
            </div>

            {/* 4. FINAL SCREEN */}
            <div
              ref={finalContactRef}
              style={{ opacity: 0, pointerEvents: "none" }}
              className="absolute inset-0 z-40 flex items-center justify-center bg-[#0A0A0A]"
            >
              <ContactSection fullScreen />
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* MOBILE (< 768px): Scroll-Controlled Puzzle Break + Story Pieces   */}
      {/* ================================================================= */}
      <div className="block md:hidden overflow-x-clip">
        <HeroSection isFragment={false} />

        {/* Interactive scroll-controlled 6-piece SVG break preview */}
        <section
          aria-label="Puzzle breaking into six story pieces"
          className="bg-[#0A0A0A] px-6 pt-6 pb-8 overflow-x-clip"
        >
          <div ref={mobileBreakRef} className="mx-auto max-w-[340px]">
            <svg
              viewBox="-90 -70 1180 1140"
              className="w-full h-auto overflow-visible"
              role="img"
              aria-label="Six interlocking puzzle pieces separating on scroll"
            >
              {SIX_PUZZLE_PIECES.map((piece, idx) => (
                <g
                  key={`mob-svg-${piece.id}`}
                  ref={(el) => {
                    mobileSvgPieceRefs.current[idx] = el;
                  }}
                >
                  <path
                    d={piece.borderPathD}
                    fill={idx % 2 === 0 ? "#181d13" : "#12160e"}
                    stroke="#C8F135"
                    strokeOpacity={0.75}
                    strokeWidth="6"
                  />
                </g>
              ))}
            </svg>
          </div>
        </section>

        {/* 6 Story Pieces with scroll-scrubbed 3D entrance settling flat */}
        <section
          aria-label="Developer story pieces"
          className="bg-[#0A0A0A] px-5 pb-14 space-y-7 overflow-x-clip"
          style={{ perspective: "900px" }}
        >
          <div className="mx-auto max-w-md space-y-7">
            <article
              ref={(el) => {
                mobileCardRefs.current[0] = el;
              }}
              style={{
                willChange: "transform",
                boxShadow: "0 2px 0 #6B7F1F, 0 5px 0 #2F380E",
              }}
              className="border border-[#C8F135]/45 bg-gradient-to-br from-[#20261A] to-[#11140E] p-6 text-left"
            >
              <PieceStoryContent piece={SIX_PUZZLE_PIECES[0]} onOpenProject={openProjectModal} />
            </article>

            <article
              ref={(el) => {
                mobileCardRefs.current[1] = el;
              }}
              style={{
                willChange: "transform",
                boxShadow: "0 2px 0 #6B7F1F, 0 5px 0 #2F380E",
              }}
              className="border border-[#C8F135]/45 bg-gradient-to-br from-[#20261A] to-[#11140E] p-6 text-left"
            >
              <PieceStoryContent piece={SIX_PUZZLE_PIECES[1]} onOpenProject={openProjectModal} />
            </article>

            <article
              ref={(el) => {
                mobileCardRefs.current[2] = el;
              }}
              style={{
                willChange: "transform",
                boxShadow: "0 2px 0 #6B7F1F, 0 5px 0 #2F380E",
              }}
              className="border border-[#C8F135]/45 bg-gradient-to-br from-[#20261A] to-[#11140E] p-6 text-left"
            >
              <PieceStoryContent piece={SIX_PUZZLE_PIECES[2]} onOpenProject={openProjectModal} />
            </article>

            <article
              ref={(el) => {
                mobileCardRefs.current[3] = el;
              }}
              style={{
                willChange: "transform",
                boxShadow: "0 2px 0 #6B7F1F, 0 5px 0 #2F380E",
              }}
              className="border border-[#C8F135]/45 bg-gradient-to-br from-[#20261A] to-[#11140E] p-6 text-left"
            >
              <PieceStoryContent piece={SIX_PUZZLE_PIECES[3]} onOpenProject={openProjectModal} />
            </article>

            <article
              ref={(el) => {
                mobileCardRefs.current[4] = el;
              }}
              style={{
                willChange: "transform",
                boxShadow: "0 2px 0 #6B7F1F, 0 5px 0 #2F380E",
              }}
              className="border border-[#C8F135]/45 bg-gradient-to-br from-[#20261A] to-[#11140E] p-6 text-left"
            >
              <PieceStoryContent piece={SIX_PUZZLE_PIECES[4]} onOpenProject={openProjectModal} />
            </article>

            <article
              ref={(el) => {
                mobileCardRefs.current[5] = el;
              }}
              style={{
                willChange: "transform",
                boxShadow: "0 2px 0 #6B7F1F, 0 5px 0 #2F380E",
              }}
              className="border border-[#C8F135]/45 bg-gradient-to-br from-[#20261A] to-[#11140E] p-6 text-left"
            >
              <PieceStoryContent piece={SIX_PUZZLE_PIECES[5]} onOpenProject={openProjectModal} />
            </article>
          </div>
        </section>

        <div ref={mobileContactRef}>
          <ContactSection fullScreen />
        </div>
      </div>

      {/* Shareable project details overlay */}
      <ProjectDetailsModal project={activeProject} onClose={closeProjectModal} />
    </div>
  );
}
