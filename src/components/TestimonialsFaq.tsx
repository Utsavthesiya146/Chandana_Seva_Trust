import { useState } from 'react';
import { ChevronDown, Quote } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQS, TESTIMONIALS } from '../data/trustData';
import { EDITORIAL_EASE, Reveal, StaggerCard, StaggerGrid } from './Reveal';

export function TestimonialsFaq() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section id="testimonials" className="relative overflow-hidden">
      <div className="bg-luxury-dark text-white py-18 sm:py-24 lg:py-26">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="max-w-2xl mb-12 sm:mb-14">
              <div className="flex items-center gap-3 mb-4">
                <span aria-hidden="true" className="h-px w-8 bg-[#D6B56D]" />
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D6B56D]">
                  Community Voices · Akash HC&apos;s Initiative
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-[2.75rem] font-semibold text-white leading-[1.1] tracking-[-0.02em]">
                Reflections from educators, parents, and field volunteers.
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/12 border-t border-white/12">
            {TESTIMONIALS.map((item) => (
              <StaggerCard key={item.id}>
                <figure className="h-full py-8 lg:py-10 lg:px-8 lg:first:pl-0 lg:last:pr-0 flex flex-col justify-between">
                  <div>
                    <Quote aria-hidden="true" className="w-7 h-7 text-[#D6B56D]/85 mb-5" />
                    <blockquote className="font-display text-lg sm:text-[1.22rem] text-[#FAF8F1]/92 leading-[1.68] font-normal">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-7 pt-5 border-t border-white/10">
                    <p className="text-sm font-bold text-white">{item.author}</p>
                    <p className="text-xs text-[#FAF8F1]/68 mt-0.5">{item.role}</p>
                    <p className="text-xs text-[#D6B56D] font-medium mt-1.5">{item.context}</p>
                  </figcaption>
                </figure>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </div>

      <div id="faq" className="bg-luxury-ivory py-18 sm:py-24 lg:py-26 border-b border-[#092F25]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <div className="flex items-center gap-3 mb-4">
                  <span aria-hidden="true" className="h-px w-8 bg-[#D6B56D]" />
                  <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8A6B29]">
                    Frequently Asked Questions
                  </p>
                </div>
                <h3 className="font-display text-3xl sm:text-[2.2rem] font-semibold text-[#092F25] leading-[1.14]">
                  Clear answers on donations, 80G receipts, and volunteering.
                </h3>
                <p className="text-sm sm:text-[15px] text-[#092F25]/74 mt-4 leading-relaxed">
                  Need additional documentation or want to plan a school sponsorship? Write to us
                  directly below.
                </p>
              </div>

              <div className="lg:col-span-8 bg-white rounded-3xl shadow-[0_22px_52px_-26px_rgba(6,30,25,0.18)] divide-y divide-[#F0EBDD] px-6 sm:px-9">
                {FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${faq.id}`}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="w-full py-6 flex items-center justify-between gap-4 text-left group transition-colors min-h-[56px]"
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
                          className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? 'bg-[#092F25] text-[#D6B56D]'
                              : 'bg-[#FAF8F1] text-[#092F25] group-hover:bg-[#F0EBDD]'
                          }`}
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-300 ${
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
                            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="pb-6 text-sm sm:text-[15px] text-[#092F25]/76 leading-[1.78]">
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
