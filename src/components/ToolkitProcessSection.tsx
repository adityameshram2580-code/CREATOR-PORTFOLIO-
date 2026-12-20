import {
  Clock3,
  Layers,
  Lightbulb,
  PenTool,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  creativeSkills,
  designProcess,
  toolkitSoftware,
  whyWorkWithMe,
  type ProcessStep,
  type StrengthItem,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

const processIcons: Record<ProcessStep['iconKey'], typeof Search> = {
  search: Search,
  lightbulb: Lightbulb,
  pen: PenTool,
  sliders: SlidersHorizontal,
  send: Send,
};

const strengthIcons: Record<StrengthItem['iconKey'], typeof Sparkles> = {
  spark: Sparkles,
  target: Target,
  layers: Layers,
  clock: Clock3,
};

export function ToolkitProcessSection() {
  return (
    <>
      {/* SECTION 7: SKILLS AND TOOLS */}
      <section className="relative border-t border-white/[0.06] bg-[#080810] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-medium text-[#C4B5FD]">Skills &amp; Software</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.025em] text-white">
              My Creative Toolkit
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300/90 sm:text-lg">
              Industry-standard software paired with visual storytelling craft across print,
              social and motion.
            </p>
          </Reveal>

          {/* Software Cards Grid */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {toolkitSoftware.map((tool, idx) => (
              <Reveal key={tool.name} delayMs={idx * 50}>
                <article className="glass-panel glass-panel-hover flex h-full flex-col rounded-2xl p-6">
                  <div className="flex items-center gap-4">
                    <span
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border text-lg font-display font-bold"
                      style={{
                        borderColor: `${tool.accentHex}55`,
                        backgroundColor: `${tool.accentHex}18`,
                        color: tool.accentHex,
                      }}
                    >
                      {tool.abbr}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {tool.name}
                      </h3>
                      <p className="text-xs text-zinc-400">{tool.discipline}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300/85">
                    {tool.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Core Creative Skills — Clean Unboxed Typography */}
          <Reveal delayMs={120} className="mt-14 border-t border-white/10 pt-10">
            <p className="text-xs font-medium tracking-[0.16em] text-zinc-400 uppercase">
              Creative Skills
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-base text-zinc-200 sm:text-lg">
              {creativeSkills.map((skill, idx) => (
                <span key={skill} className="inline-flex items-center gap-6">
                  <span className="font-display font-medium">{skill}</span>
                  {idx < creativeSkills.length - 1 && (
                    <span className="text-[#8B5CF6]/70" aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 8: MY DESIGN PROCESS */}
      <section className="relative border-t border-white/[0.06] bg-[#0B0917] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-medium text-[#C4B5FD]">How I Work</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.025em] text-white">
              From Idea to Impact
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300/90 sm:text-lg">
              A clear five-step creative workflow focused on thoughtful strategy and clean
              execution.
            </p>
          </Reveal>

          <div className="relative mt-14">
            {/* Connecting Horizontal Line (Desktop) */}
            <div
              className="pointer-events-none absolute top-7 right-8 left-8 hidden h-px bg-gradient-to-r from-[#8B5CF6]/20 via-[#D946EF]/55 to-[#3B82F6]/30 lg:block"
              aria-hidden="true"
            />

            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
              {designProcess.map((item, idx) => {
                const Icon = processIcons[item.iconKey];
                return (
                  <Reveal key={item.step} delayMs={idx * 70}>
                    <li className="relative flex h-full flex-col">
                      <div className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-[#120E28] text-[#C4B5FD]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <p className="mt-5 text-xs font-semibold tabular-nums tracking-[0.14em] text-[#A78BFA]">
                        Step {item.step}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                        {item.summary}
                      </p>
                    </li>
                  </Reveal>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* SECTION 9: WHY WORK WITH ME */}
      <section className="relative border-t border-white/[0.06] bg-[#080810] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-medium text-[#C4B5FD]">Collaboration</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.025em] text-white">
              Why Work With Me
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyWorkWithMe.map((point, idx) => {
              const Icon = strengthIcons[point.iconKey];
              return (
                <Reveal key={point.title} delayMs={idx * 60}>
                  <article className="glass-panel glass-panel-hover flex h-full flex-col rounded-2xl p-6">
                    <Icon className="h-5 w-5 text-[#E879F9]" />
                    <h3 className="mt-5 font-display text-lg font-semibold text-white">
                      {point.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {point.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
