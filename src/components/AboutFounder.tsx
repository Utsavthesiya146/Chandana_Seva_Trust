import { useState } from 'react';
import { ArrowRight, Compass, Target } from 'lucide-react';
import { TRUST_INFO } from '../data/trustData';
import { Reveal } from './Reveal';

export function AboutFounder() {
  const [founderImgFailed, setFounderImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden py-16 sm:py-22 border-b border-[#123D32]/10 bg-theme-ivory"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-editorial-grain opacity-55 pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 flex flex-col">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-3 -left-3 w-24 h-24 rounded-tl-3xl border-t-2 border-l-2 border-[#C6A15B]/60 pointer-events-none"
                />
                <div className="group relative flex-1 rounded-3xl overflow-hidden border border-[#123D32]/12 bg-white shadow-[0_24px_54px_-22px_rgba(18,61,50,0.24)] flex flex-col">
                  <div className="relative flex-1 min-h-[360px] bg-[#F2EDE2] overflow-hidden">
                    {!founderImgFailed ? (
                      <img
                        src={TRUST_INFO.founderPhoto}
                        alt={`${TRUST_INFO.founderName}, ${TRUST_INFO.founderRole} of Chandana Seva Trust`}
                        referrerPolicy="no-referrer"
                        onError={() => setFounderImgFailed(true)}
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-8 text-center font-display text-2xl text-[#123D32]">
                        {TRUST_INFO.founderName}
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#123D32]/40 to-transparent pointer-events-none"
                    />
                  </div>
                  <div className="p-6 sm:p-7 bg-[#123D32] text-white border-t border-[#C6A15B]/35">
                    <div className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-px w-5 bg-[#C6A15B]" />
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#DFC07C] font-semibold">
                        Founder &amp; Initiative Lead
                      </p>
                    </div>
                    <h3 className="font-display text-2xl sm:text-[1.65rem] font-semibold text-white mt-1.5">
                      {TRUST_INFO.founderName}
                    </h3>
                    <p className="text-sm text-[#FAF8F2]/80 mt-1">
                      {TRUST_INFO.founderRole} · {TRUST_INFO.name}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-7">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span aria-hidden="true" className="h-px w-6 bg-[#C6A15B]" />
                  <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#176B50]">
                    About Us · {TRUST_INFO.kannadaName}
                  </p>
                </div>

                <h2 className="font-display text-3xl sm:text-[2.45rem] font-semibold text-[#202722] leading-[1.14] tracking-tight mb-6">
                  Rooted in Chikkamagaluru, built on direct community accountability.
                </h2>

                <div className="space-y-4 text-base text-[#4E5952] leading-[1.75] pl-4 sm:pl-5 border-l-2 border-[#C6A15B]/55">
                  <p>
                    Chandana Seva Trust began with a straightforward conviction shared by{' '}
                    <strong className="text-[#123D32] font-semibold">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="group relative p-6 rounded-2xl bg-white border border-[#123D32]/12 shadow-[0_14px_32px_-20px_rgba(18,61,50,0.18)] hover:border-[#176B50]/45 hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#123D32] to-[#176B50]"
                  />
                  <div className="w-10 h-10 rounded-xl bg-[#F2EDE2] text-[#176B50] flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105">
                    <Compass aria-hidden="true" className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#123D32] mb-2">
                    Our Vision
                  </h3>
                  <p className="text-sm text-[#4E5952] leading-relaxed">
                    A supportive rural community where no child misses school for lack of a warm
                    sweater, uniform, or notebook, and every vulnerable family has reliable care.
                  </p>
                </div>

                <div className="group relative p-6 rounded-2xl bg-white border border-[#C6A15B]/30 shadow-[0_14px_32px_-20px_rgba(18,61,50,0.18)] hover:border-[#C6A15B]/75 hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#C6A15B] to-[#DFC07C]"
                  />
                  <div className="w-10 h-10 rounded-xl bg-[#F2EDE2] text-[#8C6A2B] flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105">
                    <Target aria-hidden="true" className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#123D32] mb-2">
                    Our Mission
                  </h3>
                  <p className="text-sm text-[#4E5952] leading-relaxed">
                    Deliver measurable, transparent grassroots aid across Chikkamagaluru through
                    verified school partnerships, eco-awareness, and accountable donor stewardship.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 p-6 sm:p-7 rounded-2xl bg-theme-forest text-white border border-[#C6A15B]/30 shadow-[0_20px_44px_-22px_rgba(18,61,50,0.55)]">
                <div>
                  <p className="font-display text-lg sm:text-xl font-semibold text-white">
                    Join an upcoming school distribution drive
                  </p>
                  <p className="text-xs sm:text-sm text-[#FAF8F2]/80 mt-1">
                    Volunteer with our team or sponsor supplies for rural students directly.
                  </p>
                </div>
                <a
                  href="#contact"
                  className="btn-shimmer group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#C6A15B] to-[#DFC07C] hover:from-[#B7914A] hover:to-[#C6A15B] text-[#123D32] text-sm font-bold transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px] shadow-sm"
                >
                  <span>Volunteer With Us</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
