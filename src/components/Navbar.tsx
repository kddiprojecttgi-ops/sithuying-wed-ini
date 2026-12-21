import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { weddingConfig, type Language } from '../weddingConfig';
import { uiStrings } from '../strings';
import { InitialsText } from './BotanicalDecor';

interface NavbarProps {
  language: Language;
  forceHidden?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ language, forceHidden = false }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = uiStrings[language];

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 40;
      setScrolled(isScrolled);
      if (!isScrolled) {
        setMobileOpen(false);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const visible = scrolled && !forceHidden;

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#details', label: t.nav.details },
    { href: '#venue', label: t.nav.venue },
    { href: '#story', label: t.nav.story },
    { href: '#closing', label: t.nav.closing },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      aria-hidden={!visible}
      className={`fixed top-0 inset-x-0 z-40 border-b border-white/60 bg-white/40 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_10px_30px_-18px_rgba(62,38,30,0.22),inset_0_-1px_0_rgba(255,255,255,0.45)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-element Brand Monogram */}
        <a
          href="#home"
          className="font-initials text-2xl text-[#261814] whitespace-nowrap shrink-0"
        >
          <InitialsText initials={weddingConfig.couple.initials} />
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label={t.nav.primaryAriaLabel}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A3832]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 transition-colors hover:text-[#261814] hover:underline decoration-[#7A5622] underline-offset-4 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Mobile Menu Toggle (and balanced spacer on desktop) */}
        <div className="flex items-center shrink-0 md:w-12 md:justify-end">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={t.nav.menuLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/60 bg-white/40 text-[#261814] backdrop-blur-md transition-colors hover:bg-white/65 md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Compact Frosted Glass Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label={t.nav.mobileAriaLabel}
          className="border-t border-white/55 bg-white/55 px-4 py-3 backdrop-blur-2xl md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#261814] transition-colors hover:bg-white/55"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
