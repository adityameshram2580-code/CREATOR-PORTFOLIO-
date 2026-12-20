import {
  ArrowUpRight,
  Camera,
  Clapperboard,
  Film,
  Palette,
  Share2,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { services, type PortfolioCategory, type ServiceItem } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectCategory: (category: PortfolioCategory) => void;
}

const iconMap: Record<ServiceItem['iconKey'], typeof Palette> = {
  palette: Palette,
  share: Share2,
  sparkles: Sparkles,
  film: Film,
  motion: Wand2,
  camera: Camera,
  story: Clapperboard,
};

export function ServicesSection({ onSelectCategory }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative border-t border-white/[0.06] bg-[#0B0917] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 right-1/4 h-[380px] w-[380px] rounded-full bg-[#8B5CF6]/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 h-[320px] w-[320px] rounded-full bg-[#3B82F6]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-[#C4B5FD]">What I Create</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.025em] text-white">
            Creative Services
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-300/90 sm:text-lg">
            End-to-end visual design, branding, photography and motion crafted to make brands
            unmistakable across print and digital channels.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = iconMap[service.iconKey];
            const isLastRowSpan = idx === services.length - 1;
            return (
              <Reveal
                key={service.id}
                delayMs={Math.min(idx * 55, 280)}
                className={isLastRowSpan ? 'sm:col-span-2 lg:col-span-3' : ''}
              >
                <article
                  className={`glass-panel glass-panel-hover group flex h-full flex-col justify-between rounded-2xl p-7 ${
                    isLastRowSpan ? 'lg:flex-row lg:items-center lg:gap-12' : ''
                  }`}
                >
                  <div className={isLastRowSpan ? 'lg:max-w-xl' : ''}>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]"
                        style={{ color: service.accentHex }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-xs font-semibold tabular-nums tracking-[0.14em] text-zinc-500">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-semibold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {service.summary}
                    </p>
                  </div>

                  <div
                    className={`${
                      isLastRowSpan
                        ? 'mt-6 flex flex-1 flex-col items-start justify-between gap-6 lg:mt-0 lg:flex-row lg:items-center'
                        : 'mt-6 flex flex-1 flex-col justify-between gap-6'
                    }`}
                  >
                    <ul className="space-y-1.5 border-t border-white/[0.08] pt-5 text-sm text-zinc-300/90 lg:border-t-0 lg:pt-0">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <span
                            className="h-1 w-1 shrink-0 rounded-full"
                            style={{ backgroundColor: service.accentHex }}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => onSelectCategory(service.category)}
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap self-start pt-1 text-sm font-semibold text-white transition-colors hover:text-[#C4B5FD]"
                    >
                      <span>Explore Work</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
