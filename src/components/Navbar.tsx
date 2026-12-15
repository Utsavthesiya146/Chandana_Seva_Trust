import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { TRUST_INFO } from '../data/trustData';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'blogs', label: 'Blogs', href: '#blogs' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'contact', label: 'Contact Us', href: '#contact' },
] as const;

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setMobileOpen(false);
    if (id === 'blogs') {
      e.preventDefault();
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F3]/94 backdrop-blur-md border-b border-[#DED6C8] shadow-[0_6px_24px_-12px_rgba(14,30,20,0.16)]">
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#14532D] via-[#4C9A2A] to-[#EA580C]"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#home"
          aria-label={`${TRUST_INFO.name} Home`}
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:rounded-md transition-opacity hover:opacity-90"
        >
          <img
            src={TRUST_INFO.logo}
            alt="Chandana Seva Trust"
            referrerPolicy="no-referrer"
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-[#45564A]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#14532D] font-semibold'
                    : 'text-[#45564A] hover:text-[#0E1E14]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#4C9A2A] to-[#EA580C] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#donate"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#EA580C] to-[#D94A08] hover:from-[#C2410C] hover:to-[#B53606] rounded-lg shadow-[0_8px_18px_-8px_rgba(234,88,12,0.55)] hover:shadow transition-all duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            Support a Drive
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#D8E1D3] bg-white text-[#0E1E14] hover:bg-[#EFF5EC] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation-drawer"
        className={`lg:hidden overflow-hidden transition-all duration-200 border-t border-[#DED6C8] bg-[#FAF8F3] ${
          mobileOpen ? 'max-h-[28rem] opacity-100' : 'max-h-0 opacity-0 pointer-events-none border-t-0'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="px-4 py-3 flex flex-col gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors min-h-[44px] flex items-center justify-between ${
                  isActive
                    ? 'bg-[#EFF5EC] text-[#14532D] font-semibold'
                    : 'text-[#0E1E14] hover:bg-white'
                }`}
              >
                <span>{link.label}</span>
                {isActive && <span className="text-xs font-semibold text-[#EA580C]">Current</span>}
              </a>
            );
          })}
          <a
            href="#donate"
            onClick={() => setMobileOpen(false)}
            className="mt-2 px-4 py-3 rounded-lg text-center text-base font-semibold text-white bg-gradient-to-r from-[#EA580C] to-[#D94A08] hover:from-[#C2410C] hover:to-[#B53606] transition-colors min-h-[44px]"
          >
            Support a Drive · UPI / 80G
          </a>
        </nav>
      </div>
    </header>
  );
}
