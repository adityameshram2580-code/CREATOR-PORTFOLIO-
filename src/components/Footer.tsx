import { Instagram, Mail } from 'lucide-react';
import { brandInfo, services, type PortfolioCategory } from '../data/portfolioData';
import { BrandLogoMark } from './Navbar';

interface FooterProps {
  onSelectServiceCategory: (category: PortfolioCategory) => void;
}

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Reels', href: '#reels' },
  { label: 'Contact', href: '#contact' },
];

export function Footer({ onSelectServiceCategory }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#080810]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-3 text-white"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <BrandLogoMark size="md" />
              <div>
                <p className="font-display text-lg font-bold leading-tight text-white">
                  {brandInfo.name}
                </p>
                <p className="text-xs text-zinc-400">{brandInfo.title}</p>
              </div>
            </a>

            <p className="mt-5 max-w-sm font-serif text-lg italic text-zinc-300">
              {brandInfo.tagline}
            </p>
            <p className="mt-2 text-xs text-zinc-400">{brandInfo.location}</p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceCategory(service.category)}
                    className="text-left transition-colors hover:text-white"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Connect</h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li>
                <a
                  href={brandInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#E879F9]"
                >
                  <Instagram className="h-4 w-4 shrink-0" />
                  <span>{brandInfo.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${brandInfo.email}`}
                  className="inline-flex items-center gap-2 break-all transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span className="truncate">Email</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {year} {brandInfo.name}. All rights reserved.
          </p>
          <p>{brandInfo.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
