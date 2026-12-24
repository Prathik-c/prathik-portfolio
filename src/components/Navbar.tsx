"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Zap } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import { ResumeButton } from "./ResumeButton";

export function Navbar({ activePath = "/" }: { activePath?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isQuick = activePath === "/quick";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.06] bg-[#070807]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand */}
        <Link
          href="/"
          className="font-display text-sm font-bold tracking-[0.14em] text-[#f4f6f1] transition-colors hover:text-[#c8f135]"
        >
          {PROFILE.brand}
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="font-display text-[11px] uppercase tracking-[0.16em] text-[#9ca397] transition-colors hover:text-[#f4f6f1]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href={isQuick ? "/" : "/quick"}
            className={`inline-flex items-center gap-1.5 rounded-[2px] border px-3 py-2 font-display text-[11px] font-medium uppercase tracking-[0.12em] transition-colors ${
              isQuick
                ? "border-[#c8f135]/60 bg-[#c8f135]/10 text-[#c8f135]"
                : "border-[#c8f135]/35 text-[#c8f135] hover:bg-[#c8f135]/10"
            }`}
          >
            <Zap className="h-3 w-3" aria-hidden="true" />
            <span>{isQuick ? "Story mode" : "Quick view"}</span>
          </Link>
          <ResumeButton variant="nav" label="Resume.pdf" />
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            href={isQuick ? "/" : "/quick"}
            className="inline-flex items-center gap-1 rounded-[2px] border border-[#c8f135]/40 px-2.5 py-1.5 font-display text-[10px] font-medium uppercase tracking-[0.1em] text-[#c8f135]"
          >
            <Zap className="h-3 w-3" aria-hidden="true" />
            <span>{isQuick ? "Story" : "Quick view"}</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-white/10 text-[#f4f6f1] hover:border-[#c8f135]/50"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-white/[0.06] bg-[#0a0c0a] px-5 pb-6 pt-4 lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-xs uppercase tracking-[0.16em] text-[#9ca397] py-1.5 transition-colors hover:text-[#c8f135]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-white/[0.06]">
              <ResumeButton variant="primary" label="Download Resume" className="w-full" />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
