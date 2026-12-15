import { useState } from 'react';
import { ArrowRight, Check, FileCheck2, HeartHandshake, ShieldCheck } from 'lucide-react';
import { CORE_PROGRAMS, WHY_TRUST_POINTS } from '../data/trustData';
import { Reveal, StaggerCard, StaggerGrid } from './Reveal';

const TRUST_ICONS = [ShieldCheck, HeartHandshake, FileCheck2] as const;

export function ProgramsSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-theme-cream border-b border-[#123D32]/12"
    >
      <div className="relative py-16 sm:py-22">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-editorial-grain opacity-45 pointer-events-none"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2.5 mb-3">
                  <span aria-hidden="true" className="h-px w-6 bg-[#C6A15B]" />
                  <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#176B50]">
                    Our Services &amp; Initiatives
                  </p>
                </div>
                <h2 className="font-display text-3xl sm:text-[2.5rem] font-semibold text-[#202722] leading-[1.14] tracking-tight">
                  Focused grassroots programs serving students and households.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#4E5952] max-w-md leading-relaxed lg:pb-1">
                Every initiative is planned directly with rural school educators and village elders
                so contributions translate into essentials used daily.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8 items-stretch">
            {CORE_PROGRAMS.map((program) => (
              <StaggerCard key={program.title} className="h-full">
                <article className="group h-full rounded-3xl overflow-hidden bg-white border border-[#123D32]/10 shadow-[0_18px_42px_-22px_rgba(18,61,50,0.2)] hover:shadow-[0_28px_56px_-20px_rgba(18,61,50,0.28)] hover:border-[#C6A15B]/45 hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  <div className="relative aspect-[4/3] w-full bg-[#F2EDE2] overflow-hidden shrink-0">
                    {!failedImages[program.title] ? (
                      <img
                        src={program.image}
                        alt={program.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [program.title]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-center font-display text-lg text-[#123D32]">
                        {program.title}
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A231C]/92 via-[#0A231C]/48 to-transparent pt-12 px-6 pb-4">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#123D32]/85 backdrop-blur-sm border border-[#C6A15B]/40">
                        <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]" />
                        <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#DFC07C]">
                          {program.category}
                        </p>
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                    <div>
                      <h3 className="font-display text-xl sm:text-[1.5rem] font-semibold text-[#202722] leading-snug mb-3 group-hover:text-[#123D32] transition-colors">
                        {program.title}
                      </h3>

                      <p className="text-sm sm:text-[15px] text-[#4E5952] leading-[1.7]">
                        {program.summary}
                      </p>
                    </div>

                    <div className="space-y-5 pt-5 border-t border-[#F2EDE2]">
                      <ul className="space-y-2.5">
                        {program.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-[#202722] leading-snug"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#176B50]/12 text-[#176B50] flex items-center justify-center shrink-0 mt-0.5">
                              <Check aria-hidden="true" className="w-3.5 h-3.5" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-1">
                        <a
                          href="#donate"
                          className="inline-flex items-center gap-2 text-sm font-bold text-[#123D32] hover:text-[#176B50] transition-colors"
                        >
                          <span>Support This Initiative</span>
                          <ArrowRight className="w-4 h-4 text-[#C6A15B] transition-transform duration-200 group-hover:translate-x-1" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </div>

      <div className="relative overflow-hidden bg-theme-forest text-white py-14 sm:py-18 border-t border-[#C6A15B]/25">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/45 to-transparent"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span aria-hidden="true" className="h-px w-6 bg-[#C6A15B]" />
                <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#DFC07C]">
                  Why Choose Chandana Seva Trust
                </p>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Verifiable stewardship at every step.
              </h3>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_TRUST_POINTS.map((point, index) => {
              const Icon = TRUST_ICONS[index % TRUST_ICONS.length];
              return (
                <StaggerCard key={point.title}>
                  <div className="group h-full p-6 sm:p-7 rounded-2xl bg-white/6 backdrop-blur-md border border-[#C6A15B]/25 hover:bg-white/10 hover:border-[#C6A15B]/60 hover:-translate-y-1 transition-all duration-300">
                    <div className="w-11 h-11 rounded-xl bg-[#C6A15B]/18 border border-[#C6A15B]/35 text-[#DFC07C] flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-105">
                      <Icon aria-hidden="true" className="w-5 h-5" />
                    </div>
                    <h4 className="font-display text-xl font-semibold text-white mb-2.5">
                      {point.title}
                    </h4>
                    <p className="text-sm text-[#FAF8F2]/82 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
