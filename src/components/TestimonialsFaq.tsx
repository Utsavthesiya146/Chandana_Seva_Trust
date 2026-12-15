import { useState } from 'react';
import { ChevronDown, Quote } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQS, TESTIMONIALS } from '../data/trustData';
import { Tilt3DCard } from './Motion3D';
import { EDITORIAL_EASE, Reveal, StaggerCard, StaggerGrid } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function TestimonialsFaq() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section id="testimonials" className="relative overflow-hidden">
      <div className="bg-luxury-dark text-white section-pad">
        <div className="site-container">
          <Reveal>
            <SectionHeader
              theme="dark"
              eyebrow="Community Voices · Akash HC's Initiative"
              title="Reflections from educators, parents, and field volunteers."
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {TESTIMONIALS.map((item) => (
              <StaggerCard key={item.id} className="h-full min-w-0">
                <Tilt3DCard maxTilt={4.5} glowColor="rgba(214, 181, 109, 0.18)" className="h-full">
                  <figure className="glass-surface-dark h-full p-6 sm:p-7 rounded-2xl hover:border-[#D6B56D]/40 transition-colors duration-300 flex flex-col justify-between">
                    <div>
                      <Quote aria-hidden="true" className="w-6 h-6 text-[#D6B56D] mb-4" />
                      <blockquote className="text-sm sm:text-[15px] text-[#FAF8F1]/90 leading-relaxed">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    </div>
                    <figcaption className="mt-6 pt-4 border-t border-white/10">
                      <p className="font-display text-base font-bold text-white">{item.author}</p>
                      <p className="text-xs text-[#FAF8F1]/70 mt-0.5">{item.role}</p>
                      <p className="text-xs text-[#D6B56D] font-medium mt-1">{item.context}</p>
                    </figcaption>
                  </figure>
                </Tilt3DCard>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </div>

      <div id="faq" className="bg-luxury-ivory section-pad border-b border-[#092F25]/10">
        <div className="site-container">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-4 min-w-0">
                <div className="flex items-center gap-3 mb-3">
                  <span aria-hidden="true" className="h-[1.5px] w-7 bg-[#D6B56D] shrink-0" />
                  <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#8A6B29]">
                    Frequently Asked Questions
                  </p>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#092F25] leading-tight">
                  Clear answers on donations, 80G receipts, and volunteering.
                </h3>
                <p className="text-sm text-[#092F25]/74 mt-3 leading-relaxed">
                  Need additional documentation or want to plan a school sponsorship? Write to us
                  directly below.
                </p>
              </div>

              <div className="lg:col-span-8 min-w-0 glass-surface-light rounded-2xl divide-y divide-[#F0EBDD] px-6 sm:px-8">
                {FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${faq.id}`}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="w-full py-5 flex items-center justify-between gap-4 text-left group transition-colors min-h-[52px]"
                      >
                        <span
                          className={`font-display text-base sm:text-lg font-semibold transition-colors ${
                            isOpen
                              ? 'text-[#145B43]'
                              : 'text-[#092F25] group-hover:text-[#145B43]'
                          }`}
                        >
                          {faq.question}
                        </span>
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? 'bg-[#092F25] text-[#D6B56D]'
                              : 'bg-[#FAF8F1] text-[#092F25] group-hover:bg-[#F0EBDD]'
                          }`}
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`faq-panel-${faq.id}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="pb-5 text-sm sm:text-[15px] text-[#092F25]/76 leading-relaxed">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
