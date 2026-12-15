import { useState } from 'react';
import { ArrowRight, Compass, Target } from 'lucide-react';
import { TRUST_INFO } from '../data/trustData';
import { ImageReveal, Magnetic, Reveal } from './Reveal';

export function AboutFounder() {
  const [founderImgFailed, setFounderImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden py-18 sm:py-24 lg:py-28 border-b border-[#092F25]/10 bg-luxury-ivory"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="max-w-4xl mb-12 sm:mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="h-px w-8 bg-[#D6B56D]" />
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#145B43]">
                About Us · {TRUST_INFO.kannadaName}
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-[2.75rem] lg:text-[3.2rem] font-semibold text-[#092F25] leading-[1.1] tracking-[-0.02em]">
              Rooted in Chikkamagaluru, built on direct community accountability.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <ImageReveal>
              <div className="group relative rounded-3xl overflow-hidden bg-[#F0EBDD] shadow-[0_28px_64px_-24px_rgba(6,30,25,0.28)]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  {!founderImgFailed ? (
                    <img
                      src={TRUST_INFO.founderPhoto}
                      alt={`${TRUST_INFO.founderName}, ${TRUST_INFO.founderRole} of Chandana Seva Trust`}
                      referrerPolicy="no-referrer"
                      onError={() => setFounderImgFailed(true)}
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-8 text-center font-display text-2xl text-[#092F25]">
                      {TRUST_INFO.founderName}
                    </div>
                  )}
                </div>
              </div>
            </ImageReveal>

            <Reveal delayMs={120}>
              <div className="relative z-10 -mt-12 ml-4 sm:ml-8 mr-2 sm:mr-0 p-6 sm:p-7 rounded-2xl bg-[#061E19] text-white shadow-[0_24px_48px_-16px_rgba(6,30,25,0.55)]">
                <div className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-px w-5 bg-[#D6B56D]" />
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#D6B56D] font-semibold">
                    Founder &amp; Initiative Lead
                  </p>
                </div>
                <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-white mt-1.5">
                  {TRUST_INFO.founderName}
                </h3>
                <p className="text-sm text-[#FAF8F1]/78 mt-1">
                  {TRUST_INFO.founderRole} · {TRUST_INFO.name}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-10 lg:pt-2">
            <Reveal delayMs={80}>
              <div className="space-y-6 text-base sm:text-[1.09rem] text-[#092F25]/82 leading-[1.82]">
                <p className="first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:text-[#092F25] first-letter:float-left first-letter:mr-3 first-letter:leading-[0.88] first-letter:pt-1">
                  Chandana Seva Trust began with a straightforward conviction shared by{' '}
                  <strong className="text-[#092F25] font-semibold">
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
            </Reveal>

            <Reveal delayMs={140}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#092F25]/10">
                <div className="group pt-5 border-t-2 border-[#145B43]">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-9 h-9 rounded-full bg-[#F0EBDD] text-[#145B43] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <Compass aria-hidden="true" className="w-4 h-4" />
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[#092F25]">
                      Our Vision
                    </h3>
                  </div>
                  <p className="text-sm sm:text-[15px] text-[#092F25]/76 leading-[1.75]">
                    A supportive rural community where no child misses school for lack of a warm
                    sweater, uniform, or notebook, and every vulnerable family has reliable care.
                  </p>
                </div>

                <div className="group pt-5 border-t-2 border-[#D6B56D]">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-9 h-9 rounded-full bg-[#F0EBDD] text-[#8A6B29] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <Target aria-hidden="true" className="w-4 h-4" />
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[#092F25]">
                      Our Mission
                    </h3>
                  </div>
                  <p className="text-sm sm:text-[15px] text-[#092F25]/76 leading-[1.75]">
                    Deliver measurable, transparent grassroots aid across Chikkamagaluru through
                    verified school partnerships, eco-awareness, and accountable donor stewardship.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={200}>
              <div className="flex flex-wrap items-center justify-between gap-6 p-7 sm:p-8 rounded-3xl bg-luxury-dark text-white shadow-[0_24px_56px_-22px_rgba(6,30,25,0.55)]">
                <div className="max-w-md">
                  <p className="font-display text-xl sm:text-2xl font-semibold text-white">
                    Join an upcoming school distribution drive
                  </p>
                  <p className="text-sm text-[#FAF8F1]/78 mt-1.5 leading-relaxed">
                    Volunteer with our team or sponsor supplies for rural students directly.
                  </p>
                </div>
                <Magnetic strength={0.18}>
                  <a
                    href="#contact"
                    className="btn-shimmer group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#D6B56D] hover:bg-[#E4C98A] text-[#061E19] text-sm font-bold transition-all duration-200 whitespace-nowrap shrink-0 min-h-[46px]"
                  >
                    <span>Volunteer With Us</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </Magnetic>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
