import { useState } from 'react';
import { ExternalLink, Instagram, Play } from 'lucide-react';
import { brandInfo, reelsData, type ReelItem } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ReelsSectionProps {
  onSelectReel: (reel: ReelItem) => void;
}

export function ReelsSection({ onSelectReel }: ReelsSectionProps) {
  const [failedThumbnails, setFailedThumbnails] = useState<Record<string, boolean>>({});

  return (
    <section
      id="reels"
      className="relative border-t border-white/[0.06] bg-[#0B0917] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/3 left-1/4 h-[380px] w-[380px] rounded-full bg-[#D946EF]/[0.09] blur-[130px]" />
        <div className="absolute right-10 bottom-10 h-[360px] w-[360px] rounded-full bg-[#3B82F6]/[0.09] blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C4B5FD]">Reels &amp; Showreel</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.025em] text-white">
              Creative Motion
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300/90 sm:text-lg">
              Watch My Latest Reels and Video Projects.
            </p>
          </div>

          <a
            href={brandInfo.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap self-start rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#D946EF]/60 hover:bg-[#D946EF]/10 sm:self-auto"
          >
            <Instagram className="h-4 w-4 text-[#E879F9]" />
            <span>Follow on Instagram</span>
          </a>
        </Reveal>

        {/* 9:16 Vertical Reel Gallery */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reelsData.map((reel, idx) => {
            const hasImage = reel.thumbnailUrl && !failedThumbnails[reel.id];
            return (
              <Reveal key={reel.id} delayMs={idx * 65}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#100B24] transition-all duration-300 hover:border-[#8B5CF6]/50">
                  <button
                    type="button"
                    onClick={() => onSelectReel(reel)}
                    className="relative aspect-[9/16] w-full overflow-hidden text-left"
                    aria-label={`Open reel preview for ${reel.title}`}
                  >
                    {hasImage ? (
                      <img
                        src={reel.thumbnailUrl}
                        alt={reel.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedThumbnails((prev) => ({ ...prev, [reel.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    ) : (
                      <div
                        className="h-full w-full"
                        style={{
                          background: `radial-gradient(circle at 70% 25%, ${reel.palette[1]}55, transparent 60%), linear-gradient(160deg, ${reel.palette[0]}, #080810)`,
                        }}
                      />
                    )}

                    {/* Measured Gradient Scrim */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080810]/95 via-[#080810]/25 to-[#080810]/20" />

                    {/* Center Play Button Overlay */}
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#080810]/65 text-white backdrop-blur-md transition-all duration-200 group-hover:scale-110 group-hover:border-[#8B5CF6] group-hover:bg-[#8B5CF6]/80">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                    </span>

                    {/* Bottom Overlay Details */}
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-[11px] font-medium text-[#E9D5FF]">
                        {reel.category}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-white">
                        {reel.title}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-300/85">
                        {reel.isConfigured ? 'Play reel' : 'Ready for video / IG link'}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center justify-between border-t border-white/[0.08] px-4 py-3 text-xs">
                    <span className="text-zinc-400">{brandInfo.instagramHandle}</span>
                    <a
                      href={reel.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-white transition-colors hover:text-[#C4B5FD]"
                    >
                      <span>Watch on Instagram</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-8 text-xs text-zinc-400">
          Reel video files and official Instagram embed links can be added directly inside{' '}
          <span className="text-zinc-200">src/data/portfolioData.ts</span> — no placeholder
          counts or fabricated engagement stats are shown.
        </p>
      </div>
    </section>
  );
}
