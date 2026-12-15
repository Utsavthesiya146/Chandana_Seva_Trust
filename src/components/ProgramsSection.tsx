import { useState } from 'react';
import { ArrowRight, Check, FileCheck2, HeartHandshake, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CORE_PROGRAMS, WHY_TRUST_POINTS } from '../data/trustData';
import { Tilt3DCard } from './Motion3D';
import { EDITORIAL_EASE, Reveal, StaggerCard, StaggerGrid } from './Reveal';
import { SectionHeader } from './SectionHeader';

const TRUST_ICONS = [ShieldCheck, HeartHandshake, FileCheck2] as const;

export function ProgramsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const activeProgram = CORE_PROGRAMS[activeIndex] ?? CORE_PROGRAMS[0];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#EDE7DC] border-b border-[#111312]/10"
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28 min-w-0">
              <Tilt3DCard maxTilt={4.5} glowColor="rgba(217, 79, 30, 0.16)">
                <div className="rounded-3xl p-2 bg-white/85 backdrop-blur-md border border-[#111312]/10 shadow-[0_28px_60px_-24px_rgba(17,19,18,0.24)]">
                  <div className="relative aspect-[4/3] rounded-[1.25rem] overflow-hidden bg-[#111312]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeProgram.title}
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                        className="w-full h-full"
                      >
                        {!failedImages[activeProgram.title] ? (
                          <img
                            src={activeProgram.image}
                            alt={activeProgram.imageAlt}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [activeProgram.title]: true,
                              }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center p-6 text-center font-display text-lg text-white">
                            {activeProgram.title}
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    <div className="absolute inset-x-0 bottom-0 bg-[#111312]/80 backdrop-blur-md border-t border-white/15 p-5">
                      <span className="inline-flex items-center gap-2 mb-1.5">
                        <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#D94F1E]" />
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F7F4EE]/80 font-semibold">
                          {activeProgram.category}
                        </p>
                      </span>
                      <p className="font-display text-lg font-bold text-white leading-snug">
                        {activeProgram.title}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      {CORE_PROGRAMS.map((p, idx) => (
                        <button
                          key={p.title}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`Select ${p.title}`}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            activeIndex === idx
                              ? 'w-7 bg-[#D94F1E]'
                              : 'w-2 bg-[#111312]/20 hover:bg-[#111312]/45'
                          }`}
                        />
                      ))}
                    </div>
                    <a
                      href="#donate"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111312] hover:text-[#D94F1E] transition-colors"
                    >
                      <span>Support This Initiative</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </Tilt3DCard>
            </div>

            <div className="lg:col-span-7 min-w-0 divide-y divide-[#111312]/12 border-y border-[#111312]/12">
              {CORE_PROGRAMS.map((program, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <article
                    key={program.title}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    className={`group py-7 sm:py-9 transition-colors duration-300 ${
                      isActive ? 'lg:pl-6 lg:border-l-2 lg:border-l-[#D94F1E]' : 'lg:pl-6 lg:border-l-2 lg:border-l-transparent'
                    }`}
                  >
                    <div className="lg:hidden relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#111312] mb-5 shadow-md">
                      {!failedImages[program.title] ? (
                        <img
                          src={program.image}
                          alt={program.imageAlt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [program.title]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-6 text-center font-display text-lg text-white">
                          {program.title}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2.5 mb-2.5">
                      <span
                        aria-hidden="true"
                        className={`w-2 h-2 rounded-full transition-colors ${
                          isActive ? 'bg-[#D94F1E]' : 'bg-[#1B4D3E]'
                        }`}
                      />
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] font-semibold text-[#1B4D3E]">
                        {program.category}
                      </p>
                    </div>

                    <h3
                      onClick={() => setActiveIndex(idx)}
                      className="font-display text-2xl sm:text-[1.75rem] font-bold text-[#111312] leading-snug mb-3 group-hover:text-[#D94F1E] transition-colors cursor-pointer"
                    >
                      {program.title}
                    </h3>

                    <p className="text-sm sm:text-[15.5px] text-[#525754] leading-[1.75] mb-5">
                      {program.summary}
                    </p>

                    <ul className="space-y-2 mb-5">
                      {program.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#111312]/90 leading-snug"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#1B4D3E]/12 text-[#1B4D3E] flex items-center justify-center shrink-0 mt-0.5">
                            <Check aria-hidden="true" className="w-3.5 h-3.5" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#donate"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#111312] hover:text-[#D94F1E] transition-colors"
                    >
                      <span>Support This Initiative</span>
                      <ArrowRight className="w-4 h-4 text-[#D94F1E] transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-moss-stage text-[#F7F4EE] section-pad border-t border-white/10">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal className="lg:col-span-5 min-w-0">
              <div className="flex items-center gap-3 mb-3.5">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#D94F1E]" />
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F7F4EE]/75">
                  Why Choose Chandana Seva Trust
                </p>
              </div>
              <h3 className="font-display text-3xl sm:text-[2.5rem] font-bold text-white leading-[1.08] tracking-[-0.02em]">
                Verifiable stewardship at every step.
              </h3>
            </Reveal>

            <StaggerGrid className="lg:col-span-7 min-w-0 divide-y divide-white/14 border-y border-white/14">
              {WHY_TRUST_POINTS.map((point, index) => {
                const Icon = TRUST_ICONS[index % TRUST_ICONS.length];
                return (
                  <StaggerCard key={point.title} className="min-w-0">
                    <div className="group py-7 flex items-start gap-5 hover:bg-white/[0.04] px-3 sm:px-5 -mx-3 sm:-mx-5 rounded-2xl transition-colors duration-300">
                      <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 text-[#F7F4EE] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#D94F1E] group-hover:border-[#D94F1E] transition-colors duration-300">
                        <Icon aria-hidden="true" className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-display text-xl sm:text-2xl font-bold text-white mb-2">
                          {point.title}
                        </h4>
                        <p className="text-sm sm:text-[15px] text-[#F7F4EE]/80 leading-relaxed">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  </StaggerCard>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </div>
    </section>
  );
}
