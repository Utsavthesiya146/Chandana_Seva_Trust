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
      setScrolled(window.scrollY > 40);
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
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F1]/96 backdrop-blur-xl border-b border-[#092F25]/10 shadow-[0_10px_30px_-18px_rgba(6,30,25,0.25)]'
          : 'bg-[#061E19]/65 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="site-container h-[4.5rem] sm:h-20 flex items-center justify-between gap-6">
        <a
          href="#home"
          aria-label={`${TRUST_INFO.name} Home`}
          onClick={(e) => handleLinkClick(e, 'home')}
          className={`flex items-center whitespace-nowrap shrink-0 focus-visible:rounded-full transition-all duration-300 ${
            scrolled
              ? 'py-1'
              : 'bg-[#FAF8F1]/96 px-3 py-1 rounded-full shadow-sm'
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
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-[14.5px] font-medium"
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
                      : 'text-[#092F25]/72 hover:text-[#092F25]'
                    : isActive
                      ? 'text-[#D6B56D] font-semibold'
                      : 'text-[#FAF8F1]/88 hover:text-white'
                }`}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full ${
                      scrolled ? 'bg-[#145B43]' : 'bg-[#D6B56D]'
                    }`}
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left ${
                      scrolled ? 'bg-[#092F25]/45' : 'bg-[#D6B56D]/75'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#donate"
            className={`btn-shimmer hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-full transition-all duration-200 whitespace-nowrap shrink-0 min-h-[42px] ${
              scrolled
                ? 'bg-[#092F25] hover:bg-[#145B43] text-white shadow-sm'
                : 'bg-[#D6B56D] hover:bg-[#E4C98A] text-[#061E19] shadow-sm'
            }`}
          >
            Support a Drive
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border transition-colors ${
              scrolled
                ? 'border-[#092F25]/15 bg-white text-[#092F25] hover:bg-[#F0EBDD]'
                : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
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
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="lg:hidden overflow-hidden border-t border-[#092F25]/10 bg-[#FAF8F1] shadow-xl"
          >
            <nav aria-label="Mobile Navigation" className="site-container py-4 flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`px-4 py-3 rounded-xl text-[15px] font-medium transition-colors min-h-[44px] flex items-center justify-between ${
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
                className="btn-shimmer mt-2 px-4 py-3.5 rounded-xl text-center text-sm font-bold text-[#061E19] bg-[#D6B56D] hover:bg-[#E4C98A] transition-colors min-h-[46px]"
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
