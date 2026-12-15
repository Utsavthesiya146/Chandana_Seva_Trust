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
      className="relative overflow-hidden section-pad border-b border-[#141A17]/10 bg-[#FAF7F0]"
    >
      <div className="site-container">
        <Reveal>
          <SectionHeader
            eyebrow={`About Us · ${TRUST_INFO.kannadaName}`}
            title="Rooted in Chikkamagaluru, built on direct community accountability."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 min-w-0">
              <Tilt3DCard maxTilt={4} glowColor="rgba(217, 83, 30, 0.14)">
                <div className="group rounded-3xl overflow-hidden bg-[#0D1F18] border border-[#141A17]/10 shadow-[0_24px_56px_-22px_rgba(13,31,24,0.28)]">
                  <div className="relative aspect-[4/5] bg-[#F1ECE1] overflow-hidden">
                    {!founderImgFailed ? (
                      <img
                        src={TRUST_INFO.founderPhoto}
                        alt={`${TRUST_INFO.founderName}, ${TRUST_INFO.founderRole} of Chandana Seva Trust`}
                        referrerPolicy="no-referrer"
                        onError={() => setFounderImgFailed(true)}
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-8 text-center font-display text-2xl text-[#141A17]">
                        {TRUST_INFO.founderName}
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-7 bg-[#0D1F18] text-white border-t border-white/10">
                    <div className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#D9531E]" />
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FAF7F0]/72 font-semibold">
                        Founder &amp; Initiative Lead
                      </p>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-white mt-1.5">
                      {TRUST_INFO.founderName}
                    </h3>
                    <p className="text-sm text-[#FAF7F0]/75 mt-0.5">
                      {TRUST_INFO.founderRole} · {TRUST_INFO.name}
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            </div>

            <div className="lg:col-span-7 min-w-0 flex flex-col gap-6 lg:gap-7">
              <div className="space-y-4 text-[15.5px] sm:text-base text-[#141A17]/84 leading-[1.78]">
                <p>
                  Chandana Seva Trust began with a straightforward conviction shared by{' '}
                  <strong className="text-[#141A17] font-semibold">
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
                <Tilt3DCard maxTilt={3.5} glowColor="rgba(31, 110, 82, 0.14)" className="h-full">
                  <div className="h-full p-6 rounded-2xl bg-white border border-[#141A17]/10 shadow-[0_14px_32px_-20px_rgba(13,31,24,0.14)] flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="w-9 h-9 rounded-xl bg-[#F1ECE1] text-[#1F6E52] flex items-center justify-center shrink-0">
                        <Compass aria-hidden="true" className="w-4 h-4" />
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[#141A17]">
                        Our Vision
                      </h3>
                    </div>
                    <p className="text-sm text-[#4E5853] leading-relaxed">
                      A supportive rural community where no child misses school for lack of a warm
                      sweater, uniform, or notebook, and every vulnerable family has reliable care.
                    </p>
                  </div>
                </Tilt3DCard>

                <Tilt3DCard maxTilt={3.5} glowColor="rgba(217, 83, 30, 0.14)" className="h-full">
                  <div className="h-full p-6 rounded-2xl bg-white border border-[#141A17]/10 shadow-[0_14px_32px_-20px_rgba(13,31,24,0.14)] flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="w-9 h-9 rounded-xl bg-[#F1ECE1] text-[#D9531E] flex items-center justify-center shrink-0">
                        <Target aria-hidden="true" className="w-4 h-4" />
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[#141A17]">
                        Our Mission
                      </h3>
                    </div>
                    <p className="text-sm text-[#4E5853] leading-relaxed">
                      Deliver measurable, transparent grassroots aid across Chikkamagaluru through
                      verified school partnerships, eco-awareness, and accountable donor stewardship.
                    </p>
                  </div>
                </Tilt3DCard>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-5 p-6 sm:p-7 rounded-2xl bg-botanical-dark text-white shadow-[0_20px_48px_-20px_rgba(13,31,24,0.45)]">
                <div className="max-w-md min-w-0">
                  <p className="font-display text-lg sm:text-xl font-semibold text-white">
                    Join an upcoming school distribution drive
                  </p>
                  <p className="text-xs sm:text-sm text-[#FAF7F0]/78 mt-1 leading-relaxed">
                    Volunteer with our team or sponsor supplies for rural students directly.
                  </p>
                </div>
                <Magnetic strength={0.14}>
                  <a
                    href="#contact"
                    className="btn-sheen group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#D9531E] hover:bg-[#B84214] text-white text-sm font-semibold active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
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
