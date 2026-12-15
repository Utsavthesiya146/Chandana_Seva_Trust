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
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotion();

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
          className="fixed top-0 inset-x-0 z-50 h-[2.5px] origin-left bg-[#D94F1E] pointer-events-none"
        />
      )}

      <header className="fixed top-3 sm:top-5 inset-x-0 z-40 pointer-events-none">
        <div className="site-container flex items-center justify-between gap-4">
          <a
            href="#home"
            aria-label={`${TRUST_INFO.name} Home`}
            onClick={(e) => handleLinkClick(e, 'home')}
            className="pointer-events-auto inline-flex items-center rounded-full bg-white/92 backdrop-blur-xl border border-[#111312]/10 px-3 sm:px-4 py-1.5 shadow-[0_12px_32px_-12px_rgba(17,19,18,0.28)] hover:bg-white transition-all duration-200 shrink-0"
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
            className="pointer-events-auto hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-[#111312]/86 backdrop-blur-2xl border border-white/14 shadow-[0_20px_48px_-14px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.14)]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-4 py-2 text-[13.5px] font-medium rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 z-10 ${
                    isActive
                      ? 'text-[#111312] font-semibold'
                      : 'text-[#F7F4EE]/82 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-dock-pill"
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#F7F4EE] shadow-xs -z-10"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="pointer-events-auto flex items-center gap-2.5 shrink-0">
            <div className="hidden sm:inline-block">
              <Magnetic strength={0.16}>
                <a
                  href="#donate"
                  className="btn-sheen group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D94F1E] hover:bg-[#B63E14] text-white text-[13.5px] font-semibold shadow-[0_14px_30px_-10px_rgba(217,79,30,0.65)] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 min-h-[42px]"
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
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#111312]/90 backdrop-blur-xl border border-white/15 text-white shadow-lg hover:bg-[#111312] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 lg:hidden bg-[#111312]/96 backdrop-blur-2xl text-[#F7F4EE] flex flex-col justify-between p-6 sm:p-8"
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

            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2 my-auto py-8">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`py-3 px-4 rounded-2xl font-display text-2xl sm:text-3xl font-semibold flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-white/10 text-[#D94F1E]'
                        : 'text-[#F7F4EE]/90 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="font-sans text-xs uppercase tracking-widest text-[#F7F4EE]/75">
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
              className="btn-sheen w-full py-4 rounded-full text-center text-base font-bold text-white bg-[#D94F1E] hover:bg-[#B63E14] shadow-lg transition-colors"
            >
              Support a Drive · UPI / 80G
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
