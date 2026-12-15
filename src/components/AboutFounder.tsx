import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TRUST_INFO } from '../data/trustData';
import { Reveal } from './Reveal';

export function AboutFounder() {
  const [founderImgFailed, setFounderImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden py-14 sm:py-16 border-b border-[#E3DDD0] bg-theme-alabaster"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-botanical-grain opacity-50 pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col">
              <div className="flex-1 rounded-2xl overflow-hidden border border-[#D8D0C2] bg-white shadow-[0_20px_44px_-18px_rgba(14,30,20,0.2)] flex flex-col">
                <div className="relative flex-1 min-h-[340px] bg-[#E8EFE5]">
                  {!founderImgFailed ? (
                    <img
                      src={TRUST_INFO.founderPhoto}
                      alt={`${TRUST_INFO.founderName}, ${TRUST_INFO.founderRole} of Chandana Seva Trust`}
                      referrerPolicy="no-referrer"
                      onError={() => setFounderImgFailed(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-8 text-center font-display text-2xl text-[#14532D]">
                      {TRUST_INFO.founderName}
                    </div>
                  )}
                </div>
                <div className="p-5 sm:p-6 bg-[#0B2917] text-white border-t border-[#1D4E2E]">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#FDBA74] font-semibold">
                    Founder &amp; Initiative Lead
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-white mt-1">
                    {TRUST_INFO.founderName}
                  </h3>
                  <p className="text-sm text-white/80 mt-0.5">
                    {TRUST_INFO.founderRole} · {TRUST_INFO.name}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[#14532D] mb-2.5">
                  About Us · {TRUST_INFO.kannadaName}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E1E14] leading-[1.15] tracking-tight mb-5">
                  Rooted in Chikkamagaluru, built on direct community accountability.
                </h2>

                <div className="space-y-4 text-base text-[#3A4B3F] leading-relaxed">
                  <p>
                    Chandana Seva Trust began with a straightforward conviction shared by{' '}
                    <strong className="text-[#0E1E14] font-semibold">
                      {TRUST_INFO.founderName}
                    </strong>{' '}
                    and fellow community members in Chikkamagaluru: meaningful social work happens
                    when support reaches the doorstep of rural schools and families without layers
                    of bureaucracy.
                  </p>
                  <p>
                    Working alongside Government Lower Primary School (GLPS) teachers, SDMC parent
                    committees, and local volunteers, our team identifies urgent, practical
                    needs—warm sweaters before the Malnad rains, fresh school uniforms, study
                    notebooks, and household food kits—and delivers them in person.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#D4DFCE] shadow-[0_8px_22px_-14px_rgba(14,30,20,0.14)]">
                  <h3 className="font-display text-xl font-semibold text-[#14532D] mb-2">
                    Our Vision
                  </h3>
                  <p className="text-sm text-[#45564A] leading-relaxed">
                    A supportive rural community where no child misses school for lack of a warm
                    sweater, uniform, or notebook, and every vulnerable family has reliable care.
                  </p>
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E6D6C7] shadow-[0_8px_22px_-14px_rgba(234,88,12,0.14)]">
                  <h3 className="font-display text-xl font-semibold text-[#EA580C] mb-2">
                    Our Mission
                  </h3>
                  <p className="text-sm text-[#45564A] leading-relaxed">
                    Deliver measurable, transparent grassroots aid across Chikkamagaluru through
                    verified school partnerships, eco-awareness, and accountable donor stewardship.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-theme-forest text-white shadow-sm">
                <div>
                  <p className="font-display text-lg font-semibold">
                    Join an upcoming school distribution drive
                  </p>
                  <p className="text-xs sm:text-sm text-white/80 mt-0.5">
                    Volunteer with our team or sponsor supplies for rural students directly.
                  </p>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#D94A08] hover:from-[#C2410C] hover:to-[#B53606] text-white text-sm font-semibold transition-all whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>Volunteer With Us</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
