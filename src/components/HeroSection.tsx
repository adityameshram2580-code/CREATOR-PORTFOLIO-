import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { brandInfo } from '../data/portfolioData';

interface HeroSectionProps {
  onExploreWork: () => void;
  onWatchShowreel: () => void;
  onHireMe: () => void;
}

export function HeroSection({
  onExploreWork,
  onWatchShowreel,
  onHireMe,
}: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [portraitFailed, setPortraitFailed] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % brandInfo.heroRoles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-x-clip bg-[#080810] pt-24 pb-16 sm:pt-28 lg:pt-24 lg:pb-12"
    >
      {/* Animated Ambient Studio Lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="bg-studio-grid absolute inset-0 opacity-60" />
        <div className="ambient-orb-primary absolute -top-24 -left-24 h-[480px] w-[480px] rounded-full bg-[#8B5CF6]/20 blur-[120px]" />
        <div className="ambient-orb-secondary absolute top-1/4 -right-28 h-[520px] w-[520px] rounded-full bg-[#3B82F6]/18 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 h-[340px] w-[340px] rounded-full bg-[#D946EF]/12 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080810] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Anchor */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium tracking-[0.18em] text-[#C4B5FD] uppercase">
              Hi, I&apos;m Riya Meshram
            </p>

            <h1 className="mt-5 font-display text-[clamp(2.6rem,5.4vw,4.9rem)] leading-[1.03] font-bold tracking-[-0.03em]">
              <span className="text-gradient-animated">I Create Visuals</span>
              <br />
              <span className="text-white">That Tell Stories.</span>
            </h1>

            {/* Animated Rotating Role Text */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg sm:text-xl">
              <span className="font-serif italic text-zinc-400">Specializing as</span>
              <span
                key={brandInfo.heroRoles[roleIndex]}
                className="role-fade-in font-display font-semibold text-white"
              >
                {brandInfo.heroRoles[roleIndex]}
              </span>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300/90 sm:text-lg">
              {brandInfo.heroDescription}
            </p>

            {/* Primary Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#3B82F6] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onWatchShowreel}
                className="inline-flex min-h-[46px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-200 hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/10"
              >
                <Play className="h-4 w-4 fill-current text-[#D946EF]" />
                <span>Watch Showreel</span>
              </button>

              <button
                type="button"
                onClick={onHireMe}
                className="inline-flex min-h-[46px] shrink-0 items-center whitespace-nowrap px-3 py-3 text-sm font-semibold text-zinc-300 underline decoration-white/25 underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-[#8B5CF6]"
              >
                Hire Me
              </button>
            </div>

            {/* Quiet Unboxed Metadata */}
            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-6 text-xs tracking-wide text-zinc-400">
              <span>{brandInfo.location}</span>
              <span aria-hidden="true">·</span>
              <span>{brandInfo.instagramHandle}</span>
              <span aria-hidden="true">·</span>
              <span>{brandInfo.tagline}</span>
            </div>
          </div>

          {/* Right Framed Portrait Visual */}
          <div className="flex items-stretch lg:col-span-5">
            <div className="relative flex w-full flex-col justify-center">
              {/* Subtle Ambient Frame Halo */}
              <div
                className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#8B5CF6]/25 via-transparent to-[#3B82F6]/25 blur-2xl"
                aria-hidden="true"
              />

              <figure className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#100B24] lg:aspect-auto lg:h-full lg:min-h-[540px]">
                {!portraitFailed ? (
                  <img
                    src="/assets/aistudio/IMG_9646_b719b517.jpg"
                    alt="Portrait of Riya Meshram shooting with a telephoto camera in the studio"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-[50%_78%] transition-transform duration-700 ease-out hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#100B24] via-[#1B123A] to-[#0B1228] p-8 text-center">
                    <span className="font-display text-5xl font-bold text-white/90">
                      {brandInfo.monogram}
                    </span>
                    <p className="mt-3 text-sm text-zinc-400">Riya Meshram</p>
                  </div>
                )}

                {/* Measured Dark Gradient Scrim for Legible Caption */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#080810]/95 via-[#080810]/45 to-transparent" />

                {/* Floating Editorial Caption */}
                <figcaption className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display text-lg font-semibold text-white">
                      {brandInfo.name}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-300">
                      Visual Direction · Branding · Motion
                    </p>
                  </div>
                  <span className="font-serif text-sm italic text-[#E9D5FF]">
                    Portfolio
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex justify-center lg:mt-10">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-zinc-400 uppercase transition-colors hover:text-white"
            aria-label="Scroll to About section"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Editorial Marquee Divider */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden border-t border-white/5 bg-[#080810]/60 py-2.5 lg:block" aria-hidden="true">
        <div className="marquee-track text-[11px] font-medium tracking-[0.22em] text-zinc-500 uppercase">
          {[0, 1].map((dup) => (
            <span key={dup} className="flex shrink-0 items-center gap-8 pr-8">
              <span>Graphic Design</span>
              <span>·</span>
              <span>Brand Identity</span>
              <span>·</span>
              <span>Social Media Content</span>
              <span>·</span>
              <span>Video Editing</span>
              <span>·</span>
              <span>Motion Graphics</span>
              <span>·</span>
              <span>Photography</span>
              <span>·</span>
              <span>Visual Storytelling</span>
              <span>·</span>
              <span>Advertisement Design</span>
              <span>·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
