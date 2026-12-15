import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { LEGAL_POLICIES, LegalPolicy, TRUST_INFO } from '../data/trustData';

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
    <footer className="bg-gradient-to-b from-[#0A2616] to-[#05140B] text-[#E6ECE7] pt-12 pb-7 border-t border-[#1D4E2E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white rounded-lg p-1.5 inline-flex items-center justify-center shadow-sm">
                <img
                  src={TRUST_INFO.logo}
                  alt="Chandana Seva Trust logo"
                  referrerPolicy="no-referrer"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div>
                <p className="font-display text-xl font-bold text-white">{TRUST_INFO.name}</p>
                <p className="text-xs text-white/70">{TRUST_INFO.kannadaName}</p>
              </div>
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-md">
              A charitable trust serving rural schools and families through winter clothing drives,
              school uniform distributions, nutrition kits, and community welfare under{' '}
              {TRUST_INFO.founderName}&apos;s initiative.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-widest text-white/60 font-semibold mb-3.5">
              Quick Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="text-white/80 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-white/80 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="text-white/80 hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-white/80 hover:text-white transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#donate" className="text-white/80 hover:text-white transition-colors">
                  UPI &amp; 80G Support
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/80 hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs uppercase tracking-widest text-white/60 font-semibold mb-3.5">
              Contact Information
            </h3>
            <div className="space-y-2.5 text-sm text-white/80">
              <p>
                Phone:{' '}
                <a
                  href={`tel:+91${TRUST_INFO.phoneRaw}`}
                  className="font-mono hover:text-white transition-colors"
                >
                  {TRUST_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${TRUST_INFO.email}`}
                  className="hover:text-white transition-colors break-all"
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
                  className="hover:text-white transition-colors"
                >
                  Direct WhatsApp Chat
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setActivePolicy(LEGAL_POLICIES.privacy)}
              className="hover:text-white underline underline-offset-4 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy(LEGAL_POLICIES.terms)}
              className="hover:text-white underline underline-offset-4 transition-colors"
            >
              Terms of Use
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy(LEGAL_POLICIES.tax80g)}
              className="hover:text-white underline underline-offset-4 transition-colors"
            >
              80G &amp; Refund Policy
            </button>
            <a
              href="/chandana-seva-trust-website.zip"
              download="chandana-seva-trust-website.zip"
              data-live-export-only="true"
              className="hover:text-[#FDBA74] text-[#FDBA74]/90 underline underline-offset-4 transition-colors"
            >
              Download HTML &amp; Source (.zip)
            </a>
          </div>

          <p className="text-center sm:text-right text-sm text-[#D1DDD3]">
            <span>© 2026 | </span>
            <span className="text-white font-medium">With love ❤️</span>{' '}
            <a
              href="https://webhostingbaba.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#EF4444] hover:text-[#DC2626] font-bold tracking-wide transition-colors"
            >
              HOSTING BABA
            </a>
          </p>
        </div>
      </div>

      {activePolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePolicy.title}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="bg-white text-[#0F2015] rounded-2xl max-w-xl w-full border border-[#D5E3D0] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#D5E3D0]">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#425447]">
                  {activePolicy.updated}
                </p>
                <h3 className="font-display text-xl font-bold text-[#0F2015]">
                  {activePolicy.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close policy dialog"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#D5E3D0] hover:bg-[#E9F2E5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-sm text-[#425447] leading-relaxed max-h-[65vh] overflow-y-auto">
              {activePolicy.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
