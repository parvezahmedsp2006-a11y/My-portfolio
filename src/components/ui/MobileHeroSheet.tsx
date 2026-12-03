"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Globe, Mail, Star } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { LinkedinIcon } from "@/components/ui/LinkedinIcon";

/**
 * MobileHeroSheet
 * Edge-to-edge mobile editorial portrait + overlapping bottom-sheet bio card
 * styled in the portfolio's black, ivory, and antique-gold palette.
 */
export function MobileHeroSheet() {
  const { name, email, githubUrl, linkedinUrl } = PORTFOLIO_DATA.personal;
  const nameParts = name.trim().split(/\s+/);
  const firstName = nameParts[0] ?? "Parvez";
  const lastName = nameParts.slice(1).join(" ") || "Ahmed";

  return (
    <div className="lg:hidden relative w-full bg-[#000000]">
      {/* UPPER EDGE-TO-EDGE PORTRAIT STAGE */}
      <div className="relative w-full h-[375px] min-[375px]:h-[425px] sm:h-[475px] overflow-hidden bg-gradient-to-b from-[#0d0e10] via-[#222428] to-[#0a0a0a]">
        {/* Portrait positioned with clean studio headroom above the crown */}
        <div
          className="absolute inset-x-0 top-[68px] min-[375px]:top-[78px] bottom-0"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 18%, black 78%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 18%, black 78%, transparent 100%)",
          }}
        >
          <Image
            src="/images/portrait/hero-portrait-new.jpg"
            alt="Portrait of Parvez Ahmed"
            fill
            priority
            className="object-cover object-[50%_14%] brightness-[0.88] contrast-[1.06]"
            sizes="(max-width: 1024px) 100vw"
          />
        </div>

        {/* Moody radial edge vignette to melt studio backdrop seamlessly into dark sheet */}
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_52%,transparent_30%,rgba(0,0,0,0.74)_88%)] pointer-events-none"
          aria-hidden="true"
        />

        {/* Top dark vignette for strong name contrast */}
        <div
          className="absolute inset-x-0 top-0 h-[46%] bg-gradient-to-b from-[#000000]/85 via-[#000000]/45 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Top-left subtle greeting */}
        <div className="absolute top-4 left-5 z-10 inline-flex items-center gap-1.5 pointer-events-none select-none">
          <span className="text-xs leading-none" aria-hidden="true">
            👋
          </span>
          <span className="font-sans text-xs font-medium tracking-wide text-[#FAF8F5]/90">
            Greeting
          </span>
        </div>

        {/* Crisp, High-Visibility Editorial Sans Name: Parvez (large) + Ahmed (small) */}
        <div className="absolute top-[48px] min-[375px]:top-[52px] inset-x-3 min-[375px]:inset-x-4 z-20 pointer-events-none select-none">
          <h1
            className="tracking-[-0.03em] leading-[0.92]"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            <span
              className="block text-center text-[clamp(2.95rem,15.5vw,4.6rem)] font-semibold bg-gradient-to-b from-[#FFFFFF] via-[#FAF8F5] to-[#D4CDBC] bg-clip-text text-transparent"
              style={{
                filter: "drop-shadow(0 6px 24px rgba(0,0,0,0.95)) drop-shadow(0 2px 6px rgba(0,0,0,0.9))",
              }}
            >
              {firstName}
            </span>
            <span
              className="block text-right pr-3 min-[375px]:pr-4 text-[clamp(1.35rem,6.2vw,1.9rem)] font-semibold text-[#F3E5AB] mt-0.5"
              style={{
                textShadow: "0 2px 16px rgba(0,0,0,0.95), 0 1px 4px rgba(0,0,0,0.9)",
              }}
            >
              {lastName}
            </span>
          </h1>
        </div>
      </div>

      {/* LOWER OVERLAPPING BIO SHEET CARD */}
      <div className="relative z-20 -mt-9 rounded-t-[30px] bg-[#0A0A0A] border-t border-white/[0.12] px-5 pt-3.5 pb-5 min-[375px]:pb-7 shadow-[0_-20px_48px_rgba(0,0,0,0.95)] overflow-hidden">
        {/* Subtle antique-gold warm glow inside card */}
        <div
          className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-72 h-44 rounded-full bg-[#D4AF37]/[0.07] blur-[75px] pointer-events-none"
          aria-hidden="true"
        />

        {/* Centered Sheet Grab Handle */}
        <div
          className="w-12 h-[3px] rounded-full bg-white/80 mx-auto mb-4 min-[375px]:mb-5"
          aria-hidden="true"
        />

        {/* Row 1: Role Intro (2nd-year authentic identity) + 3 Social/Contact Circles */}
        <div className="relative flex items-center justify-between gap-3">
          <div className="font-sans text-[11.5px] min-[375px]:text-xs leading-[1.55] text-[#9C988F]">
            <span className="block">
              I&apos;m a{" "}
              <span className="text-[#FAF8F5] underline decoration-[#D4AF37]/65 underline-offset-4 font-medium">
                2nd-Year Geology
              </span>
            </span>
            <span className="text-[#FAF8F5] underline decoration-[#D4AF37]/65 underline-offset-4 font-medium">
              Student &amp; Web Dev
            </span>
          </div>

          <div className="flex items-center gap-1.5 min-[375px]:gap-2 shrink-0">
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in new tab)"
              className="w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 rounded-full bg-[#D4AF37] text-black hover:bg-[#E5C378] flex items-center justify-center transition-all duration-200 shadow-[0_2px_12px_rgba(212,175,55,0.3)] focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
            >
              <LinkedinIcon className="w-3.5 h-3.5 min-[375px]:w-4 min-[375px]:h-4" />
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in new tab)"
              className="w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 rounded-full bg-white/[0.06] border border-white/[0.14] text-[#FAF8F5] hover:border-[#D4AF37]/60 hover:text-[#D4AF37] flex items-center justify-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
            >
              <GithubIcon className="w-3.5 h-3.5 min-[375px]:w-4 min-[375px]:h-4" />
            </a>
            <a
              href={`mailto:${email}`}
              aria-label="Send direct email"
              className="w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 rounded-full bg-white/[0.06] border border-white/[0.14] text-[#FAF8F5] hover:border-[#D4AF37]/60 hover:text-[#D4AF37] flex items-center justify-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
            >
              <Mail className="w-3.5 h-3.5 min-[375px]:w-4 min-[375px]:h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Row 2: Large Sans-Serif Editorial Quote */}
        <blockquote aria-label="Academic philosophy quote" className="relative mt-4 min-[375px]:mt-5">
          <p className="font-sans text-[clamp(1.35rem,6vw,1.82rem)] leading-[1.2] tracking-[-0.02em] text-[#FAF8F5]/85 font-normal">
            “Every layer of the Earth tells a{" "}
            <span className="font-semibold text-[#FAF8F5]">
              story worth discovering.
            </span>
            ”
          </p>
        </blockquote>

        {/* Row 3: 5 Gold Stars + Concise Department Credential */}
        <div className="relative mt-3.5 min-[375px]:mt-4 flex items-center gap-2.5">
          <div className="flex items-center gap-0.5 text-[#D4AF37]" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((idx) => (
              <Star key={idx} className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
            ))}
          </div>
          <span className="font-sans text-[11px] min-[375px]:text-xs text-[#D4CDBC] font-medium">
            B.Sc. (Hons.) · University of Rajshahi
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
        <div className="relative mt-4 min-[375px]:mt-5 pt-3.5 min-[375px]:pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3 text-[11px] min-[375px]:text-xs font-sans">
          <div className="inline-flex items-center gap-1.5 text-[#9C988F]">
            <Globe className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
            <span>
              Open to <strong className="font-medium text-[#FAF8F5]">Collaborate</strong>
            </span>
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
