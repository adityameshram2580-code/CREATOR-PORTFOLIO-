import { useMemo } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  portfolioCategories,
  portfolioProjects,
  type PortfolioCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { ArtworkPoster } from './ArtworkPoster';
import { Reveal } from './Reveal';

interface PortfolioSectionProps {
  activeCategory: PortfolioCategory;
  onCategoryChange: (category: PortfolioCategory) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function PortfolioSection({
  activeCategory,
  onCategoryChange,
  onSelectProject,
}: PortfolioSectionProps) {
  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return portfolioProjects;
    return portfolioProjects.filter(
      (project) =>
        project.category === activeCategory ||
        project.secondaryCategories?.includes(activeCategory)
    );
  }, [activeCategory]);

  return (
    <section
      id="portfolio"
      className="relative border-t border-white/[0.06] bg-[#080810] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-20 right-0 h-[460px] w-[460px] rounded-full bg-[#D946EF]/[0.08] blur-[140px]" />
        <div className="absolute bottom-40 left-0 h-[420px] w-[420px] rounded-full bg-[#3B82F6]/[0.08] blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C4B5FD]">Selected Portfolio</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.025em] text-white">
              Selected Creative Works
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300/90 sm:text-lg">
              A collection of my designs, campaigns, photography and visual stories.
            </p>
          </div>
          <p className="shrink-0 text-sm text-zinc-400 tabular-nums">
            Showing {filteredProjects.length}{' '}
            {filteredProjects.length === 1 ? 'project' : 'projects'}
          </p>
        </Reveal>

        {/* Working Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter portfolio projects by category"
          className="mt-10 flex items-center gap-1.5 overflow-x-auto pb-2"
        >
          {portfolioCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white'
                    : 'bg-white/[0.04] text-zinc-300 hover:bg-white/[0.09] hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Masonry-Style Bento Gallery Grid */}
        {filteredProjects.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => {
              const isWide =
                project.isFeaturedWide && activeCategory === 'All' && index < 6;
              const aspectClass =
                isWide
                  ? 'aspect-[16/10] sm:col-span-2 lg:aspect-[16/9]'
                  : project.aspect === 'portrait'
                    ? 'aspect-[3/4]'
                    : project.aspect === 'square'
                      ? 'aspect-square'
                      : 'aspect-[4/3]';

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#100B24] text-left transition-all duration-300 hover:border-[#8B5CF6]/55 ${
                    isWide ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                    <ArtworkPoster project={project} />

                    {/* Hover Overlay Action */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080810]/90 via-[#080810]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5 opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <span className="text-xs font-medium text-zinc-200">
                        {project.isPhotographyLightboxItem
                          ? 'Open full preview'
                          : 'View project details'}
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#080810]/70 text-white backdrop-blur-md">
                        {project.isPhotographyLightboxItem ? (
                          <Maximize2 className="h-4 w-4" />
                        ) : (
                          <ArrowUpRight className="h-4 w-4" />
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Clean Zero-Pill Card Footer */}
                  <div className="flex flex-1 flex-col justify-between gap-2 p-5">
                    <div>
                      <p className="text-xs text-zinc-400">
                        <span>{project.category}</span>
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        <span>{project.sourceGroup}</span>
                        {project.isConceptProject && (
                          <>
                            <span aria-hidden="true" className="mx-1.5">
                              ·
                            </span>
                            <span className="text-[#C4B5FD]">Concept</span>
                          </>
                        )}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-white group-hover:text-[#E9D5FF]">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-white/10 bg-[#100B24]/50 p-12 text-center">
            <p className="font-display text-lg font-semibold text-white">
              No projects in this category yet
            </p>
            <p className="mt-2 text-sm text-zinc-400">
              Select another category or add new entries in{' '}
              <span className="text-zinc-200">src/data/portfolioData.ts</span>.
            </p>
            <button
              type="button"
              onClick={() => onCategoryChange('All')}
              className="mt-5 rounded-lg bg-white/10 px-5 py-2 text-sm font-medium text-white hover:bg-white/15"
            >
              View All Works
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
