import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LEGAL_POLICIES, LegalPolicy, TRUST_INFO } from '../data/trustData';
import { EDITORIAL_EASE } from './Reveal';

export function Footer() {
  const [activePolicy, setActivePolicy] = useState<LegalPolicy | null>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePolicy(null);
      }
    };
    if (activePolicy) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activePolicy]);

  return (
    <footer className="relative bg-gradient-to-b from-[#123D32] to-[#0A231C] text-[#FAF8F2] pt-14 pb-8 border-t border-[#C6A15B]/35">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/60 to-transparent"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-9 pb-11 border-b border-white/12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5 mb-4">
              <div className="bg-white rounded-xl p-1.5 inline-flex items-center justify-center shadow-sm border border-[#C6A15B]/40">
                <img
                  src={TRUST_INFO.logo}
                  alt="Chandana Seva Trust logo"
                  referrerPolicy="no-referrer"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div>
                <p className="font-display text-xl font-bold text-white">{TRUST_INFO.name}</p>
                <p className="text-xs text-[#DFC07C]">{TRUST_INFO.kannadaName}</p>
              </div>
            </div>
            <p className="text-sm text-[#FAF8F2]/78 leading-relaxed max-w-md">
              A charitable trust serving rural schools and families through winter clothing drives,
              school uniform distributions, nutrition kits, and community welfare under{' '}
              {TRUST_INFO.founderName}&apos;s initiative.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#DFC07C] font-semibold mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#home" className="text-[#FAF8F2]/80 hover:text-[#DFC07C] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-[#FAF8F2]/80 hover:text-[#DFC07C] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-[#FAF8F2]/80 hover:text-[#DFC07C] transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="text-[#FAF8F2]/80 hover:text-[#DFC07C] transition-colors"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#donate"
                  className="text-[#FAF8F2]/80 hover:text-[#DFC07C] transition-colors"
                >
                  UPI &amp; 80G Support
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-[#FAF8F2]/80 hover:text-[#DFC07C] transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#DFC07C] font-semibold mb-4">
              Contact Information
            </h3>
            <div className="space-y-3 text-sm text-[#FAF8F2]/82">
              <p>
                Phone:{' '}
                <a
                  href={`tel:+91${TRUST_INFO.phoneRaw}`}
                  className="font-mono hover:text-[#DFC07C] transition-colors"
                >
                  {TRUST_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${TRUST_INFO.email}`}
                  className="hover:text-[#DFC07C] transition-colors break-all"
                >
                  {TRUST_INFO.email}
                </a>
              </p>
              <p>
                WhatsApp:{' '}
                <a
                  href={TRUST_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#DFC07C] transition-colors"
                >
                  Direct WhatsApp Chat
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F2]/75">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setActivePolicy(LEGAL_POLICIES.privacy)}
              className="hover:text-[#DFC07C] underline underline-offset-4 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy(LEGAL_POLICIES.terms)}
              className="hover:text-[#DFC07C] underline underline-offset-4 transition-colors"
            >
              Terms of Use
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy(LEGAL_POLICIES.tax80g)}
              className="hover:text-[#DFC07C] underline underline-offset-4 transition-colors"
            >
              80G &amp; Refund Policy
            </button>
            <a
              href="/chandana-seva-trust-website.zip"
              download="chandana-seva-trust-website.zip"
              data-live-export-only="true"
              className="hover:text-white text-[#DFC07C] underline underline-offset-4 transition-colors"
            >
              Download HTML &amp; Source (.zip)
            </a>
          </div>

          <p className="text-center sm:text-right text-sm text-[#FAF8F2]/80">
            <span>© 2026 | </span>
            <span className="text-white font-medium">With love ❤️</span>{' '}
            <a
              href="https://webhostingbaba.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#EF4444] hover:text-[#F87171] font-bold tracking-wide transition-colors"
            >
              HOSTING BABA
            </a>
          </p>
        </div>
      </div>

      <AnimatePresence>
        {activePolicy && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePolicy.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#0A231C]/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActivePolicy(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="bg-white text-[#202722] rounded-3xl max-w-xl w-full border border-[#C6A15B]/35 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#F2EDE2]">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#176B50] font-semibold">
                    {activePolicy.updated}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#123D32]">
                    {activePolicy.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePolicy(null)}
                  aria-label="Close policy dialog"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-[#123D32]/15 hover:bg-[#FAF8F2] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-4 text-sm text-[#4E5952] leading-relaxed max-h-[65vh] overflow-y-auto">
                {activePolicy.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
