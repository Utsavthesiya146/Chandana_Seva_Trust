import { useState } from 'react';
import { ChevronDown, Quote } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQS, TESTIMONIALS } from '../data/trustData';
import { EDITORIAL_EASE, Reveal, StaggerCard, StaggerGrid } from './Reveal';

export function TestimonialsFaq() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-16 sm:py-22 border-b border-[#123D32]/10 bg-theme-ivory"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-editorial-grain opacity-50 pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-11">
            <div className="flex items-center gap-2.5 mb-3">
              <span aria-hidden="true" className="h-px w-6 bg-[#C6A15B]" />
              <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#176B50]">
                Community Voices · Akash HC&apos;s Initiative
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-[2.5rem] font-semibold text-[#202722] leading-[1.14] tracking-tight">
              Reflections from educators, parents, and field volunteers.
            </h2>
          </div>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 mb-16 items-stretch">
          {TESTIMONIALS.map((item) => (
            <StaggerCard key={item.id} className="h-full">
              <figure className="relative h-full p-7 rounded-3xl bg-white border border-[#123D32]/10 shadow-[0_18px_42px_-24px_rgba(18,61,50,0.2)] hover:shadow-[0_24px_50px_-20px_rgba(18,61,50,0.26)] hover:border-[#C6A15B]/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#123D32] via-[#C6A15B] to-[#176B50]"
                />
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#F2EDE2] flex items-center justify-center mb-5">
                    <Quote aria-hidden="true" className="w-5 h-5 text-[#8C6A2B]" />
                  </div>
                  <blockquote className="text-sm sm:text-[15.5px] text-[#202722] leading-[1.75]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-6 pt-5 border-t border-[#F2EDE2]">
                  <p className="font-display text-base font-bold text-[#123D32]">{item.author}</p>
                  <p className="text-xs text-[#4E5952] mt-0.5">{item.role}</p>
                  <p className="text-xs text-[#8C6A2B] font-semibold mt-1.5">{item.context}</p>
                </figcaption>
              </figure>
            </StaggerCard>
          ))}
        </StaggerGrid>

        <Reveal>
          <div
            id="faq"
            className="pt-14 border-t border-[#123D32]/12 grid grid-cols-1 lg:grid-cols-12 gap-9 items-start"
          >
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="flex items-center gap-2.5 mb-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#C6A15B]" />
                <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#8C6A2B]">
                  Frequently Asked Questions
                </p>
              </div>
              <h3 className="font-display text-2xl sm:text-[2rem] font-semibold text-[#202722] leading-[1.18]">
                Clear answers on donations, 80G receipts, and volunteering.
              </h3>
              <p className="text-sm sm:text-[15px] text-[#4E5952] mt-3.5 leading-relaxed">
                Need additional documentation or want to plan a school sponsorship? Write to us
                directly below.
              </p>
            </div>

            <div className="lg:col-span-8 bg-white rounded-3xl border border-[#123D32]/12 shadow-[0_18px_42px_-24px_rgba(18,61,50,0.18)] divide-y divide-[#F2EDE2] px-6 sm:px-8">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left group transition-colors min-h-[52px]"
                    >
                      <span
                        className={`font-display text-base sm:text-lg font-semibold transition-colors ${
                          isOpen
                            ? 'text-[#123D32]'
                            : 'text-[#202722] group-hover:text-[#176B50]'
                        }`}
                      >
                        {faq.question}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#123D32] text-[#DFC07C]'
                            : 'bg-[#F2EDE2] text-[#4E5952] group-hover:bg-[#123D32]/10'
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
                          <p className="pb-6 text-sm sm:text-[15px] text-[#4E5952] leading-[1.75]">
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
    </section>
  );
}
