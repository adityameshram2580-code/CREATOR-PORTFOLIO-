import { useState } from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ArtworkPosterProps {
  project: ProjectItem;
  className?: string;
  showSubCaption?: boolean;
}

export function ArtworkPoster({
  project,
  className = '',
  showSubCaption = true,
}: ArtworkPosterProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.imageUrl && !imgFailed) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#100B24] ${className}`}>
        <img
          src={project.imageUrl}
          alt={project.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {/* Subtle editorial magazine masthead overlay for Golden Glamour */}
        {project.artworkPreset === 'golden-glamour' && (
          <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-col items-center bg-gradient-to-b from-[#080810]/70 via-[#080810]/20 to-transparent px-5 pt-5 pb-12 text-center">
            <span className="font-serif text-[clamp(1.25rem,2.4vw,2rem)] tracking-[0.18em] text-[#FDE68A] uppercase">
              Golden Glamour
            </span>
            <span className="mt-0.5 text-[10px] tracking-[0.28em] text-zinc-200/80 uppercase">
              Beauty · Fashion · Issue
            </span>
          </div>
        )}
        {/* Subtle fragrance wordmark for Lumiere */}
        {project.artworkPreset === 'lumiere' && (
          <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-col items-center bg-gradient-to-b from-[#080810]/65 to-transparent px-5 pt-5 pb-10 text-center">
            <span className="font-serif text-xl tracking-[0.3em] text-[#FDE68A] uppercase">
              Lumière
            </span>
            <span className="mt-1 text-[9px] tracking-[0.28em] text-zinc-200/80 uppercase">
              Eau de Parfum
            </span>
          </div>
        )}
      </div>
    );
  }

  const [c1, c2, c3] = project.palette;

  // Bespoke high-craft editorial compositions for non-photo portfolio items
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden p-6 transition-transform duration-700 ease-out group-hover:scale-[1.02] ${className}`}
      style={{
        background: `radial-gradient(circle at 78% 22%, ${c2}40 0%, transparent 55%), linear-gradient(155deg, ${c1} 0%, #090814 100%)`,
      }}
    >
      {/* Tailored decorative geometric art layer per project */}
      {renderPresetGeometry(project.artworkPreset, c2, c3)}

      {/* Top quiet editorial index */}
      <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] font-medium tracking-[0.2em] text-white/65 uppercase">
        <span>{project.sourceGroup}</span>
        {project.isConceptProject && <span>Concept</span>}
      </div>

      {/* Central focal typographic art */}
      <div className="relative z-10 my-auto py-4">
        {renderPresetCenterpiece(project, c2, c3)}
      </div>

      {/* Bottom caption line */}
      {showSubCaption && (
        <div className="relative z-10 flex items-end justify-between gap-3 border-t border-white/10 pt-3">
          <span className="text-[11px] font-medium text-white/75">{project.category}</span>
          <span className="font-serif text-xs italic text-white/60">Riya Meshram</span>
        </div>
      )}
    </div>
  );
}

function renderPresetGeometry(
  preset: ProjectItem['artworkPreset'],
  accent: string,
  highlight: string
) {
  switch (preset) {
    case 'jbl-storyboard':
      return (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-x-0 top-12 bottom-12 grid grid-cols-5 gap-1.5 px-5 opacity-75">
            {['#1E293B', '#3B0764', '#7C2D12', '#1D4ED8', '#C2410C'].map((tone, i) => (
              <div
                key={i}
                className="relative flex flex-col justify-end overflow-hidden rounded-md border border-white/10 p-2"
                style={{
                  background: `linear-gradient(180deg, ${tone}90 0%, #080810 100%)`,
                }}
              >
                <div
                  className="mx-auto mb-auto mt-3 h-7 w-7 rounded-full border border-white/25"
                  style={{
                    background: i >= 2 ? `radial-gradient(circle, ${accent}80, transparent)` : 'transparent',
                  }}
                />
                <span className="text-[9px] font-semibold tracking-wider text-white/65">
                  0{i + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'holi':
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -top-6 -left-6 h-36 w-36 rounded-full bg-[#EC4899]/45 blur-2xl" />
          <div className="absolute top-1/3 -right-8 h-40 w-40 rounded-full bg-[#22D3EE]/35 blur-2xl" />
          <div className="absolute -bottom-8 left-1/3 h-36 w-36 rounded-full bg-[#FACC15]/30 blur-2xl" />
        </div>
      );

    case 'shivaji':
    case 'ramnavami':
    case 'mahavir':
      return (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          viewBox="0 0 300 300"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="150" cy="145" r="95" stroke={highlight} strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="150" cy="145" r="68" stroke={accent} strokeWidth="1.2" />
          <circle cx="150" cy="145" r="42" stroke={highlight} strokeWidth="0.75" opacity="0.6" />
          <path d="M150 28 L150 262 M32 145 L268 145" stroke={highlight} strokeWidth="0.5" opacity="0.4" />
        </svg>
      );

    case 'sandisk-creative':
    case 'sandisk-campaign':
      return (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          viewBox="0 0 400 260"
          fill="none"
          aria-hidden="true"
        >
          <path d="M-20 210 L180 20 L250 20 L50 210 Z" fill={accent} opacity="0.32" />
          <path d="M90 250 L310 10 L360 10 L140 250 Z" fill={accent} opacity="0.18" />
          <rect x="255" y="65" width="90" height="125" rx="8" stroke="white" strokeWidth="1.4" opacity="0.5" />
          <path d="M275 82 h10 v16 h-10 z M295 82 h10 v16 h-10 z M315 82 h10 v16 h-10 z" fill={highlight} opacity="0.55" />
        </svg>
      );

    case 'rayban':
      return (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          viewBox="0 0 440 220"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M70 95 C95 75, 175 75, 195 102 C205 118, 190 148, 145 148 C100 148, 70 128, 70 95 Z"
            stroke="white"
            strokeWidth="2.5"
          />
          <path
            d="M245 102 C265 75, 345 75, 370 95 C370 128, 340 148, 295 148 C250 148, 235 118, 245 102 Z"
            stroke="white"
            strokeWidth="2.5"
          />
          <path d="M195 98 Q220 84 245 98" stroke={accent} strokeWidth="2.5" />
        </svg>
      );

    case 'photo-exhibition':
      return (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
          viewBox="0 0 300 360"
          fill="none"
          aria-hidden="true"
        >
          <rect x="44" y="54" width="212" height="252" stroke="white" strokeWidth="0.75" opacity="0.5" />
          <path d="M62 84 V68 H78 M222 68 H238 V84 M62 276 V292 H78 M222 292 H238 V276" stroke={highlight} strokeWidth="1.5" />
          <circle cx="150" cy="175" r="56" stroke={highlight} strokeWidth="1" />
          <circle cx="150" cy="175" r="24" stroke="white" strokeWidth="1" opacity="0.7" />
        </svg>
      );

    case 'colour-comp':
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute top-1/4 left-1/4 h-40 w-40 -translate-x-1/2 rounded-full bg-[#8B5CF6]/55 mix-blend-screen blur-xl" />
          <div className="absolute top-1/2 right-1/4 h-44 w-44 translate-x-1/3 -translate-y-1/2 rounded-full bg-[#EC4899]/55 mix-blend-screen blur-xl" />
          <div className="absolute bottom-6 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-[#3B82F6]/50 mix-blend-screen blur-xl" />
        </div>
      );

    case 'organ-donation':
    case 'health-awareness':
      return (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          viewBox="0 0 300 320"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 165 H95 L118 125 L142 205 L168 100 L192 185 L212 165 H300"
            stroke={accent}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="150" cy="155" r="88" stroke={highlight} strokeWidth="0.75" opacity="0.35" />
        </svg>
      );

    default:
      return (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
          viewBox="0 0 320 320"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="245" cy="70" r="105" stroke={accent} strokeWidth="1" />
          <circle cx="65" cy="255" r="85" stroke={highlight} strokeWidth="0.75" />
          <line x1="0" y1="220" x2="320" y2="85" stroke="white" strokeWidth="0.5" opacity="0.35" />
        </svg>
      );
  }
}

function renderPresetCenterpiece(
  project: ProjectItem,
  accent: string,
  highlight: string
) {
  if (project.artworkPreset === 'jbl-storyboard') {
    return (
      <div className="relative flex h-full min-h-[180px] flex-col items-center justify-center rounded-xl bg-[#080810]/65 px-5 py-6 text-center backdrop-blur-[2px]">
        <span className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          JBL
        </span>
        <p className="mt-2 font-serif text-lg italic text-[#FED7AA]">
          5-Scene Advertisement Storyboard
        </p>
        <p className="mt-1 text-xs text-zinc-300">
          Sound · Urban Rhythm · Visual Narrative
        </p>
      </div>
    );
  }

  return (
    <div>
      <div
        className="mb-3 h-0.5 w-10 rounded-full"
        style={{ background: `linear-gradient(90deg, ${accent}, ${highlight})` }}
      />
      <h3 className="font-display text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.15] font-bold tracking-[-0.02em] text-white">
        {project.title}
      </h3>
      <p className="mt-2 line-clamp-2 max-w-xs text-xs leading-relaxed text-zinc-300/85">
        {project.tools.join(' · ')}
      </p>
    </div>
  );
}
