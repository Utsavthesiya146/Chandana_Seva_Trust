import { useState } from 'react';
import { ArrowRight, Compass, Target } from 'lucide-react';
import { TRUST_INFO } from '../data/trustData';
import { Magnetic, Tilt3DCard } from './Motion3D';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function AboutFounder() {
  const [founderImgFailed, setFounderImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden section-pad border-b border-[#092F25]/10 bg-luxury-ivory"
    >
      <div className="site-container">
        <Reveal>
          <SectionHeader
            eyebrow={`About Us · ${TRUST_INFO.kannadaName}`}
            title="Rooted in Chikkamagaluru, built on direct community accountability."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 min-w-0 flex flex-col">
              <Tilt3DCard maxTilt={4} glowColor="rgba(214, 181, 109, 0.16)" className="h-full">
                <div className="group h-full rounded-3xl p-2 bg-white/80 backdrop-blur-md border border-[#092F25]/10 shadow-[0_24px_54px_-22px_rgba(6,30,25,0.25)] flex flex-col">
                  <div className="flex-1 rounded-[1.25rem] overflow-hidden bg-[#061E19] flex flex-col">
                    <div className="relative flex-1 min-h-[340px] sm:min-h-[380px] bg-[#F0EBDD] overflow-hidden">
                      {!founderImgFailed ? (
                        <img
                          src={TRUST_INFO.founderPhoto}
                          alt={`${TRUST_INFO.founderName}, ${TRUST_INFO.founderRole} of Chandana Seva Trust`}
                          referrerPolicy="no-referrer"
                          onError={() => setFounderImgFailed(true)}
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-8 text-center font-display text-2xl text-[#092F25]">
                          {TRUST_INFO.founderName}
                        </div>
                      )}
                    </div>

                    <div className="p-6 sm:p-7 bg-[#061E19] text-white border-t border-white/12">
                      <div className="flex items-center gap-2.5">
                        <span aria-hidden="true" className="h-[1.5px] w-5 bg-[#D6B56D]" />
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#D6B56D] font-semibold">
                          Founder &amp; Initiative Lead
                        </p>
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-white mt-1.5">
                        {TRUST_INFO.founderName}
                      </h3>
                      <p className="text-sm text-[#FAF8F1]/80 mt-0.5">
                        {TRUST_INFO.founderRole} · {TRUST_INFO.name}
                      </p>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </div>

            <div className="lg:col-span-7 min-w-0 flex flex-col justify-between gap-6">
              <div className="space-y-4 text-[15.5px] sm:text-base text-[#092F25]/84 leading-[1.76]">
                <p>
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
                <Tilt3DCard maxTilt={4} glowColor="rgba(20, 91, 67, 0.14)" className="h-full">
                  <div className="glass-surface-light h-full p-6 rounded-2xl flex flex-col hover:border-[#145B43]/30 transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="w-9 h-9 rounded-xl bg-[#F0EBDD] text-[#145B43] flex items-center justify-center shrink-0">
                        <Compass aria-hidden="true" className="w-4 h-4" />
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[#092F25]">
                        Our Vision
                      </h3>
                    </div>
                    <p className="text-sm text-[#092F25]/76 leading-relaxed">
                      A supportive rural community where no child misses school for lack of a warm
                      sweater, uniform, or notebook, and every vulnerable family has reliable care.
                    </p>
                  </div>
                </Tilt3DCard>

                <Tilt3DCard maxTilt={4} glowColor="rgba(214, 181, 109, 0.18)" className="h-full">
                  <div className="glass-surface-light h-full p-6 rounded-2xl flex flex-col hover:border-[#D6B56D]/50 transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="w-9 h-9 rounded-xl bg-[#F0EBDD] text-[#8A6B29] flex items-center justify-center shrink-0">
                        <Target aria-hidden="true" className="w-4 h-4" />
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[#092F25]">
                        Our Mission
                      </h3>
                    </div>
                    <p className="text-sm text-[#092F25]/76 leading-relaxed">
                      Deliver measurable, transparent grassroots aid across Chikkamagaluru through
                      verified school partnerships, eco-awareness, and accountable donor stewardship.
                    </p>
                  </div>
                </Tilt3DCard>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 p-6 sm:p-7 rounded-2xl bg-luxury-dark text-white border border-white/12 shadow-[0_22px_48px_-20px_rgba(6,30,25,0.5)]">
                <div>
                  <p className="font-display text-lg sm:text-xl font-semibold text-white">
                    Join an upcoming school distribution drive
                  </p>
                  <p className="text-xs sm:text-sm text-[#FAF8F1]/80 mt-1">
                    Volunteer with our team or sponsor supplies for rural students directly.
                  </p>
                </div>
                <Magnetic strength={0.16}>
                  <a
                    href="#contact"
                    className="btn-shimmer group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#D6B56D] hover:bg-[#E4C98A] text-[#061E19] text-sm font-bold active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    <span>Volunteer With Us</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
