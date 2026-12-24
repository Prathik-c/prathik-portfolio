import { PROFILE, PROJECTS } from "@/data/portfolio";

const STATUS_ROWS = [
  { label: "DEGREE", value: "B.E. AI & ML (2023–2027)" },
  { label: "LOCATION", value: "BENGALURU, IN" },
  { label: "FOCUS", value: "AI SYSTEMS & FULL-STACK" },
  { label: "AVAILABILITY", value: "OPEN TO INTERNSHIPS", accent: true },
] as const;

export function SystemStatus() {
  return (
    <aside
      aria-label="Developer profile summary"
      className="relative w-full max-w-[460px] aspect-[4/3.1] border border-white/[0.08] bg-[#090b08]/90 p-7 sm:p-9 flex flex-col justify-between"
    >
      {/* Signature L-shaped lime corner brackets */}
      <span className="corner-bracket top-[-1px] left-[-1px] border-t-2 border-l-2" />
      <span className="corner-bracket top-[-1px] right-[-1px] border-t-2 border-r-2" />
      <span className="corner-bracket bottom-[-1px] left-[-1px] border-b-2 border-l-2" />
      <span className="corner-bracket bottom-[-1px] right-[-1px] border-b-2 border-r-2" />

      {/* Header row */}
      <div className="flex items-center justify-between gap-4 font-display text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#767d72]">
        <span className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#c8f135]" />
          SYS.STATUS: ONLINE
        </span>
        <span>CLASS_2027</span>
      </div>

      {/* Honest structured indicators (no fake metrics) */}
      <div className="space-y-4 my-auto py-6">
        {STATUS_ROWS.map((row) => (
          <div
            key={row.label}
            className="border-b border-white/[0.07] pb-2.5 flex items-baseline justify-between gap-4"
          >
            <span className="font-display text-[10px] uppercase tracking-[0.18em] text-[#767d72] shrink-0">
              {row.label}
            </span>
            <span
              className={`font-display text-[11px] sm:text-xs uppercase tracking-[0.1em] text-right ${
                "accent" in row && row.accent
                  ? "text-[#c8f135] font-semibold"
                  : "text-[#f4f6f1]"
              }`}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>

      {/* Footer row matching reference screenshot's bold numeric anchor */}
      <div className="flex items-end justify-between gap-4">
        <span className="font-display text-[10px] uppercase tracking-[0.16em] text-[#767d72]">
          {PROFILE.brand} {"//"} READY
        </span>
        <div className="text-right leading-none">
          <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#f4f6f1]">
            0{PROJECTS.length}
          </div>
          <div className="mt-1 font-display text-[10px] uppercase tracking-[0.18em] text-[#767d72]">
            CORE_PROJECTS
          </div>
        </div>
      </div>
    </aside>
  );
}
