import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CORE_PROGRAMS, WHY_TRUST_POINTS } from '../data/trustData';
import { Reveal } from './Reveal';

export function ProgramsSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="services" className="relative overflow-hidden bg-theme-sage border-b border-[#D5E1CF]">
      <div className="relative py-14 sm:py-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-botanical-grain opacity-45 pointer-events-none"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[#14532D] mb-2.5">
                  Our Services &amp; Initiatives
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E1E14] leading-[1.15] tracking-tight">
                  Focused grassroots programs serving students and households.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#45564A] max-w-md leading-relaxed">
                Every initiative is planned directly with rural school educators and village elders
                so contributions translate into essentials used daily.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 items-stretch">
              {CORE_PROGRAMS.map((program) => (
                <article
                  key={program.title}
                  className="group h-full rounded-2xl overflow-hidden bg-white border border-[#D4E0CE] shadow-[0_14px_34px_-18px_rgba(14,30,20,0.18)] hover:shadow-[0_22px_44px_-16px_rgba(14,30,20,0.24)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full bg-[#E8EFE5] overflow-hidden shrink-0">
                    {!failedImages[program.title] ? (
                      <img
                        src={program.image}
                        alt={program.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [program.title]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-center font-display text-lg text-[#14532D]">
                        {program.title}
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071E11]/92 via-[#071E11]/45 to-transparent pt-10 px-5 pb-3.5">
                      <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#FDBA74]">
                        {program.category}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      <h3 className="font-display text-xl sm:text-[1.45rem] font-semibold text-[#0E1E14] leading-snug mb-2.5">
                        {program.title}
                      </h3>

                      <p className="text-sm sm:text-[15px] text-[#45564A] leading-relaxed">
                        {program.summary}
                      </p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-[#ECE6DA]">
                      <ul className="space-y-2">
                        {program.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-[#0E1E14]">
                            <Check className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-1">
                        <a
                          href="#donate"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:text-[#EA580C] transition-colors"
                        >
                          <span>Support This Initiative</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative overflow-hidden bg-theme-forest text-white py-12 sm:py-14 border-t border-[#1D4E2E]">
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8">
              <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[#FDBA74] mb-2">
                Why Choose Chandana Seva Trust
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Verifiable stewardship at every step.
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {WHY_TRUST_POINTS.map((point) => (
                <div
                  key={point.title}
                  className="p-5 sm:p-6 rounded-2xl bg-white/8 backdrop-blur-sm border border-white/15 hover:bg-white/12 transition-colors duration-200"
                >
                  <h4 className="font-display text-lg font-semibold text-white mb-2">
                    {point.title}
                  </h4>
                  <p className="text-sm text-white/85 leading-relaxed">{point.description}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
