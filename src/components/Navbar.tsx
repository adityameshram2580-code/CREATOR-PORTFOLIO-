import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { brandInfo } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onHireClick: () => void;
}

const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'reels', label: 'Reels', href: '#reels' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function BrandLogoMark({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const dimensions = size === 'sm' ? 'h-8 w-8 text-xs' : 'h-9 w-9 text-sm';
  return (
    <span
      className={`${dimensions} relative inline-flex items-center justify-center rounded-lg border border-white/15 bg-gradient-to-br from-[#8B5CF6]/25 via-[#100B24] to-[#3B82F6]/20 font-display font-bold tracking-tight text-white`}
      aria-hidden="true"
    >
      <span className="bg-gradient-to-tr from-white via-[#E9D5FF] to-[#93C5FD] bg-clip-text text-transparent">
        {brandInfo.monogram}
      </span>
    </span>
  );
}

export function Navbar({ activeSection, onHireClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#080810]/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-white focus-visible:rounded-lg"
          aria-label="Riya Meshram Home"
        >
          <BrandLogoMark />
          <span className="font-display text-base font-semibold tracking-tight text-white">
            RM
          </span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`group relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-zinc-300/80 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'origin-left scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onHireClick();
            }}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#3B82F6] px-5 py-2 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 md:inline-flex"
          >
            Hire Me
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#080810]/96 backdrop-blur-2xl md:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#8B5CF6]/15 text-white'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onHireClick();
              }}
              className="mt-3 flex min-h-[44px] items-center justify-center rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Hire Me
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
