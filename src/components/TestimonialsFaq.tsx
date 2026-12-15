import { useState } from 'react';
import { ChevronDown, Quote } from 'lucide-react';
import { FAQS, TESTIMONIALS } from '../data/trustData';

export function TestimonialsFaq() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-14 sm:py-16 border-b border-[#D5E1CF] bg-theme-sage"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-botanical-grain opacity-40 pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-9 sm:mb-10">
          <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[#14532D] mb-2.5">
            Community Voices · Akash HC&apos;s Initiative
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E1E14] leading-[1.15] tracking-tight">
            Reflections from educators, parents, and field volunteers.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 sm:mb-14 items-stretch">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="p-6 rounded-2xl bg-white border border-[#D4DFCE] shadow-[0_12px_28px_-18px_rgba(14,30,20,0.16)] hover:shadow-[0_18px_36px_-16px_rgba(14,30,20,0.22)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <Quote aria-hidden="true" className="w-6 h-6 text-[#EA580C]/70 mb-3" />
                <blockquote className="text-sm sm:text-[15px] text-[#0E1E14] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-5 pt-4 border-t border-[#E6EFE2]">
                <p className="text-sm font-bold text-[#14532D]">{item.author}</p>
                <p className="text-xs text-[#45564A] mt-0.5">{item.role}</p>
                <p className="text-xs text-[#EA580C] font-medium mt-1">{item.context}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div id="faq" className="pt-10 border-t border-[#CBD9C4] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[#EA580C] mb-2.5">
              Frequently Asked Questions
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1E14] leading-tight">
              Clear answers on donations, 80G receipts, and volunteering.
            </h3>
            <p className="text-sm text-[#45564A] mt-3 leading-relaxed">
              Need additional documentation or want to plan a school sponsorship? Write to us
              directly below.
            </p>
          </div>

          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#D4DFCE] shadow-[0_12px_28px_-18px_rgba(14,30,20,0.14)] divide-y divide-[#E6EFE2] px-6 sm:px-8">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left hover:text-[#14532D] transition-colors min-h-[48px]"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[#0E1E14]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#45564A] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#EA580C]' : ''
                      }`}
                    />
                  </button>
                  <div
                    id={`faq-panel-${faq.id}`}
                    className={`overflow-hidden transition-all duration-200 ${
                      isOpen ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-sm sm:text-[15px] text-[#45564A] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
