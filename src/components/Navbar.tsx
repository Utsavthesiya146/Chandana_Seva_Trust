import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'motion/react';
import { TRUST_INFO } from '../data/trustData';
import { Magnetic } from './Motion3D';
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
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotion();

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
    <>
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="fixed top-0 inset-x-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-[#145B43] via-[#D6B56D] to-[#145B43] pointer-events-none"
        />
      )}

      <header className="fixed top-3 sm:top-4 inset-x-0 z-40 pointer-events-none">
        <div className="site-container">
          <div
            className={`pointer-events-auto rounded-full px-3.5 sm:px-5 h-16 sm:h-[4.25rem] flex items-center justify-between gap-4 sm:gap-6 transition-all duration-500 ${
              scrolled
                ? 'bg-[#FAF8F1]/84 backdrop-blur-2xl border border-[#092F25]/12 shadow-[0_20px_48px_-16px_rgba(6,30,25,0.24),inset_0_1px_0_rgba(255,255,255,0.9)]'
                : 'bg-[#061E19]/52 backdrop-blur-2xl border border-white/18 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(255,255,255,0.2)]'
            }`}
          >
            <a
              href="#home"
              aria-label={`${TRUST_INFO.name} Home`}
              onClick={(e) => handleLinkClick(e, 'home')}
              className={`flex items-center whitespace-nowrap shrink-0 focus-visible:rounded-full transition-all duration-300 ${
                scrolled
                  ? 'px-1 py-0.5'
                  : 'bg-white/95 px-2.5 sm:px-3 py-1 rounded-full shadow-xs'
              }`}
            >
              <img
                src={TRUST_INFO.logo}
                alt="Chandana Seva Trust"
                referrerPolicy="no-referrer"
                className="h-8 sm:h-10 w-auto object-contain"
              />
            </a>

            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-6 xl:gap-7 text-[14px] font-medium tracking-[0.01em]"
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
                          : 'text-[#FAF8F1]/88 hover:text-[#D6B56D]'
                    }`}
                  >
                    {link.label}
                    {isActive ? (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                        aria-hidden="true"
                        className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full ${
                          scrolled
                            ? 'bg-gradient-to-r from-[#145B43] to-[#D6B56D]'
                            : 'bg-[#D6B56D] shadow-[0_0_8px_rgba(214,181,109,0.65)]'
                        }`}
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-250 origin-left ${
                          scrolled ? 'bg-[#D6B56D]' : 'bg-[#D6B56D]/80'
                        }`}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <div className="hidden sm:inline-block">
                <Magnetic strength={0.16}>
                  <a
                    href="#donate"
                    className={`btn-shimmer inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-full transition-all duration-300 active:scale-[0.98] whitespace-nowrap shrink-0 min-h-[40px] ${
                      scrolled
                        ? 'bg-[#092F25] hover:bg-[#145B43] text-white shadow-[0_10px_24px_-10px_rgba(6,30,25,0.6)]'
                        : 'bg-[#D6B56D] hover:bg-[#E4C98A] text-[#061E19] font-bold shadow-[0_10px_28px_-8px_rgba(214,181,109,0.6)]'
                    }`}
                  >
                    Support a Drive
                  </a>
                </Magnetic>
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
                className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors ${
                  scrolled
                    ? 'border-[#092F25]/15 bg-white/80 text-[#092F25] hover:bg-[#F0EBDD]'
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
                initial={{ height: 0, opacity: 0, y: -6 }}
                animate={{ height: 'auto', opacity: 1, y: 0 }}
                exit={{ height: 0, opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                className="pointer-events-auto lg:hidden mt-2.5 overflow-hidden rounded-3xl bg-[#FAF8F1]/92 backdrop-blur-2xl border border-[#092F25]/12 shadow-[0_24px_54px_-16px_rgba(6,30,25,0.35)]"
              >
                <nav aria-label="Mobile Navigation" className="p-4 flex flex-col gap-1.5">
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
                            : 'text-[#092F25] hover:bg-[#F0EBDD]/80'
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
                    className="btn-shimmer mt-2 px-4 py-3.5 rounded-2xl text-center text-sm font-bold text-[#061E19] bg-[#D6B56D] hover:bg-[#E4C98A] transition-colors min-h-[46px]"
                  >
                    Support a Drive · UPI / 80G
                  </a>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
