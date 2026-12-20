import { useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  Instagram,
  Maximize,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { brandInfo } from '../data/portfolioData';

export interface ActiveVideoPayload {
  title: string;
  subtitle?: string;
  description: string;
  videoUrl?: string;
  instagramUrl?: string;
  thumbnailUrl?: string;
  isVertical?: boolean;
}

interface VideoModalProps {
  video: ActiveVideoPayload | null;
  onClose: () => void;
}

function getInstagramEmbedSrc(url?: string): string | null {
  if (!url) return null;
  const match = url.match(/instagram\.com\/(?:reel|p|tv)\/([A-Za-z0-9_-]+)/);
  if (!match) return null;
  return `https://www.instagram.com/reel/${match[1]}/embed/`;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setIsPlaying(false);
    setProgress(0);
  }, [video?.title]);

  useEffect(() => {
    if (!video) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [video, onClose]);

  if (!video) return null;

  const hasMp4 = Boolean(video.videoUrl && video.videoUrl.trim().length > 0);
  const instagramEmbedSrc = !hasMp4 ? getInstagramEmbedSrc(video.instagramUrl) : null;

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => undefined);
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const handleFullscreen = () => {
    const node = containerRef.current;
    if (!node) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
    } else {
      node.requestFullscreen?.().catch(() => undefined);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center bg-[#06060D]/92 p-4 backdrop-blur-xl sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        className={`relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0D0A1B] shadow-2xl ${
          video.isVertical ? 'max-w-lg' : 'max-w-4xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
          <div className="min-w-0">
            <h2
              id="video-modal-title"
              className="truncate font-display text-lg font-bold text-white"
            >
              {video.title}
            </h2>
            {video.subtitle && (
              <p className="truncate text-xs text-zinc-400">{video.subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/10 hover:text-white"
            aria-label="Close video modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Media Body */}
        <div ref={containerRef} className="relative bg-[#080810]">
          {hasMp4 ? (
            <div className={`relative ${video.isVertical ? 'aspect-[9/16] max-h-[68vh] mx-auto' : 'aspect-video'}`}>
              <video
                ref={videoRef}
                src={video.videoUrl}
                poster={video.thumbnailUrl}
                playsInline
                muted={isMuted}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onTimeUpdate={(e) => {
                  const target = e.currentTarget;
                  if (target.duration > 0) {
                    setProgress((target.currentTime / target.duration) * 100);
                  }
                }}
                onClick={togglePlay}
                className="h-full w-full cursor-pointer object-contain"
              />

              {/* Controls Bar */}
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-[#080810]/95 via-[#080810]/60 to-transparent px-4 pt-8 pb-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#8B5CF6]"
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
                </button>

                <input
                  type="range"
                  min={0}
                  max={100}
                  value={progress}
                  onChange={(e) => {
                    const el = videoRef.current;
                    const value = Number(e.target.value);
                    setProgress(value);
                    if (el && el.duration) {
                      el.currentTime = (value / 100) * el.duration;
                    }
                  }}
                  aria-label="Seek video timeline"
                  className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-white/20 accent-[#8B5CF6]"
                />

                <button
                  type="button"
                  onClick={toggleMute}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>

                <button
                  type="button"
                  onClick={handleFullscreen}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                  aria-label="Toggle fullscreen"
                >
                  <Maximize className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : instagramEmbedSrc ? (
            <div className="aspect-[9/16] max-h-[68vh] w-full">
              <iframe
                src={instagramEmbedSrc}
                title={video.title}
                className="h-full w-full border-0"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="relative overflow-hidden">
              <div className="relative flex min-h-[320px] flex-col items-center justify-center p-8 text-center sm:min-h-[380px]">
                {video.thumbnailUrl && (
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    referrerPolicy="no-referrer"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 blur-sm"
                  />
                )}
                <div className="relative z-10 max-w-md rounded-2xl border border-white/12 bg-[#080810]/82 p-7 backdrop-blur-md">
                  <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#E9D5FF]">
                    <Instagram className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    No Video File Uploaded Yet
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {video.description}
                  </p>
                  <a
                    href={video.instagramUrl || brandInfo.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
                  >
                    <span>Watch on Instagram</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Caption */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5 text-xs text-zinc-400">
          <span>{brandInfo.instagramHandle}</span>
          <a
            href={video.instagramUrl || brandInfo.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-white hover:text-[#C4B5FD]"
          >
            <span>Open Instagram Profile</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
