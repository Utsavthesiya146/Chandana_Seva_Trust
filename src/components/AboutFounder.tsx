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
      className="relative overflow-hidden section-pad border-b border-[#111312]/10 bg-[#F7F4EE]"
    >
      <div className="site-container">
        <Reveal>
          <SectionHeader
            eyebrow={`About Us · ${TRUST_INFO.kannadaName}`}
            title="Rooted in Chikkamagaluru, built on direct community accountability."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 min-w-0 flex flex-col">
              <Tilt3DCard maxTilt={4} glowColor="rgba(217, 79, 30, 0.14)" className="h-full">
                <div className="group h-full rounded-3xl overflow-hidden bg-[#111312] shadow-[0_28px_60px_-24px_rgba(17,19,18,0.32)] flex flex-col">
                  <div className="relative flex-1 min-h-[340px] sm:min-h-[390px] bg-[#EDE7DC] overflow-hidden">
                    {!founderImgFailed ? (
                      <img
                        src={TRUST_INFO.founderPhoto}
                        alt={`${TRUST_INFO.founderName}, ${TRUST_INFO.founderRole} of Chandana Seva Trust`}
                        referrerPolicy="no-referrer"
                        onError={() => setFounderImgFailed(true)}
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-8 text-center font-display text-2xl text-[#111312]">
                        {TRUST_INFO.founderName}
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-7 bg-[#111312] text-[#F7F4EE] border-t border-white/10">
                    <div className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#D94F1E]" />
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F7F4EE]/72 font-semibold">
                        Founder &amp; Initiative Lead
                      </p>
                    </div>
                    <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold text-white mt-1.5">
                      {TRUST_INFO.founderName}
                    </h3>
                    <p className="text-sm text-[#F7F4EE]/75 mt-0.5">
                      {TRUST_INFO.founderRole} · {TRUST_INFO.name}
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            </div>

            <div className="lg:col-span-7 min-w-0 flex flex-col justify-between gap-7">
              <div className="space-y-5 text-base sm:text-[1.0625rem] text-[#111312]/82 leading-[1.8]">
                <p>
                  Chandana Seva Trust began with a straightforward conviction shared by{' '}
                  <strong className="text-[#111312] font-semibold">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 pt-2">
                <div className="pt-5 border-t-2 border-[#1B4D3E] flex flex-col">
                  <div className="flex items-center gap-2.5 mb-3">
                    <Compass aria-hidden="true" className="w-4 h-4 text-[#1B4D3E] shrink-0" />
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111312]">
                      Our Vision
                    </h3>
                  </div>
                  <p className="text-sm sm:text-[15px] text-[#525754] leading-[1.72]">
                    A supportive rural community where no child misses school for lack of a warm
                    sweater, uniform, or notebook, and every vulnerable family has reliable care.
                  </p>
                </div>

                <div className="pt-5 border-t-2 border-[#D94F1E] flex flex-col">
                  <div className="flex items-center gap-2.5 mb-3">
                    <Target aria-hidden="true" className="w-4 h-4 text-[#D94F1E] shrink-0" />
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111312]">
                      Our Mission
                    </h3>
                  </div>
                  <p className="text-sm sm:text-[15px] text-[#525754] leading-[1.72]">
                    Deliver measurable, transparent grassroots aid across Chikkamagaluru through
                    verified school partnerships, eco-awareness, and accountable donor stewardship.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-5 p-6 sm:p-8 rounded-3xl bg-moss-stage text-white shadow-[0_24px_54px_-22px_rgba(16,50,39,0.5)]">
                <div className="max-w-md min-w-0">
                  <p className="font-display text-xl sm:text-2xl font-bold text-white">
                    Join an upcoming school distribution drive
                  </p>
                  <p className="text-sm text-[#F7F4EE]/80 mt-1.5 leading-relaxed">
                    Volunteer with our team or sponsor supplies for rural students directly.
                  </p>
                </div>
                <Magnetic strength={0.16}>
                  <a
                    href="#contact"
                    className="btn-sheen group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#D94F1E] hover:bg-[#B63E14] text-white text-sm font-semibold shadow-md active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 min-h-[46px]"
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
