import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { SCHOOL_IDENTITY } from '../data/schoolData';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { label: 'Home', href: '#/home', id: 'home' },
  { label: 'About Us', href: '#/about', id: 'about' },
  { label: 'Academics', href: '#/academics', id: 'academics' },
  { label: 'Gallery & Events', href: '#/events', id: 'events' },
  
  { label: 'Admissions', href: '#/admissions', id: 'admissions' },
  { label: 'Contact', href: '#/contact', id: 'contact' },
];

export default function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 no-print ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-stone-200/90 shadow-[0_2px_16px_rgba(24,34,48,0.05)]'
          : 'bg-white border-b border-stone-200/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark + Official Logo */}
        <a
          href="#/home"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8367B] rounded-sm"
        >
          <img
            src={SCHOOL_IDENTITY.logoSrc}
            alt="Roemic Group of Schools emblem"
            referrerPolicy="no-referrer"
            className="h-9 sm:h-10 w-auto object-contain shrink-0"
          />
          <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#182230]">
            {SCHOOL_IDENTITY.name}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8367B] ${
                  isActive
                    ? 'text-[#661D6B]'
                    : 'text-stone-600 hover:text-[#182230]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#D8367B] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#/admissions"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#D8367B] hover:bg-[#B82866] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#661D6B]"
          >
            Admissions
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#182230] hover:bg-stone-100 transition-colors focus-visible:outline-2 focus-visible:outline-[#D8367B]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-stone-200 px-4 py-4 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={handleLinkClick}
                className={`px-3 py-3 text-base font-medium rounded-md transition-colors ${
                  activeSection === link.id
                    ? 'bg-[#FDF4F8] text-[#661D6B]'
                    : 'text-[#182230] hover:bg-stone-50'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <a
                href="#/admissions"
                onClick={handleLinkClick}
                className="flex items-center justify-center w-full py-3 px-4 text-base font-semibold text-white bg-[#D8367B] hover:bg-[#B82866] rounded-md transition-colors"
              >
                Admissions
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
