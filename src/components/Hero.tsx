import { useRef, useState } from 'react';
import { ArrowRight, HeartHandshake } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { IMPACT_METRICS, TRUST_INFO } from '../data/trustData';
import { Magnetic, Tilt3DCard } from './Motion3D';
import { EDITORIAL_EASE } from './Reveal';

const HERO_DECK = [
  {
    src: '/assets/aistudio/image_bb029114.webp',
    alt: 'Students seated at a Chandana Seva Trust school uniform distribution drive',
    tag: 'School Uniform Drive · Chikkamagaluru',
    caption: 'Direct campus handover of fresh uniform bundles alongside educators and parents.',
  },
  {
    src: '/assets/aistudio/image_771bfb11.webp',
    alt: 'GLPS Hampapura Sweater & Sapling Program',
    tag: 'Hampapura, Chikkamagaluru · July 2026',
    caption:
      'Students dressed in newly distributed warm red sweaters alongside teachers, SDMC representatives, and Chandana Seva Trust members.',
  },
];

export function Hero() {
  const [bgImgFailed, setBgImgFailed] = useState(false);
  const [deckIndex, setDeckIndex] = useState(0);
  const [deckImgFailed, setDeckImgFailed] = useState<Record<number, boolean>>({});
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const currentSlide = HERO_DECK[deckIndex];

  return (
    <section ref={heroRef} id="home" className="relative bg-[#FAF7F0]">
      <div className="relative overflow-hidden bg-botanical-dark text-[#FAF7F0]">
        {!bgImgFailed && (
          <motion.img
            src={TRUST_INFO.heroBackground}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBgImgFailed(true)}
            style={prefersReduced ? undefined : { y: bgY }}
            className="absolute inset-0 w-full h-[116%] -top-[8%] object-cover object-center opacity-28 scale-[1.03] will-change-transform"
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#091611]/95 via-[#0D1F18]/86 to-[#0D1F18]/72"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#091611]/40 via-transparent to-[#091611]/88"
        />

        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.22, 0.4, 0.22], scale: [1, 1.07, 1] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 right-[6%] w-[30rem] h-[30rem] rounded-full bg-[#D9531E]/15 blur-3xl pointer-events-none"
        />

        <div className="relative site-container pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 min-w-0">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                className="flex items-center gap-2.5 mb-4"
              >
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#D9531E] shrink-0" />
                <p className="text-[11px] sm:text-xs font-semibold tracking-[0.14em] sm:tracking-[0.2em] uppercase text-[#FAF7F0]/80">
                  {TRUST_INFO.kannadaName} · {TRUST_INFO.name}
                </p>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.06, ease: EDITORIAL_EASE }}
                className="font-display text-[2.3rem] sm:text-[3rem] lg:text-[3.5rem] font-semibold text-white leading-[1.06] tracking-[-0.025em] mb-5"
              >
                Dignity, warmth, and learning for every rural child.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.68, delay: 0.14, ease: EDITORIAL_EASE }}
                className="text-[15.5px] sm:text-[1.05rem] text-[#FAF7F0]/82 leading-[1.76] max-w-xl mb-8"
              >
                Chandana Seva Trust—an initiative led by{' '}
                <span className="text-white font-semibold underline decoration-[#D9531E] underline-offset-4">
                  {TRUST_INFO.founderName}
                </span>
                —partners directly with government primary schools and families across Chikkamagaluru
                to deliver winter sweaters, school uniforms, books, and essential food kits.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22, ease: EDITORIAL_EASE }}
                className="flex flex-wrap items-center gap-3.5"
              >
                <Magnetic strength={0.16}>
                  <a
                    href="#donate"
                    className="btn-sheen group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#D9531E] hover:bg-[#B84214] text-white font-semibold text-sm shadow-[0_16px_34px_-10px_rgba(217,83,30,0.62)] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 min-h-[46px]"
                  >
                    <span>Contribute via UPI / 80G</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </Magnetic>

                <a
                  href="#services"
                  className="group inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-white/22 bg-white/[0.07] hover:bg-white/[0.15] hover:border-white/40 backdrop-blur-md text-white font-semibold text-sm active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 min-h-[46px]"
                >
                  <HeartHandshake className="w-4 h-4 text-[#D9531E]" />
                  <span>Explore Our Services</span>
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.14, ease: EDITORIAL_EASE }}
              className="lg:col-span-6 min-w-0"
            >
              <Tilt3DCard maxTilt={4.5} glowColor="rgba(217, 83, 30, 0.16)">
                <div className="rounded-3xl p-2 bg-white/[0.08] backdrop-blur-xl border border-white/18 shadow-[0_32px_72px_-20px_rgba(0,0,0,0.75)]">
                  <div className="relative aspect-[4/3] rounded-[1.25rem] overflow-hidden bg-[#142E24]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={deckIndex}
                        initial={{ opacity: 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                        className="w-full h-full"
                      >
                        {!deckImgFailed[deckIndex] ? (
                          <img
                            src={currentSlide.src}
                            alt={currentSlide.alt}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setDeckImgFailed((prev) => ({ ...prev, [deckIndex]: true }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center p-6 text-center text-white font-display">
                            Chandana Seva Trust · School Outreach
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    <div className="absolute inset-x-0 bottom-0 bg-[#091611]/82 backdrop-blur-md border-t border-white/12 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D9531E] font-semibold mb-1">
                          {currentSlide.tag}
                        </p>
                        <p className="text-xs sm:text-sm text-[#FAF7F0]/92 font-medium leading-snug">
                          {currentSlide.caption}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {HERO_DECK.map((slide, idx) => (
                          <button
                            key={slide.tag}
                            type="button"
                            onClick={() => setDeckIndex(idx)}
                            aria-label={`View ${slide.tag}`}
                            className={`h-2 rounded-full transition-all duration-300 ${
                              deckIndex === idx
                                ? 'w-7 bg-[#D9531E]'
                                : 'w-2 bg-white/35 hover:bg-white/65'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-[#141A17]/10">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#141A17]/10 border-x border-[#141A17]/10">
            {IMPACT_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="group relative bg-white hover:bg-[#FAF7F0] p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-[#D9531E] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />
                <span className="font-display text-3xl sm:text-[2.45rem] font-semibold text-[#141A17] tabular-nums tracking-tight leading-none">
                  {metric.value}
                </span>
                <div className="mt-4">
                  <span className="block text-sm font-bold text-[#141A17]">{metric.label}</span>
                  <span className="block text-xs sm:text-[13px] text-[#4E5853] mt-1 leading-relaxed">
                    {metric.detail}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
