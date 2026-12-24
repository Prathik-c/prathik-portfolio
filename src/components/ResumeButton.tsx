import { Download } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface ResumeButtonProps {
  variant?: "nav" | "primary" | "outline";
  label?: string;
  className?: string;
}

export function ResumeButton({
  variant = "nav",
  label = "Download Resume",
  className = "",
}: ResumeButtonProps) {
  const styles = {
    nav: "border border-white/15 bg-white/[0.02] text-[#f4f6f1] hover:border-[#c8f135]/60 hover:text-[#c8f135] px-4 py-2 text-xs font-display tracking-wider",
    primary:
      "bg-[#c8f135] text-[#070807] hover:bg-[#d8ff4d] px-5 py-3 text-xs font-display font-bold tracking-widest uppercase",
    outline:
      "border border-[#c8f135]/40 bg-transparent text-[#c8f135] hover:bg-[#c8f135]/10 px-5 py-3 text-xs font-display font-semibold tracking-widest uppercase",
  }[variant];

  return (
    <a
      href={PROFILE.resumePath}
      download="Prathik_C_Resume.pdf"
      className={`inline-flex items-center justify-center gap-2 rounded-[2px] transition-colors duration-200 ${styles} ${className}`}
    >
      <Download className="w-3.5 h-3.5" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
