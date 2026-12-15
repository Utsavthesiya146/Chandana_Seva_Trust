import { useRef, useState } from 'react';
import { ArrowRight, HeartHandshake } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { IMPACT_METRICS, TRUST_INFO } from '../data/trustData';
import { EDITORIAL_EASE, Magnetic } from './Reveal';

export function Hero() {
  const [bgImgFailed, setBgImgFailed] = useState(false);
  const [driveImgFailed, setDriveImgFailed] = useState(false);
  const [secondaryImgFailed, setSecondaryImgFailed] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const primaryCardY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);
  const secondaryCardY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative bg-[#FAF8F1] pb-14 sm:pb-18"
    >
      <div className="relative overflow-hidden bg-[#061E19] min-h-[86vh] lg:min-h-[92vh] flex flex-col justify-center">
        {!bgImgFailed && (
          <motion.img
            src={TRUST_INFO.heroBackground}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBgImgFailed(true)}
            style={prefersReduced ? undefined : { y: bgY }}
            className="absolute inset-0 w-full h-[116%] -top-[8%] object-cover object-center opacity-36 scale-[1.04] will-change-transform"
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#061E19]/96 via-[#092F25]/84 to-[#061E19]/64"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#061E19]/50 via-transparent to-[#061E19]/92"
        />

        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.25, 0.45, 0.25], scale: [1, 1.08, 1] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 right-[4%] w-[36rem] h-[36rem] rounded-full bg-[#D6B56D]/14 blur-3xl pointer-events-none"
        />
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.22, 0.42, 0.22], scale: [1, 1.1, 1] }
          }
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute -bottom-32 left-[14%] w-[30rem] h-[30rem] rounded-full bg-[#145B43]/40 blur-3xl pointer-events-none"
        />

        <div className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 pt-28 pb-28 sm:pt-36 sm:pb-34 lg:pt-38 lg:pb-38">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-7 text-white">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                className="flex items-center gap-3.5 mb-6"
              >
                <span aria-hidden="true" className="h-px w-10 bg-[#D6B56D]" />
                <p className="text-xs sm:text-[13px] font-semibold tracking-[0.2em] uppercase text-[#D6B56D]">
                  {TRUST_INFO.kannadaName} · {TRUST_INFO.name}
                </p>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.08, ease: EDITORIAL_EASE }}
                className="font-display text-[2.5rem] sm:text-[3.4rem] lg:text-[4.25rem] font-semibold text-white leading-[1.04] tracking-[-0.025em] mb-7 max-w-2xl"
              >
                Dignity, warmth, and learning for every rural child.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.78, delay: 0.18, ease: EDITORIAL_EASE }}
                className="text-base sm:text-[1.125rem] text-[#FAF8F1]/82 leading-[1.78] max-w-xl mb-10"
              >
                Chandana Seva Trust—an initiative led by{' '}
                <span className="text-white font-semibold border-b border-[#D6B56D]/60 pb-0.5">
                  {TRUST_INFO.founderName}
                </span>
                —partners directly with government primary schools and families across Chikkamagaluru
                to deliver winter sweaters, school uniforms, books, and essential food kits.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.28, ease: EDITORIAL_EASE }}
                className="flex flex-wrap items-center gap-4"
              >
                <Magnetic strength={0.18}>
                  <a
                    href="#donate"
                    className="btn-shimmer group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-[#D6B56D] hover:bg-[#E4C98A] text-[#061E19] font-bold text-sm sm:text-base shadow-[0_20px_44px_-14px_rgba(214,181,109,0.55)] transition-all duration-300 whitespace-nowrap shrink-0 min-h-[50px]"
                  >
                    <span>Contribute via UPI / 80G</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </Magnetic>

                <a
                  href="#services"
                  className="group inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full border border-[#FAF8F1]/28 bg-white/6 hover:bg-white/14 hover:border-[#D6B56D]/55 backdrop-blur-md text-[#FAF8F1] font-semibold text-sm sm:text-base transition-all duration-300 whitespace-nowrap shrink-0 min-h-[50px]"
                >
                  <HeartHandshake className="w-4 h-4 text-[#D6B56D] transition-transform duration-300 group-hover:scale-110" />
                  <span>Explore Our Services</span>
                </a>
              </motion.div>
            </div>

            <div className="lg:col-span-5 relative pb-8 sm:pb-10 lg:pb-0">
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.18, ease: EDITORIAL_EASE }}
                style={prefersReduced ? undefined : { y: primaryCardY }}
                className="relative"
              >
                <div className="group relative rounded-[2rem] overflow-hidden bg-[#092F25] shadow-[0_36px_80px_-24px_rgba(0,0,0,0.75)] ring-1 ring-white/15">
                  <div className="relative aspect-[4/3] sm:aspect-[5/4] overflow-hidden">
                    {!driveImgFailed ? (
                      <img
                        src="/assets/aistudio/image_bb029114.webp"
                        alt="Students seated at a Chandana Seva Trust school uniform distribution drive"
                        referrerPolicy="no-referrer"
                        onError={() => setDriveImgFailed(true)}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-center text-white font-display">
                        Chandana Seva Trust · School Outreach
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061E19]/96 via-[#061E19]/68 to-transparent pt-16 p-6 sm:p-7">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#D6B56D] font-semibold mb-1.5">
                        School Uniform Drive · Chikkamagaluru
                      </p>
                      <p className="text-sm sm:text-[15px] text-[#FAF8F1]/95 font-medium leading-snug">
                        Direct campus handover of fresh uniform bundles alongside educators and
                        parents.
                      </p>
                    </div>
                  </div>
                </div>

                {!secondaryImgFailed && (
                  <motion.div
                    initial={{ opacity: 0, y: 24, scale: 0.94 }}
                    animate={
                      prefersReduced
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 1, y: [0, -6, 0], scale: 1 }
                    }
                    transition={
                      prefersReduced
                        ? { duration: 0.6 }
                        : {
                            opacity: { duration: 0.85, delay: 0.4, ease: EDITORIAL_EASE },
                            scale: { duration: 0.85, delay: 0.4, ease: EDITORIAL_EASE },
                            y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 },
                          }
                    }
                    style={prefersReduced ? undefined : { y: secondaryCardY }}
                    className="hidden sm:block absolute -bottom-8 -left-6 lg:-left-10 w-44 md:w-52 rounded-2xl overflow-hidden shadow-[0_24px_50px_-14px_rgba(0,0,0,0.75)] ring-4 ring-[#061E19] bg-[#092F25]"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src="/assets/aistudio/image_771bfb11.webp"
                        alt="GLPS Hampapura Sweater & Sapling Program"
                        referrerPolicy="no-referrer"
                        onError={() => setSecondaryImgFailed(true)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </motion.div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 -mt-14 sm:-mt-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
          className="rounded-3xl bg-white shadow-[0_28px_64px_-26px_rgba(6,30,25,0.28)] ring-1 ring-[#092F25]/8 overflow-hidden"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#F0EBDD]">
            {IMPACT_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                className="p-6 sm:p-8 flex flex-col justify-between hover:bg-[#FAF8F1] transition-colors duration-300"
              >
                <span className="font-display text-3xl sm:text-[2.5rem] font-bold text-[#092F25] tabular-nums tracking-tight leading-none">
                  {metric.value}
                </span>
                <div className="mt-4">
                  <span className="block text-sm font-bold text-[#092F25]">{metric.label}</span>
                  <span className="block text-xs sm:text-[13px] text-[#092F25]/68 mt-1 leading-relaxed">
                    {metric.detail}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
