import { useState } from 'react';
import { Clock3, Lightbulb, ScanSearch } from 'lucide-react';
import { aboutInfo, brandInfo } from '../data/portfolioData';
import { Reveal } from './Reveal';

const strengthIcons = [Lightbulb, ScanSearch, Clock3];

export function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="relative border-t border-white/[0.06] bg-[#080810] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/2 left-0 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#100B24] blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-stretch gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Framed Portrait Column */}
          <Reveal className="lg:col-span-5">
            <div className="relative h-full">
              <div className="relative h-full overflow-hidden rounded-2xl border border-[#8B5CF6]/25 bg-gradient-to-b from-[#100B24] via-[#0B0917] to-[#080810] p-2.5 shadow-[0_0_64px_-18px_rgba(139,92,246,0.38)]">
                <div className="relative aspect-[3/4] h-full w-full overflow-hidden rounded-xl bg-[#080810]">
                  {!imgFailed ? (
                    <img
                      src={brandInfo.portraitImage}
                      alt="Riya Meshram original studio portrait with telephoto camera"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover object-[38%_62%] brightness-[0.88] contrast-[1.09] saturate-[0.9] transition-transform duration-700 ease-out hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#100B24] to-[#1D123D]">
                      <span className="font-display text-4xl font-bold text-white/80">
                        {brandInfo.monogram}
                      </span>
                    </div>
                  )}
                  {/* Non-destructive cinematic vignette darkening the plain wall edges */}
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_64%_at_42%_54%,transparent_36%,rgba(8,8,16,0.58)_76%,rgba(8,8,16,0.94)_100%)]" />
                  {/* Top & bottom dark fade blending into the portfolio canvas */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080810]/65 via-transparent to-[#080810]/88" />
                  {/* Subtle purple / electric blue cinematic color-mix rim wash */}
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_20%,rgba(139,92,246,0.36),transparent_52%),radial-gradient(circle_at_12%_85%,rgba(59,130,246,0.28),transparent_52%)] mix-blend-soft-light" />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(16,11,36,0.22)_0%,transparent_48%,rgba(139,92,246,0.12)_100%)]" />
                </div>
              </div>
              <p className="mt-4 text-xs tracking-wide text-zinc-400">
                {brandInfo.name} · {brandInfo.location}
              </p>
            </div>
          </Reveal>

          {/* Editorial Bio Column */}
          <Reveal delayMs={100} className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-[#C4B5FD]">{aboutInfo.subheading}</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.025em] text-white">
              {aboutInfo.heading}
            </h2>

            <p className="mt-4 font-serif text-xl italic text-zinc-300 sm:text-2xl">
              {brandInfo.secondaryTagline}
            </p>

            <div className="mt-8 space-y-5 text-base leading-[1.75] text-zinc-300/90">
              {aboutInfo.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="max-w-[66ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Roles Index as Unboxed Metadata */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-medium tracking-[0.14em] text-zinc-400 uppercase">
                Disciplines
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                {aboutInfo.rolesList.join(' · ')}
              </p>
            </div>

            {/* Three Creative Strengths */}
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {aboutInfo.strengths.map((item, idx) => {
                const Icon = strengthIcons[idx] ?? Lightbulb;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/[0.08] bg-[#100B24]/60 p-5 transition-colors duration-200 hover:border-[#8B5CF6]/40"
                  >
                    <Icon className="h-5 w-5 text-[#C4B5FD]" />
                    <h3 className="mt-4 font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
