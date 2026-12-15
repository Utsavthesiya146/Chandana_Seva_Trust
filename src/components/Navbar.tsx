import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TRUST_INFO } from '../data/trustData';
import { EDITORIAL_EASE } from './Reveal';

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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F2]/94 backdrop-blur-lg border-b border-[#123D32]/12 shadow-[0_12px_34px_-18px_rgba(18,61,50,0.22)]'
          : 'bg-[#FAF8F2]/98 backdrop-blur-md border-b border-[#C6A15B]/25'
      }`}
    >
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full bg-gradient-to-r from-[#123D32] via-[#C6A15B] to-[#176B50]"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-[4.5rem] flex items-center justify-between gap-6">
        <a
          href="#home"
          aria-label={`${TRUST_INFO.name} Home`}
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:rounded-lg transition-transform duration-200 hover:scale-[1.01]"
        >
          <img
            src={TRUST_INFO.logo}
            alt="Chandana Seva Trust"
            referrerPolicy="no-referrer"
            className="h-11 sm:h-12 w-auto object-contain"
          />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 text-[14.5px] font-medium tracking-[0.01em]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#123D32] font-semibold'
                    : 'text-[#4E5952] hover:text-[#123D32]'
                }`}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#176B50] via-[#C6A15B] to-[#123D32]"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#C6A15B]/80 scale-x-0 group-hover:scale-x-100 transition-transform duration-250 origin-left"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#donate"
            className="btn-shimmer hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#123D32] to-[#176B50] hover:from-[#0E3128] hover:to-[#123D32] border border-[#C6A15B]/45 rounded-full shadow-[0_10px_24px_-12px_rgba(18,61,50,0.65)] hover:shadow-[0_14px_28px_-10px_rgba(18,61,50,0.72)] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[42px]"
          >
            Support a Drive
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#123D32]/15 bg-white text-[#123D32] hover:bg-[#F2EDE2] transition-colors shadow-xs"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="lg:hidden overflow-hidden border-t border-[#123D32]/10 bg-[#FAF8F2]"
          >
            <nav aria-label="Mobile Navigation" className="px-4 py-4 flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`px-4 py-3 rounded-xl text-[15px] font-medium transition-colors min-h-[44px] flex items-center justify-between ${
                      isActive
                        ? 'bg-[#123D32] text-white font-semibold shadow-xs'
                        : 'text-[#202722] hover:bg-[#F2EDE2]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-[#DFC07C]">
                        Current
                      </span>
                    )}
                  </a>
                );
              })}
              <a
                href="#donate"
                onClick={() => setMobileOpen(false)}
                className="btn-shimmer mt-2 px-4 py-3.5 rounded-xl text-center text-sm font-bold text-[#123D32] bg-gradient-to-r from-[#C6A15B] to-[#DFC07C] hover:from-[#B8924C] hover:to-[#C6A15B] shadow-sm transition-all min-h-[44px]"
              >
                Support a Drive · UPI / 80G
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
