import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TRUST_INFO } from '../data/trustData';
import { EDITORIAL_EASE, Magnetic } from './Reveal';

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
      setScrolled(window.scrollY > 48);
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
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FAF8F1]/95 backdrop-blur-xl border-b border-[#092F25]/10 shadow-[0_14px_38px_-22px_rgba(6,30,25,0.28)]'
          : 'bg-gradient-to-b from-[#061E19]/80 via-[#061E19]/35 to-transparent border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-[4.75rem] flex items-center justify-between gap-6">
        <a
          href="#home"
          aria-label={`${TRUST_INFO.name} Home`}
          onClick={(e) => handleLinkClick(e, 'home')}
          className={`flex items-center whitespace-nowrap shrink-0 focus-visible:rounded-full transition-all duration-300 ${
            scrolled
              ? 'px-1 py-0.5'
              : 'bg-[#FAF8F1]/95 backdrop-blur-md px-3 py-1 rounded-full shadow-[0_8px_24px_-10px_rgba(0,0,0,0.45)]'
          }`}
        >
          <img
            src={TRUST_INFO.logo}
            alt="Chandana Seva Trust"
            referrerPolicy="no-referrer"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 text-[14px] font-medium tracking-[0.02em]"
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
                  scrolled
                    ? isActive
                      ? 'text-[#092F25] font-semibold'
                      : 'text-[#092F25]/70 hover:text-[#092F25]'
                    : isActive
                      ? 'text-[#D6B56D] font-semibold'
                      : 'text-[#FAF8F1]/85 hover:text-white'
                }`}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full ${
                      scrolled
                        ? 'bg-gradient-to-r from-[#145B43] to-[#D6B56D]'
                        : 'bg-[#D6B56D]'
                    }`}
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ${
                      scrolled ? 'bg-[#092F25]/45' : 'bg-[#D6B56D]/75'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Magnetic strength={0.16} className="hidden sm:inline-block">
            <a
              href="#donate"
              className={`btn-shimmer inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold rounded-full transition-all duration-300 whitespace-nowrap shrink-0 min-h-[42px] ${
                scrolled
                  ? 'bg-[#092F25] hover:bg-[#145B43] text-white shadow-[0_12px_26px_-12px_rgba(9,47,37,0.65)]'
                  : 'bg-[#D6B56D] hover:bg-[#E4C98A] text-[#061E19] shadow-[0_12px_28px_-10px_rgba(214,181,109,0.55)]'
              }`}
            >
              Support a Drive
            </a>
          </Magnetic>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border transition-colors ${
              scrolled
                ? 'border-[#092F25]/15 bg-white text-[#092F25] hover:bg-[#F0EBDD]'
                : 'border-white/25 bg-[#061E19]/60 text-white hover:bg-[#092F25] backdrop-blur-md'
            }`}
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
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="lg:hidden overflow-hidden border-t border-[#092F25]/10 bg-[#FAF8F1]/98 backdrop-blur-xl shadow-2xl"
          >
            <nav aria-label="Mobile Navigation" className="px-4 py-5 flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`px-4 py-3 rounded-2xl text-[15px] font-medium transition-colors min-h-[44px] flex items-center justify-between ${
                      isActive
                        ? 'bg-[#092F25] text-white font-semibold'
                        : 'text-[#092F25] hover:bg-[#F0EBDD]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-[#D6B56D]">
                        Current
                      </span>
                    )}
                  </a>
                );
              })}
              <a
                href="#donate"
                onClick={() => setMobileOpen(false)}
                className="btn-shimmer mt-3 px-4 py-3.5 rounded-full text-center text-sm font-bold text-[#061E19] bg-[#D6B56D] hover:bg-[#E4C98A] shadow-sm transition-all min-h-[46px]"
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
