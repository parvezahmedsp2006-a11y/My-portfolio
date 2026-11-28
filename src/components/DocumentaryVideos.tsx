"use client";

import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

function VideoCard({
  youtubeId,
  title,
  description,
  tags,
}: {
  youtubeId: string;
  title: string;
  description: string;
  tags?: string[];
}) {
  const [playing, setPlaying] = useState(false);
  const thumbnailUrl = `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;
  const embedUrl = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`;

  return (
    <article className="group bg-[#0A0A0A] border border-white/[0.07] rounded-xl overflow-hidden hover:border-[#D4AF37]/30 transition-all duration-300 hover:shadow-[0_8px_32px_rgba(212,175,55,0.08)]">
      {/* Video / Thumbnail */}
      <div className="relative w-full aspect-video bg-black">
        {playing ? (
          <iframe
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        ) : (
          <button
            onClick={() => setPlaying(true)}
            aria-label={`Play: ${title}`}
            className="absolute inset-0 w-full h-full group/thumb cursor-pointer"
          >
            {/* Thumbnail */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumbnailUrl}
              alt={title}
              className="w-full h-full object-cover"
              loading="lazy"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover/thumb:bg-black/25 transition-colors duration-300" />

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-[#D4AF37] flex items-center justify-center shadow-[0_0_0_8px_rgba(212,175,55,0.2)] group-hover/thumb:scale-110 group-hover/thumb:shadow-[0_0_0_12px_rgba(212,175,55,0.25)] transition-all duration-300">
                {/* Triangle play icon */}
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-7 h-7 text-black ml-1"
                  aria-hidden="true"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

            {/* YouTube badge */}
            <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded-full">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-red-500 fill-current" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              <span className="text-[10px] font-mono text-white/70 tracking-wide">YouTube</span>
            </div>
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6">
        <h3 className="font-serif text-[15px] sm:text-[17px] text-[#FAF8F5] font-medium leading-snug mb-2.5">
          {title}
        </h3>
        <p className="font-sans text-[13px] sm:text-sm text-[#9C988F] leading-relaxed mb-4">
          {description}
        </p>

        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] tracking-wider uppercase text-[#D4AF37]/70 border border-[#D4AF37]/20 px-2 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function DocumentaryVideos() {
  const videos = PORTFOLIO_DATA.documentaryVideos;

  if (!videos || videos.length === 0) return null;

  return (
    <div className="mt-20 pt-14 border-t border-white/[0.06]">
      {/* Subsection header */}
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-sans uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-2.5">
          Geology &amp; Earth Science
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl lg:text-[36px] text-[#FAF8F5] font-medium tracking-tight leading-tight">
          Documentary Videos
        </h2>
        <div className="w-10 h-0.5 bg-[#D4AF37] mt-3 mb-3" />
        <p className="text-[14px] sm:text-[15px] font-sans text-[#9C988F] leading-relaxed">
          Short educational videos explaining geological concepts, Bangladesh&apos;s earth history,
          and field observations — created to make earth science accessible to everyone.
        </p>
      </div>

      {/* Video grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {videos.map((video) => (
          <ScrollReveal key={video.id}>
            <VideoCard
              youtubeId={video.youtubeId}
              title={video.title}
              description={video.description}
              tags={video.tags}
            />
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
