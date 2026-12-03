"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, GraduationCap, Globe, Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { LinkedinIcon } from "@/components/ui/LinkedinIcon";

/**
 * MobileHeroSheet
 * Reference-inspired full-bleed mobile portrait stage with overlapping bottom-sheet bio card,
 * strictly themed in the portfolio's existing black, ivory, and antique-gold editorial palette.
 */
export function MobileHeroSheet() {
  const { name, location, email, githubUrl, linkedinUrl } = PORTFOLIO_DATA.personal;
  const nameParts = name.trim().split(/\s+/);
  const firstName = nameParts[0] ?? "Parvez";
  const lastName = nameParts.slice(1).join(" ") || "Ahmed";

  return (
    <div className="lg:hidden relative w-full bg-[#000000] pt-16 sm:pt-[72px]">
      {/* UPPER PHOTO STAGE */}
      <div className="relative w-full h-[310px] min-[375px]:h-[375px] sm:h-[440px] overflow-hidden bg-[#141414]">
        {/* Portrait Photo (framed slightly left so right-aligned display name has clean breathing room) */}
        <Image
          src="/images/portrait/hero-portrait-new.jpg"
          alt="Portrait of Parvez Ahmed — Geology and Mining undergraduate"
          fill
          priority
          className="object-cover object-[46%_18%] scale-[1.03]"
          sizes="(max-width: 1024px) 100vw"
        />

        {/* Top dark vignette for crisp overlapping display typography */}
        <div
          className="absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-[#000000]/80 via-[#000000]/35 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Bottom gradient fade seamlessly connecting portrait into overlapping bio sheet */}
        <div
          className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/55 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Top-left subtle greeting badge */}
        <div className="absolute top-3.5 left-4 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 border border-white/10 backdrop-blur-xs">
          <span className="text-xs leading-none" aria-hidden="true">
            👋
          </span>
          <span className="font-sans text-[11px] font-medium tracking-wide text-[#FAF8F5]/90">
            Greeting
          </span>
        </div>

        {/* Overlapping Editorial Display Name (Right-aligned like reference, above eye line) */}
        <div className="absolute top-3 right-4 left-4 z-10 text-right pointer-events-none select-none">
          <h1 className="font-serif leading-[0.9] tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]">
            <span className="block text-[clamp(1.6rem,6.8vw,2.3rem)] font-medium text-[#FAF8F5]/95">
              {firstName}
            </span>
            <span className="block text-[clamp(2.25rem,10.5vw,3.4rem)] font-semibold bg-gradient-to-b from-[#FAF8F5] via-[#FAF8F5]/90 to-[#D4CDBC]/75 bg-clip-text text-transparent">
              {lastName}
            </span>
          </h1>
        </div>
      </div>

      {/* LOWER OVERLAPPING BIO SHEET CARD */}
      <div className="relative z-20 -mt-7 rounded-t-[28px] bg-[#0A0A0A] border-t border-white/[0.12] px-5 pt-3.5 pb-5 min-[375px]:pb-7 shadow-[0_-16px_40px_rgba(0,0,0,0.9)] overflow-hidden">
        {/* Subtle antique-gold ambient surface glow inside card */}
        <div
          className="absolute -top-20 -right-16 w-56 h-56 rounded-full bg-[#D4AF37]/[0.08] blur-[70px] pointer-events-none"
          aria-hidden="true"
        />

        {/* Centered Sheet Grab Handle */}
        <div
          className="w-11 h-1 rounded-full bg-white/70 mx-auto mb-4 min-[375px]:mb-5"
          aria-hidden="true"
        />

        {/* Row 1: Role Intro (left) + Circular Social Icons (right) */}
        <div className="relative flex items-center justify-between gap-3">
          <div className="font-sans text-[11.5px] min-[375px]:text-xs leading-[1.55] text-[#9C988F]">
            <span className="block">
              I&apos;m a{" "}
              <span className="text-[#FAF8F5] underline decoration-[#D4AF37]/65 underline-offset-4 font-medium">
                Geology &amp; Mining
              </span>
            </span>
            <span className="text-[#FAF8F5] underline decoration-[#D4AF37]/65 underline-offset-4 font-medium">
              Undergraduate &amp; Developer
            </span>
          </div>

          {/* 3 Circular Social Buttons (LinkedIn in antique gold + GitHub + Email) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my LinkedIn profile (opens in new tab)"
              className="w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 rounded-full bg-[#D4AF37] text-black hover:bg-[#E5C378] flex items-center justify-center transition-all duration-200 shadow-[0_2px_10px_rgba(212,175,55,0.3)] focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
            >
              <LinkedinIcon className="w-3.5 h-3.5 min-[375px]:w-4 min-[375px]:h-4" />
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my GitHub profile (opens in new tab)"
              className="w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 rounded-full bg-white/[0.06] border border-white/[0.14] text-[#FAF8F5] hover:border-[#D4AF37]/60 hover:text-[#D4AF37] flex items-center justify-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
            >
              <GithubIcon className="w-3.5 h-3.5 min-[375px]:w-4 min-[375px]:h-4" />
            </a>
            <a
              href={`mailto:${email}`}
              aria-label="Send an email to Parvez Ahmed"
              className="w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 rounded-full bg-white/[0.06] border border-white/[0.14] text-[#FAF8F5] hover:border-[#D4AF37]/60 hover:text-[#D4AF37] flex items-center justify-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
            >
              <Mail className="w-3.5 h-3.5 min-[375px]:w-4 min-[375px]:h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Row 2: Large Editorial Quote / Philosophy Statement */}
        <blockquote
          aria-label="Academic philosophy quote"
          className="relative mt-4 min-[375px]:mt-5"
        >
          <p className="font-serif text-[clamp(1.32rem,5.7vw,1.8rem)] leading-[1.26] tracking-tight text-[#FAF8F5] font-normal">
            “Every layer of the{" "}
            <span className="font-semibold text-[#F3E5AB]">Earth</span> tells a{" "}
            <span className="font-semibold text-[#FAF8F5]">
              story worth discovering.
            </span>
            ”
          </p>
        </blockquote>

        {/* Row 3: Academic Institution Badge Line (replaces rating strip in reference) */}
        <div className="relative mt-3.5 min-[375px]:mt-4 flex items-center gap-2 text-[#D4CDBC]">
          <GraduationCap
            className="w-4 h-4 text-[#D4AF37] shrink-0"
            aria-hidden="true"
          />
          <span className="font-mono text-[10.5px] min-[375px]:text-xs tracking-wide text-[#D4CDBC]">
            University of Rajshahi · Geology &amp; Mining
          </span>
        </div>

        {/* Row 4: Primary & Secondary Pill CTAs */}
        <div className="relative mt-4 min-[375px]:mt-5 flex items-center gap-2.5">
          <a
            href="#projects"
            className="inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 min-h-[44px] rounded-full bg-[#D4AF37] text-black hover:bg-[#E5C378] transition-all duration-200 font-sans text-xs min-[375px]:text-[13px] font-semibold shadow-[0_4px_16px_rgba(212,175,55,0.28)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
          >
            <span>View Projects</span>
            <span
              className="w-8 h-8 rounded-full bg-[#0A0A0A] text-[#FAF8F5] flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </a>

          <a
            href="#about"
            className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] rounded-full border border-white/[0.16] bg-white/[0.03] text-[#FAF8F5] hover:bg-white/[0.07] hover:border-[#D4AF37]/55 transition-all duration-200 font-sans text-xs min-[375px]:text-[13px] font-medium focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
          >
            About Me
          </a>
        </div>

        {/* Row 5: Bottom Sheet Footer Strip */}
        <div className="relative mt-4 min-[375px]:mt-6 pt-3.5 min-[375px]:pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3 text-[11px] min-[375px]:text-xs font-sans">
          <div className="inline-flex items-center gap-1.5 text-[#9C988F]">
            <Globe className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
            <span className="text-[#D4CDBC]">{location}</span>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-1 text-[#FAF8F5] hover:text-[#D4AF37] transition-colors font-medium py-1"
          >
            <span>Contact me</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
