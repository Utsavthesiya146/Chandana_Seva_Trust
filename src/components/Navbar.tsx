import { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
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
          className="fixed top-0 inset-x-0 z-50 h-[2.5px] origin-left bg-[#D9531E] pointer-events-none"
        />
      )}

      <header className="fixed top-3 sm:top-4 inset-x-0 z-40 pointer-events-none">
        <div className="site-container">
          <div
            className={`pointer-events-auto rounded-full px-3.5 sm:px-5 h-16 sm:h-[4.25rem] flex items-center justify-between gap-4 sm:gap-6 transition-all duration-300 ${
              scrolled
                ? 'bg-[#FAF7F0]/90 backdrop-blur-2xl border border-[#141A17]/10 shadow-[0_18px_44px_-18px_rgba(13,31,24,0.22),inset_0_1px_0_rgba(255,255,255,0.85)]'
                : 'bg-[#0D1F18]/72 backdrop-blur-2xl border border-white/14 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.14)]'
            }`}
          >
            <a
              href="#home"
              aria-label={`${TRUST_INFO.name} Home`}
              onClick={(e) => handleLinkClick(e, 'home')}
              className={`flex items-center whitespace-nowrap shrink-0 focus-visible:rounded-full transition-all duration-300 ${
                scrolled ? 'px-1 py-0.5' : 'bg-white/95 px-3 py-1 rounded-full shadow-xs'
              }`}
            >
              <img
                src={TRUST_INFO.logo}
                alt="Chandana Seva Trust"
                referrerPolicy="no-referrer"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </a>

            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-6 xl:gap-7 text-[14px] font-medium"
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
                          ? 'text-[#141A17] font-semibold'
                          : 'text-[#4E5853] hover:text-[#141A17]'
                        : isActive
                          ? 'text-white font-semibold'
                          : 'text-[#FAF7F0]/80 hover:text-white'
                    }`}
                  >
                    {link.label}
                    {isActive ? (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                        aria-hidden="true"
                        className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#D9531E]"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#D9531E]/75 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <div className="hidden sm:inline-block">
                <Magnetic strength={0.14}>
                  <a
                    href="#donate"
                    className="btn-sheen group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#D9531E] hover:bg-[#B84214] text-white text-sm font-semibold shadow-[0_12px_26px_-10px_rgba(217,83,30,0.6)] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 min-h-[40px]"
                  >
                    <span>Support a Drive</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
                    ? 'border-[#141A17]/15 bg-white text-[#141A17] hover:bg-[#F1ECE1]'
                    : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 lg:hidden bg-[#0D1F18]/96 backdrop-blur-2xl text-[#FAF7F0] flex flex-col justify-between p-6 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <a
                href="#home"
                onClick={(e) => handleLinkClick(e, 'home')}
                className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5"
              >
                <img
                  src={TRUST_INFO.logo}
                  alt="Chandana Seva Trust"
                  referrerPolicy="no-referrer"
                  className="h-8 w-auto object-contain"
                />
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-full border border-white/20 bg-white/10 text-white inline-flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2 my-auto py-6">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.28, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`py-3 px-4 rounded-2xl font-display text-2xl sm:text-3xl font-semibold flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-white/10 text-[#D9531E]'
                        : 'text-[#FAF7F0]/90 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="font-sans text-xs uppercase tracking-widest text-[#FAF7F0]/75">
                        Current
                      </span>
                    )}
                  </motion.a>
                );
              })}
            </nav>

            <a
              href="#donate"
              onClick={() => setMobileOpen(false)}
              className="btn-sheen w-full py-4 rounded-full text-center text-base font-bold text-white bg-[#D9531E] hover:bg-[#B84214] shadow-lg transition-colors"
            >
              Support a Drive · UPI / 80G
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
