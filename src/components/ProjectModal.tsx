import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ArtworkPoster } from './ArtworkPoster';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onStartProject: (serviceName: string) => void;
  currentIndex: number;
  totalCount: number;
}

function mapCategoryToService(category: ProjectItem['category']): string {
  switch (category) {
    case 'Branding':
      return 'Branding';
    case 'Social Media':
      return 'Social Media Design';
    case 'Advertising':
      return 'Advertisement Design';
    case 'Photography':
      return 'Photography';
    case 'Video Editing':
      return 'Video Editing';
    case 'Storytelling':
      return 'Advertisement Design';
    default:
      return 'Graphic Design';
  }
}

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
  onStartProject,
  currentIndex,
  totalCount,
}: ProjectModalProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setLightboxOpen(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
      } else if (event.key === 'ArrowLeft') {
        onPrev();
      } else if (event.key === 'ArrowRight') {
        onNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, lightboxOpen, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#080810]/90 p-3 backdrop-blur-xl sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0D0A1B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <p className="truncate text-xs text-zinc-400">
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
                  <span className="text-[#C4B5FD]">Creative Concept</span>
                </>
              )}
            </p>
            <h2
              id="project-modal-title"
              className="mt-0.5 truncate font-display text-lg font-bold text-white sm:text-xl"
            >
              {project.title}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden text-xs tabular-nums text-zinc-400 sm:inline">
              {currentIndex + 1} / {totalCount}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-200 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close project details"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-5 py-6 sm:px-7 sm:py-8">
          {/* Primary Media Stage */}
          <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#080810]">
            <div
              className={`relative w-full ${
                project.aspect === 'portrait'
                  ? 'mx-auto aspect-[3/4] max-h-[540px] max-w-md'
                  : 'aspect-[16/10] max-h-[500px]'
              }`}
            >
              <ArtworkPoster project={project} showSubCaption={false} />
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#080810]/80 px-3 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-[#8B5CF6]/80"
              aria-label="Open full-screen preview"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Full Preview</span>
            </button>
          </div>

          {/* Core Description + Metadata */}
          <div className="mt-7 grid gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <h3 className="font-display text-base font-semibold text-white">Overview</h3>
              <p className="mt-2.5 text-sm leading-[1.75] text-zinc-300 sm:text-base">
                {project.description}
              </p>

              {project.isConceptProject && (
                <p className="mt-4 text-xs leading-relaxed text-zinc-400">
                  Note: Presented as an original self-initiated creative concept, not an
                  officially commissioned campaign.
                </p>
              )}
            </div>

            <div className="space-y-5 border-t border-white/10 pt-5 md:col-span-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-zinc-400 uppercase">
                  Tools Used
                </p>
                <p className="mt-1.5 text-sm text-white">{project.tools.join(' · ')}</p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-zinc-400 uppercase">
                  Category
                </p>
                <p className="mt-1.5 text-sm text-white">{project.sourceGroup}</p>
              </div>
              {project.isPreviewAsset && (
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] text-[#C4B5FD] uppercase">
                    Asset Slot
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {project.assetReplaceHint}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Ivory House Cafe — Detailed Branding Case Study */}
          {project.brandCaseStudy && (
            <div className="mt-10 space-y-8 border-t border-white/10 pt-8">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-white/[0.08] bg-[#140E0B]/70 p-5">
                  <p className="text-xs font-medium tracking-[0.14em] text-[#D4A373] uppercase">
                    Creative Brief
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
                    {project.brandCaseStudy.brief}
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#140E0B]/70 p-5">
                  <p className="text-xs font-medium tracking-[0.14em] text-[#D4A373] uppercase">
                    Inspiration &amp; Moodboard
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
                    {project.brandCaseStudy.inspiration}
                  </p>
                </div>
              </div>

              {/* Colour Palette */}
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Brand Colour Palette
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {project.brandCaseStudy.colorSwatches.map((swatch) => (
                    <div
                      key={swatch.hex}
                      className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]"
                    >
                      <div className="h-16 w-full" style={{ backgroundColor: swatch.hex }} />
                      <div className="p-3">
                        <p className="text-sm font-semibold text-white">{swatch.name}</p>
                        <p className="mt-0.5 text-xs tabular-nums text-zinc-400">{swatch.hex}</p>
                        <p className="mt-1 text-[11px] text-zinc-400">{swatch.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Logo Variations */}
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Logo Design Variations
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {project.brandCaseStudy.logoVariants.map((variant) => {
                    const bg =
                      variant.style === 'color'
                        ? 'bg-[#23140B] text-[#F5E9D8]'
                        : variant.style === 'bw'
                          ? 'bg-white text-[#080810]'
                          : 'bg-zinc-600 text-zinc-100';
                    const accent =
                      variant.style === 'color'
                        ? 'text-[#C6862D]'
                        : variant.style === 'bw'
                          ? 'text-zinc-700'
                          : 'text-zinc-200';
                    return (
                      <div
                        key={variant.label}
                        className="overflow-hidden rounded-xl border border-white/10"
                      >
                        <div className={`flex h-28 flex-col items-center justify-center px-4 text-center ${bg}`}>
                          <span className="font-serif text-2xl font-semibold tracking-tight">
                            Ivory House
                          </span>
                          <span className={`mt-1 text-[10px] tracking-[0.26em] uppercase ${accent}`}>
                            Cafe
                          </span>
                        </div>
                        <p className="bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-zinc-300">
                          {variant.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Typography & Merchandise */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5">
                  <h3 className="font-display text-base font-semibold text-white">Typography</h3>
                  <div className="mt-4 space-y-4">
                    {project.brandCaseStudy.typography.map((t) => (
                      <div key={t.name} className="border-b border-white/[0.07] pb-3 last:border-0 last:pb-0">
                        <p className="text-xs text-zinc-400">
                          {t.name} · {t.usage}
                        </p>
                        <p
                          className={`mt-1 text-xl text-white ${
                            t.name.includes('Serif') ? 'font-serif italic' : 'font-sans'
                          }`}
                        >
                          {t.sample}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5">
                  <h3 className="font-display text-base font-semibold text-white">
                    Merchandise &amp; Exploration
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                    {project.brandCaseStudy.merchandiseItems.map((m) => (
                      <li key={m} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C6862D]" aria-hidden="true" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs leading-relaxed text-zinc-400">
                    Exploration notes: {project.brandCaseStudy.logoExploration.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Dabur Honey — Detailed Packaging Redesign Case Study */}
          {project.packagingCaseStudy && (
            <div className="mt-10 space-y-6 border-t border-white/10 pt-8">
              <h3 className="font-display text-lg font-semibold text-white">
                Packaging Redesign Breakdown
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.packagingCaseStudy.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/[0.08] bg-[#16100A]/60 p-5"
                  >
                    <h4 className="font-display text-sm font-semibold text-[#FBBF24]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* JBL Storyboard — Cinematic 5-Scene Sequence */}
          {project.storyboardScenes && (
            <div className="mt-10 space-y-5 border-t border-white/10 pt-8">
              <h3 className="font-display text-lg font-semibold text-white">
                Cinematic Storyboard Sequence
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {project.storyboardScenes.map((scene) => (
                  <div
                    key={scene.sceneNumber}
                    className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]"
                  >
                    <div
                      className="flex h-24 items-end justify-between p-3"
                      style={{
                        background: `linear-gradient(150deg, ${scene.toneHex} 0%, #080810 100%)`,
                      }}
                    >
                      <span className="font-display text-xl font-bold tabular-nums text-white/90">
                        {scene.sceneNumber}
                      </span>
                      <span className="text-[10px] text-white/70">{scene.durationHint}</span>
                    </div>
                    <div className="flex flex-1 flex-col gap-2 p-3.5 text-xs">
                      <p className="font-display font-semibold text-white">{scene.title}</p>
                      <p className="leading-relaxed text-zinc-300">{scene.visualNote}</p>
                      <p className="mt-auto border-t border-white/[0.07] pt-2 text-[11px] text-zinc-400">
                        {scene.brandIntegration}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Navigation Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#080810]/70 px-5 py-4 sm:px-7">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              <span>Next</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onStartProject(mapCategoryToService(project.category))}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-5 py-2 text-xs font-semibold text-white transition-all hover:brightness-110"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Fullscreen Image Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#04040A]/98 p-4 sm:p-8"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxOpen(false);
          }}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-5 right-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20"
            aria-label="Exit full preview"
          >
            <Minimize2 className="h-5 w-5" />
          </button>
          <div
            className={`relative w-full overflow-hidden rounded-xl ${
              project.aspect === 'portrait'
                ? 'aspect-[3/4] max-h-[88vh] max-w-2xl'
                : 'aspect-[16/10] max-h-[88vh] max-w-5xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <ArtworkPoster project={project} showSubCaption={false} />
          </div>
        </div>
      )}
    </div>
  );
}
