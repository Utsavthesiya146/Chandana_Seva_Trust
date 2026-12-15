import { useState } from 'react';
import { ChevronDown, Quote } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQS, TESTIMONIALS } from '../data/trustData';
import { EDITORIAL_EASE, Reveal, StaggerCard, StaggerGrid } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function TestimonialsFaq() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section id="testimonials" className="relative overflow-hidden">
      <div className="bg-[#F7F4EE] section-pad border-b border-[#111312]/10">
        <div className="site-container">
          <Reveal>
            <SectionHeader
              eyebrow="Community Voices · Akash HC's Initiative"
              title="Reflections from educators, parents, and field volunteers."
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#111312]/12 border-y border-[#111312]/12">
            {TESTIMONIALS.map((item) => (
              <StaggerCard key={item.id} className="min-w-0">
                <figure className="h-full py-8 lg:py-10 lg:px-8 lg:first:pl-0 lg:last:pr-0 flex flex-col justify-between">
                  <div>
                    <Quote aria-hidden="true" className="w-7 h-7 text-[#D94F1E] mb-5" />
                    <blockquote className="font-editorial text-[1.32rem] sm:text-[1.45rem] text-[#111312] leading-[1.52] font-medium">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-7 pt-5 border-t border-[#111312]/10">
                    <p className="font-display text-base font-bold text-[#111312]">{item.author}</p>
                    <p className="text-xs text-[#525754] mt-0.5">{item.role}</p>
                    <p className="font-mono text-[11px] text-[#1B4D3E] font-semibold mt-1.5">
                      {item.context}
                    </p>
                  </figcaption>
                </figure>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </div>

      <div id="faq" className="bg-[#EDE7DC] section-pad border-b border-[#111312]/10">
        <div className="site-container">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-4 min-w-0">
                <div className="flex items-center gap-3 mb-3.5">
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#D94F1E] shrink-0" />
                  <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#1B4D3E]">
                    Frequently Asked Questions
                  </p>
                </div>
                <h3 className="font-display text-3xl sm:text-[2.15rem] font-bold text-[#111312] leading-[1.1] tracking-[-0.02em]">
                  Clear answers on donations, 80G receipts, and volunteering.
                </h3>
                <p className="text-sm sm:text-[15px] text-[#525754] mt-3.5 leading-relaxed">
                  Need additional documentation or want to plan a school sponsorship? Write to us
                  directly below.
                </p>
              </div>

              <div className="lg:col-span-8 min-w-0 bg-white rounded-3xl border border-[#111312]/10 shadow-[0_20px_48px_-24px_rgba(17,19,18,0.16)] divide-y divide-[#EDE7DC] px-6 sm:px-8">
                {FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${faq.id}`}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left group transition-colors min-h-[54px]"
                      >
                        <span
                          className={`font-display text-base sm:text-lg font-bold transition-colors ${
                            isOpen
                              ? 'text-[#D94F1E]'
                              : 'text-[#111312] group-hover:text-[#D94F1E]'
                          }`}
                        >
                          {faq.question}
                        </span>
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? 'bg-[#D94F1E] text-white'
                              : 'bg-[#F7F4EE] text-[#111312] group-hover:bg-[#EDE7DC]'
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
                            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="pb-6 text-sm sm:text-[15px] text-[#525754] leading-[1.75]">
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
