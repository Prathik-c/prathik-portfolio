import { PROFILE } from "@/data/portfolio";

export function ContactSection({ fullScreen = false }: { fullScreen?: boolean }) {
  return (
    <section
      id="contact"
      aria-label="Contact information"
      className={`w-full bg-[#0A0A0A] px-6 flex items-center justify-center ${
        fullScreen ? "min-h-screen" : "py-24 sm:py-32"
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <a
          href="#hero"
          className="font-display text-4xl sm:text-5xl md:text-[64px] font-bold leading-none tracking-tight text-white transition-colors hover:text-[#C8F135]"
        >
          {PROFILE.fullName}
        </a>

        <p className="mt-3 font-display text-lg sm:text-xl text-[#9ca397] tracking-wide">
          AI &amp; ML Developer
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-base sm:text-lg text-[#E5E7EB] transition-colors hover:text-[#C8F135]"
          >
            {PROFILE.email}
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-base sm:text-lg text-[#E5E7EB] transition-colors hover:text-[#C8F135]"
          >
            linkedin.com/in/prathik-c
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-base sm:text-lg text-[#E5E7EB] transition-colors hover:text-[#C8F135]"
          >
            github.com/Prathik-c
          </a>
        </div>

        <a
          href={PROFILE.resumePath}
          download="Prathik_C_Resume.pdf"
          className="mt-9 inline-flex items-center justify-center rounded-[2px] bg-[#C8F135] px-7 py-3.5 font-display text-sm font-bold uppercase tracking-[0.14em] text-[#0A0A0A] transition-colors hover:bg-[#d8ff4d]"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}
