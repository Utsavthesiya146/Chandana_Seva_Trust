import { useRef, useState } from 'react';
import { ArrowRight, HeartHandshake } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { IMPACT_METRICS, TRUST_INFO } from '../data/trustData';
import { Magnetic, Tilt3DCard } from './Motion3D';
import { EDITORIAL_EASE } from './Reveal';

export function Hero() {
  const [bgImgFailed, setBgImgFailed] = useState(false);
  const [driveImgFailed, setDriveImgFailed] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const frameY = useTransform(scrollYProgress, [0, 1], ['0%', '-4%']);

  return (
    <section ref={heroRef} id="home" className="relative bg-[#FAF8F1] border-b border-[#092F25]/10">
      <div className="relative overflow-hidden bg-[#061E19]">
        {!bgImgFailed && (
          <motion.img
            src={TRUST_INFO.heroBackground}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBgImgFailed(true)}
            style={prefersReduced ? undefined : { y: bgY }}
            className="absolute inset-0 w-full h-[116%] -top-[8%] object-cover object-center opacity-34 scale-[1.03] will-change-transform"
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#061E19]/96 via-[#092F25]/85 to-[#061E19]/70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#061E19]/45 via-transparent to-[#061E19]/90"
        />

        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.24, 0.44, 0.24], scale: [1, 1.07, 1] }
          }
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 right-[6%] w-[32rem] h-[32rem] rounded-full bg-[#D6B56D]/16 blur-3xl pointer-events-none"
        />
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.22, 0.42, 0.22], scale: [1, 1.08, 1] }
          }
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute -bottom-24 left-[15%] w-[28rem] h-[28rem] rounded-full bg-[#145B43]/38 blur-3xl pointer-events-none"
        />

        <div className="relative site-container pt-28 pb-16 sm:pt-34 sm:pb-20 lg:pt-38 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 min-w-0 text-white">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                className="flex items-center gap-3 mb-5"
              >
                <span aria-hidden="true" className="h-[1.5px] w-6 sm:w-8 bg-[#D6B56D] shrink-0" />
                <p className="text-[11px] sm:text-[13px] font-semibold tracking-[0.12em] sm:tracking-[0.2em] uppercase text-[#D6B56D]">
                  {TRUST_INFO.kannadaName} · {TRUST_INFO.name}
                </p>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.08, ease: EDITORIAL_EASE }}
                className="font-display text-[2.3rem] sm:text-[3.1rem] lg:text-[3.65rem] font-semibold text-white leading-[1.07] tracking-[-0.02em] mb-5 max-w-2xl"
              >
                Dignity, warmth, and learning for every rural child.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.16, ease: EDITORIAL_EASE }}
                className="text-[15.5px] sm:text-[1.0625rem] text-[#FAF8F1]/84 leading-[1.78] max-w-xl mb-8"
              >
                Chandana Seva Trust—an initiative led by{' '}
                <span className="text-white font-semibold underline decoration-[#D6B56D]/65 underline-offset-4">
                  {TRUST_INFO.founderName}
                </span>
                —partners directly with government primary schools and families across Chikkamagaluru
                to deliver winter sweaters, school uniforms, books, and essential food kits.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24, ease: EDITORIAL_EASE }}
                className="flex flex-wrap items-center gap-4"
              >
                <Magnetic strength={0.18}>
                  <a
                    href="#donate"
                    className="btn-shimmer group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-[#D6B56D] hover:bg-[#E4C98A] text-[#061E19] font-bold text-sm sm:text-base shadow-[0_18px_38px_-10px_rgba(214,181,109,0.58)] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 min-h-[48px]"
                  >
                    <span>Contribute via UPI / 80G</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </Magnetic>

                <a
                  href="#services"
                  className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-white/25 bg-white/[0.08] hover:bg-white/[0.16] hover:border-[#D6B56D]/55 backdrop-blur-md text-white font-semibold text-sm sm:text-base active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 min-h-[48px]"
                >
                  <HeartHandshake className="w-4 h-4 text-[#D6B56D] transition-transform duration-200 group-hover:scale-110" />
                  <span>Explore Our Services</span>
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.14, ease: EDITORIAL_EASE }}
              style={prefersReduced ? undefined : { y: frameY }}
              className="lg:col-span-5 min-w-0"
            >
              <motion.div
                animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
                transition={
                  prefersReduced
                    ? undefined
                    : { duration: 6.5, repeat: Infinity, ease: 'easeInOut' }
                }
                className="relative p-2.5 sm:p-3"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-1 rounded-[1.85rem] bg-gradient-to-br from-[#D6B56D]/22 via-white/[0.06] to-[#145B43]/25 backdrop-blur-md border border-white/15 -rotate-1 pointer-events-none"
                />

                <Tilt3DCard maxTilt={5.5} glowColor="rgba(214, 181, 109, 0.22)">
                  <div className="group relative p-2 rounded-[1.6rem] bg-white/[0.09] backdrop-blur-xl border border-white/22 shadow-[0_32px_68px_-20px_rgba(0,0,0,0.75)]">
                    <div className="relative aspect-[4/3] rounded-[1.15rem] overflow-hidden bg-[#092F25]">
                      {!driveImgFailed ? (
                        <img
                          src="/assets/aistudio/image_bb029114.webp"
                          alt="Students seated at a Chandana Seva Trust school uniform distribution drive"
                          referrerPolicy="no-referrer"
                          onError={() => setDriveImgFailed(true)}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-6 text-center text-white font-display">
                          Chandana Seva Trust · School Outreach
                        </div>
                      )}
                      <div className="absolute inset-x-0 bottom-0 bg-[#061E19]/78 backdrop-blur-md border-t border-white/15 p-4 sm:p-5">
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#D6B56D] font-semibold mb-1">
                          School Uniform Drive · Chikkamagaluru
                        </p>
                        <p className="text-sm text-[#FAF8F1]/95 font-medium leading-snug">
                          Direct campus handover of fresh uniform bundles alongside educators and
                          parents.
                        </p>
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="bg-[#FAF8F1] py-8 sm:py-10">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#092F25]/10 rounded-2xl overflow-hidden border border-[#092F25]/10 shadow-[0_22px_50px_-24px_rgba(6,30,25,0.2)]">
            {IMPACT_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.07, ease: EDITORIAL_EASE }}
                className="group relative bg-white/95 backdrop-blur-sm p-6 sm:p-7 flex flex-col justify-between hover:bg-white transition-colors duration-200"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#145B43] via-[#D6B56D] to-[#092F25] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />
                <span className="font-display text-3xl sm:text-[2.25rem] font-bold text-[#092F25] tabular-nums tracking-tight leading-none transition-transform duration-300 group-hover:-translate-y-0.5">
                  {metric.value}
                </span>
                <div className="mt-3.5">
                  <span className="block text-sm font-bold text-[#092F25]">{metric.label}</span>
                  <span className="block text-xs sm:text-[13px] text-[#092F25]/70 mt-1 leading-relaxed">
                    {metric.detail}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
