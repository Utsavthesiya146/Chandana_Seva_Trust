import { useState } from 'react';
import { ArrowRight, Check, FileCheck2, HeartHandshake, ShieldCheck } from 'lucide-react';
import { CORE_PROGRAMS, WHY_TRUST_POINTS } from '../data/trustData';
import { Reveal, StaggerCard, StaggerGrid } from './Reveal';
import { SectionHeader } from './SectionHeader';

const TRUST_ICONS = [ShieldCheck, HeartHandshake, FileCheck2] as const;

export function ProgramsSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-luxury-cream border-b border-[#092F25]/10"
    >
      <div className="section-pad">
        <div className="site-container">
          <Reveal>
            <SectionHeader
              eyebrow="Our Services & Initiatives"
              title="Focused grassroots programs serving students and households."
              description="Every initiative is planned directly with rural school educators and village elders so contributions translate into essentials used daily."
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {CORE_PROGRAMS.map((program) => (
              <StaggerCard key={program.title} className="h-full">
                <article className="group h-full rounded-2xl overflow-hidden bg-white border border-[#092F25]/10 shadow-[0_16px_38px_-22px_rgba(6,30,25,0.18)] hover:shadow-[0_24px_48px_-20px_rgba(6,30,25,0.24)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
                  <div className="relative aspect-[16/10] w-full bg-[#F0EBDD] overflow-hidden shrink-0">
                    {!failedImages[program.title] ? (
                      <img
                        src={program.image}
                        alt={program.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [program.title]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-center font-display text-lg text-[#092F25]">
                        {program.title}
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061E19]/90 via-[#061E19]/40 to-transparent pt-10 px-6 pb-4">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#061E19]/80 backdrop-blur-sm">
                        <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#D6B56D]" />
                        <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#D6B56D]">
                          {program.category}
                        </p>
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      <h3 className="font-display text-xl sm:text-[1.45rem] font-semibold text-[#092F25] leading-snug mb-2.5 group-hover:text-[#145B43] transition-colors">
                        {program.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#092F25]/76 leading-relaxed">
                        {program.summary}
                      </p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-[#F0EBDD]">
                      <ul className="space-y-2.5">
                        {program.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#092F25]/90 leading-snug"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#145B43]/12 text-[#145B43] flex items-center justify-center shrink-0 mt-0.5">
                              <Check aria-hidden="true" className="w-3.5 h-3.5" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-1">
                        <a
                          href="#donate"
                          className="inline-flex items-center gap-2 text-sm font-bold text-[#092F25] hover:text-[#145B43] transition-colors"
                        >
                          <span>Support This Initiative</span>
                          <ArrowRight className="w-4 h-4 text-[#8A6B29] transition-transform duration-200 group-hover:translate-x-1" />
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

      <div className="bg-luxury-dark text-white section-pad border-t border-white/10">
        <div className="site-container">
          <Reveal>
            <SectionHeader
              theme="dark"
              eyebrow="Why Choose Chandana Seva Trust"
              title="Verifiable stewardship at every step."
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {WHY_TRUST_POINTS.map((point, index) => {
              const Icon = TRUST_ICONS[index % TRUST_ICONS.length];
              return (
                <StaggerCard key={point.title} className="h-full">
                  <div className="h-full p-6 sm:p-7 rounded-2xl bg-white/[0.06] border border-white/12 hover:bg-white/[0.1] transition-colors duration-200 flex flex-col">
                    <div className="w-11 h-11 rounded-xl bg-[#145B43]/40 text-[#D6B56D] flex items-center justify-center mb-5 shrink-0">
                      <Icon aria-hidden="true" className="w-5 h-5" />
                    </div>
                    <h4 className="font-display text-xl font-semibold text-white mb-2.5">
                      {point.title}
                    </h4>
                    <p className="text-sm text-[#FAF8F1]/80 leading-relaxed">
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
