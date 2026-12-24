import { ArrowDown } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { SystemStatus } from "./SystemStatus";

interface HeroSectionProps {
  /** True when rendered inside a puzzle piece fragment (prevents duplicate IDs & focus traps) */
  isFragment?: boolean;
}

export function HeroSection({ isFragment = false }: HeroSectionProps) {
  return (
    <section
      id={isFragment ? undefined : "hero"}
      aria-hidden={isFragment ? true : undefined}
      className="relative h-full min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[#0A0A0A]"
    >
      {/* Background diagonal thin lime geometric rays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="hero-ray-line absolute -left-[20%] top-[52%] h-[1.5px] w-[140%] -rotate-[29deg] opacity-60" />
        <div className="hero-ray-line absolute left-[8%] top-[46%] h-[1px] w-[115%] rotate-[62deg] opacity-40" />
        <div className="hero-ray-line absolute -left-[10%] top-[28%] h-[1px] w-[85%] rotate-[36deg] opacity-25" />
        <div
          className="absolute right-[12%] top-[20%] h-[420px] w-[420px] rounded-full opacity-[0.06]"
          style={{
            background: "radial-gradient(circle, #c8f135 0%, transparent 70%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0A0A0A]" />
      </div>

      {/* Centered Main Hero Grid */}
      <div className="relative z-10 mx-auto w-full max-w-7xl flex-1 flex items-center justify-center px-5 sm:px-8 lg:px-10 py-12">
        <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column: Core Identity */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <p className="font-display text-sm sm:text-base font-semibold uppercase tracking-[0.22em] text-[#f4f6f1] mb-3">
              {PROFILE.name}
            </p>

            <h1 className="font-display text-[clamp(3rem,7.2vw,5.4rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#f4f6f1]">
              <span className="block">AI / ML</span>
              <span className="block text-[#c8f135]">
                DEVELOPER
                <span className="text-[#f4f6f1] inline-block ml-0.5">_</span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#9ca397]">
              {PROFILE.tagline}
            </p>

            <p className="mt-3 font-display text-xs sm:text-sm tracking-[0.08em] text-[#767d72]">
              {PROFILE.heroStack}
            </p>

            <p className="mt-2 inline-flex items-center gap-2 font-display text-xs tracking-[0.08em] text-[#c8f135]/90">
              <span className="h-1 w-4 bg-[#c8f135]/70" aria-hidden="true" />
              {PROFILE.availability}
            </p>
          </div>

          {/* Right Column: Minimal System Status Panel */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <SystemStatus />
          </div>
        </div>
      </div>

      {/* Clear Scroll Indicator */}
      <div className="relative z-10 pb-8 flex justify-center">
        <a
          href="#story-sequence"
          tabIndex={isFragment ? -1 : undefined}
          className="group inline-flex flex-col items-center gap-2 text-[#767d72] transition-colors hover:text-[#c8f135]"
        >
          <span className="font-display text-[10px] uppercase tracking-[0.26em]">
            Scroll to begin story
          </span>
          <span className="inline-flex h-7 w-5 items-center justify-center rounded-full border border-white/15 group-hover:border-[#c8f135]/50">
            <ArrowDown className="h-3 w-3 text-[#c8f135]" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  );
}
