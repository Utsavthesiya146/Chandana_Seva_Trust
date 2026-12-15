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

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const currentSlide = HERO_DECK[deckIndex];

  return (
    <section ref={heroRef} id="home" className="relative bg-[#F7F4EE] border-b border-[#111312]/10">
      <div className="relative overflow-hidden bg-obsidian-stage text-[#F7F4EE]">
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
          className="absolute inset-0 bg-gradient-to-b from-[#0D0F0E]/82 via-[#111312]/72 to-[#0B0D0C]/95"
        />

        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.22, 0.42, 0.22], scale: [1, 1.08, 1] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-28 right-[5%] w-[34rem] h-[34rem] rounded-full bg-[#D94F1E]/16 blur-3xl pointer-events-none"
        />
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.24, 0.44, 0.24], scale: [1, 1.07, 1] }
          }
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute -bottom-24 left-[8%] w-[30rem] h-[30rem] rounded-full bg-[#1B4D3E]/38 blur-3xl pointer-events-none"
        />

        <div className="relative site-container pt-28 pb-16 sm:pt-34 sm:pb-20 lg:pt-38 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="flex items-center gap-3 mb-5 sm:mb-6"
          >
            <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-[#D94F1E] shrink-0" />
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.14em] sm:tracking-[0.22em] uppercase text-[#F7F4EE]/82">
              {TRUST_INFO.kannadaName} · {TRUST_INFO.name}
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.06, ease: EDITORIAL_EASE }}
            className="font-display text-[2.45rem] sm:text-[3.65rem] lg:text-[4.85rem] font-bold text-[#F7F4EE] leading-[0.99] tracking-[-0.035em] max-w-5xl mb-10 sm:mb-14"
          >
            Dignity, warmth, and learning for every rural child.
          </motion.h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 min-w-0">
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.14, ease: EDITORIAL_EASE }}
                className="text-base sm:text-[1.08rem] text-[#F7F4EE]/82 leading-[1.78] mb-8"
              >
                Chandana Seva Trust—an initiative led by{' '}
                <span className="font-editorial italic text-[1.28rem] text-white font-semibold underline decoration-[#D94F1E] underline-offset-4">
                  {TRUST_INFO.founderName}
                </span>
                —partners directly with government primary schools and families across Chikkamagaluru
                to deliver winter sweaters, school uniforms, books, and essential food kits.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22, ease: EDITORIAL_EASE }}
                className="flex flex-wrap items-center gap-3.5"
              >
                <Magnetic strength={0.18}>
                  <a
                    href="#donate"
                    className="btn-sheen group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-[#D94F1E] hover:bg-[#B63E14] text-white font-semibold text-sm sm:text-base shadow-[0_18px_38px_-10px_rgba(217,79,30,0.62)] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 min-h-[48px]"
                  >
                    <span>Contribute via UPI / 80G</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </Magnetic>

                <a
                  href="#services"
                  className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-white/22 bg-white/[0.06] hover:bg-white/[0.14] hover:border-white/40 backdrop-blur-md text-[#F7F4EE] font-semibold text-sm sm:text-base active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 min-h-[48px]"
                >
                  <HeartHandshake className="w-4 h-4 text-[#D94F1E] transition-transform duration-200 group-hover:scale-110" />
                  <span>Explore Our Services</span>
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.16, ease: EDITORIAL_EASE }}
              className="lg:col-span-7 min-w-0"
            >
              <div className="relative p-2 sm:p-3">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute inset-2 rounded-[2rem] bg-white/[0.04] border border-white/10 rotate-1 pointer-events-none"
                />

                <Tilt3DCard maxTilt={5} glowColor="rgba(217, 79, 30, 0.18)">
                  <div className="relative rounded-[1.75rem] p-2 bg-white/[0.08] backdrop-blur-xl border border-white/18 shadow-[0_36px_80px_-22px_rgba(0,0,0,0.8)]">
                    <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-[1.25rem] overflow-hidden bg-[#141816]">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={deckIndex}
                          initial={{ opacity: 0, scale: 1.03 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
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

                      <div className="absolute inset-x-0 bottom-0 bg-[#111312]/80 backdrop-blur-md border-t border-white/12 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D94F1E] font-semibold mb-1">
                            {currentSlide.tag}
                          </p>
                          <p className="text-xs sm:text-sm text-[#F7F4EE]/92 font-medium leading-snug">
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
                                  ? 'w-7 bg-[#D94F1E]'
                                  : 'w-2 bg-white/35 hover:bg-white/65'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="bg-[#F7F4EE]">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#111312]/12 border-x border-[#111312]/12">
            {IMPACT_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: EDITORIAL_EASE }}
                className="group relative bg-[#F7F4EE] hover:bg-white p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-[#D94F1E] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />
                <span className="font-display text-4xl sm:text-[2.75rem] font-bold text-[#111312] tabular-nums tracking-[-0.03em] leading-none">
                  {metric.value}
                </span>
                <div className="mt-5">
                  <span className="block text-sm font-bold text-[#111312]">{metric.label}</span>
                  <span className="block text-xs sm:text-[13px] text-[#525754] mt-1 leading-relaxed">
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
