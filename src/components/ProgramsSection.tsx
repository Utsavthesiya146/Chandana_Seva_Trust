import { useState } from 'react';
import { ArrowRight, Check, FileCheck2, HeartHandshake, ShieldCheck } from 'lucide-react';
import { CORE_PROGRAMS, ProgramItem, WHY_TRUST_POINTS } from '../data/trustData';
import { ImageReveal, Reveal, StaggerCard, StaggerGrid } from './Reveal';

const TRUST_ICONS = [ShieldCheck, HeartHandshake, FileCheck2] as const;

function ProgramImage({
  program,
  failed,
  onError,
  aspectClass,
}: {
  program: ProgramItem;
  failed: boolean;
  onError: () => void;
  aspectClass: string;
}) {
  return (
    <ImageReveal className="h-full">
      <div className={`relative w-full h-full ${aspectClass} bg-[#F0EBDD] overflow-hidden`}>
        {!failed ? (
          <img
            src={program.image}
            alt={program.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={onError}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-6 text-center font-display text-lg text-[#092F25]">
            {program.title}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#061E19]/75 via-[#061E19]/15 to-transparent pointer-events-none" />
        <div className="absolute bottom-5 left-5 sm:bottom-6 sm:left-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#061E19]/80 backdrop-blur-md">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#D6B56D]" />
            <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#D6B56D]">
              {program.category}
            </p>
          </span>
        </div>
      </div>
    </ImageReveal>
  );
}

function ProgramBody({ program }: { program: ProgramItem }) {
  return (
    <div className="flex-1 flex flex-col justify-between gap-6">
      <div>
        <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[#092F25] leading-[1.2] mb-3.5 group-hover:text-[#145B43] transition-colors">
          {program.title}
        </h3>
        <p className="text-sm sm:text-[15.5px] text-[#092F25]/76 leading-[1.78]">
          {program.summary}
        </p>
      </div>

      <div className="space-y-5 pt-5 border-t border-[#092F25]/10">
        <ul className="space-y-2.5">
          {program.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm text-[#092F25]/90 leading-snug"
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
            className="inline-flex items-center gap-2.5 text-sm font-bold text-[#092F25] hover:text-[#145B43] transition-colors"
          >
            <span>Support This Initiative</span>
            <ArrowRight className="w-4 h-4 text-[#8A6B29] transition-transform duration-300 group-hover:translate-x-1.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function ProgramsSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [firstProgram, secondProgram, thirdProgram, fourthProgram] = CORE_PROGRAMS;

  const markFailed = (title: string) =>
    setFailedImages((prev) => ({ ...prev, [title]: true }));

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-luxury-cream border-b border-[#092F25]/10"
    >
      <div className="relative py-18 sm:py-24 lg:py-28">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <span aria-hidden="true" className="h-px w-8 bg-[#D6B56D]" />
                  <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#145B43]">
                    Our Services &amp; Initiatives
                  </p>
                </div>
                <h2 className="font-display text-3xl sm:text-[2.75rem] lg:text-[3rem] font-semibold text-[#092F25] leading-[1.1] tracking-[-0.02em]">
                  Focused grassroots programs serving students and households.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#092F25]/74 max-w-md leading-relaxed lg:pb-1">
                Every initiative is planned directly with rural school educators and village elders
                so contributions translate into essentials used daily.
              </p>
            </div>
          </Reveal>

          <div className="space-y-8 sm:space-y-10">
            {firstProgram && (
              <Reveal>
                <article className="group rounded-[2rem] overflow-hidden bg-white shadow-[0_24px_56px_-26px_rgba(6,30,25,0.2)] hover:shadow-[0_32px_68px_-24px_rgba(6,30,25,0.26)] transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-7 overflow-hidden">
                    <ProgramImage
                      program={firstProgram}
                      failed={Boolean(failedImages[firstProgram.title])}
                      onError={() => markFailed(firstProgram.title)}
                      aspectClass="aspect-[4/3] lg:aspect-auto lg:min-h-[400px]"
                    />
                  </div>
                  <div className="lg:col-span-5 p-7 sm:p-9 lg:p-10 flex flex-col">
                    <ProgramBody program={firstProgram} />
                  </div>
                </article>
              </Reveal>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {secondProgram && (
                <Reveal className="lg:col-span-7">
                  <article className="group rounded-[2rem] overflow-hidden bg-white shadow-[0_24px_56px_-26px_rgba(6,30,25,0.2)] hover:shadow-[0_32px_68px_-24px_rgba(6,30,25,0.26)] hover:-translate-y-1 transition-all duration-300 flex flex-col">
                    <ProgramImage
                      program={secondProgram}
                      failed={Boolean(failedImages[secondProgram.title])}
                      onError={() => markFailed(secondProgram.title)}
                      aspectClass="aspect-[4/3] sm:aspect-[16/10]"
                    />
                    <div className="p-7 sm:p-9 flex-1 flex flex-col">
                      <ProgramBody program={secondProgram} />
                    </div>
                  </article>
                </Reveal>
              )}

              {thirdProgram && (
                <Reveal delayMs={100} className="lg:col-span-5 lg:mt-14">
                  <article className="group rounded-[2rem] overflow-hidden bg-white shadow-[0_24px_56px_-26px_rgba(6,30,25,0.2)] hover:shadow-[0_32px_68px_-24px_rgba(6,30,25,0.26)] hover:-translate-y-1 transition-all duration-300 flex flex-col">
                    <ProgramImage
                      program={thirdProgram}
                      failed={Boolean(failedImages[thirdProgram.title])}
                      onError={() => markFailed(thirdProgram.title)}
                      aspectClass="aspect-[4/3]"
                    />
                    <div className="p-7 sm:p-8 flex-1 flex flex-col">
                      <ProgramBody program={thirdProgram} />
                    </div>
                  </article>
                </Reveal>
              )}
            </div>

            {fourthProgram && (
              <Reveal>
                <article className="group rounded-[2rem] overflow-hidden bg-white shadow-[0_24px_56px_-26px_rgba(6,30,25,0.2)] hover:shadow-[0_32px_68px_-24px_rgba(6,30,25,0.26)] transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-7 lg:order-2 overflow-hidden">
                    <ProgramImage
                      program={fourthProgram}
                      failed={Boolean(failedImages[fourthProgram.title])}
                      onError={() => markFailed(fourthProgram.title)}
                      aspectClass="aspect-[4/3] lg:aspect-auto lg:min-h-[400px]"
                    />
                  </div>
                  <div className="lg:col-span-5 lg:order-1 p-7 sm:p-9 lg:p-10 flex flex-col">
                    <ProgramBody program={fourthProgram} />
                  </div>
                </article>
              </Reveal>
            )}
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden bg-luxury-dark text-white py-18 sm:py-24">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="flex items-center gap-3 mb-4">
                <span aria-hidden="true" className="h-px w-8 bg-[#D6B56D]" />
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D6B56D]">
                  Why Choose Chandana Seva Trust
                </p>
              </div>
              <h3 className="font-display text-3xl sm:text-[2.4rem] font-semibold text-white leading-[1.12]">
                Verifiable stewardship at every step.
              </h3>
            </Reveal>

            <StaggerGrid className="lg:col-span-7 divide-y divide-white/12 border-t border-b border-white/12">
              {WHY_TRUST_POINTS.map((point, index) => {
                const Icon = TRUST_ICONS[index % TRUST_ICONS.length];
                return (
                  <StaggerCard key={point.title}>
                    <div className="group py-7 sm:py-8 flex items-start gap-5 sm:gap-6 hover:bg-white/[0.03] px-3 sm:px-5 -mx-3 sm:-mx-5 rounded-2xl transition-colors duration-300">
                      <div className="w-12 h-12 rounded-2xl bg-[#145B43]/35 text-[#D6B56D] flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-105">
                        <Icon aria-hidden="true" className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-display text-xl sm:text-2xl font-semibold text-white mb-2">
                          {point.title}
                        </h4>
                        <p className="text-sm sm:text-[15.5px] text-[#FAF8F1]/78 leading-relaxed">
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
