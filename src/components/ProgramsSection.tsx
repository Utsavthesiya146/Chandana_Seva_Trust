import { useState } from 'react';
import { ArrowRight, Check, FileCheck2, HeartHandshake, ShieldCheck } from 'lucide-react';
import { CORE_PROGRAMS, WHY_TRUST_POINTS } from '../data/trustData';
import { Tilt3DCard } from './Motion3D';
import { Reveal, StaggerCard, StaggerGrid } from './Reveal';
import { SectionHeader } from './SectionHeader';

const TRUST_ICONS = [ShieldCheck, HeartHandshake, FileCheck2] as const;

export function ProgramsSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F1ECE1] border-b border-[#141A17]/10"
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
              <StaggerCard key={program.title} className="h-full min-w-0">
                <Tilt3DCard maxTilt={3.5} glowColor="rgba(217, 83, 30, 0.14)" className="h-full">
                  <article className="group h-full rounded-2xl overflow-hidden bg-white border border-[#141A17]/10 shadow-[0_18px_42px_-24px_rgba(13,31,24,0.18)] hover:border-[#D9531E]/40 transition-all duration-300 flex flex-col">
                    <div className="relative aspect-[4/3] w-full bg-[#FAF7F0] overflow-hidden shrink-0">
                      {!failedImages[program.title] ? (
                        <img
                          src={program.image}
                          alt={program.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [program.title]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-6 text-center font-display text-lg text-[#141A17]">
                          {program.title}
                        </div>
                      )}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091611]/90 via-[#091611]/40 to-transparent pt-10 px-6 pb-4">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#091611]/78 backdrop-blur-md border border-white/15">
                          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#D9531E]" />
                          <p className="font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-white">
                            {program.category}
                          </p>
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                      <div>
                        <h3 className="font-display text-xl sm:text-[1.45rem] font-semibold text-[#141A17] leading-snug mb-2.5 group-hover:text-[#D9531E] transition-colors">
                          {program.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-[#4E5853] leading-relaxed">
                          {program.summary}
                        </p>
                      </div>

                      <div className="space-y-4 pt-4 border-t border-[#F1ECE1]">
                        <ul className="space-y-2.5">
                          {program.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#141A17]/90 leading-snug"
                            >
                              <span className="w-5 h-5 rounded-full bg-[#1F6E52]/12 text-[#1F6E52] flex items-center justify-center shrink-0 mt-0.5">
                                <Check aria-hidden="true" className="w-3.5 h-3.5" />
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="pt-1">
                          <a
                            href="#donate"
                            className="inline-flex items-center gap-2 text-sm font-bold text-[#141A17] hover:text-[#D9531E] transition-colors"
                          >
                            <span>Support This Initiative</span>
                            <ArrowRight className="w-4 h-4 text-[#D9531E] transition-transform duration-200 group-hover:translate-x-1" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </Tilt3DCard>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </div>

      <div className="bg-botanical-dark text-white section-pad border-t border-white/10">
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
                <StaggerCard key={point.title} className="h-full min-w-0">
                  <Tilt3DCard maxTilt={4} glowColor="rgba(217, 83, 30, 0.16)" className="h-full">
                    <div className="h-full p-6 sm:p-7 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/12 hover:border-[#D9531E]/45 transition-colors duration-200 flex flex-col">
                      <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/14 text-[#D9531E] flex items-center justify-center mb-5 shrink-0">
                        <Icon aria-hidden="true" className="w-5 h-5" />
                      </div>
                      <h4 className="font-display text-xl font-semibold text-white mb-2.5">
                        {point.title}
                      </h4>
                      <p className="text-sm text-[#FAF7F0]/80 leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </Tilt3DCard>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
