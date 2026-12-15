import { useRef, useState } from 'react';
import { ArrowRight, HeartHandshake } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { IMPACT_METRICS, TRUST_INFO } from '../data/trustData';
import { EDITORIAL_EASE } from './Reveal';

export function Hero() {
  const [bgImgFailed, setBgImgFailed] = useState(false);
  const [driveImgFailed, setDriveImgFailed] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const cardY = useTransform(scrollYProgress, [0, 1], ['0%', '-4%']);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative bg-[#FAF8F2] pb-14 sm:pb-16 border-b border-[#123D32]/10"
    >
      <div className="relative overflow-hidden bg-[#123D32]">
        {!bgImgFailed && (
          <motion.img
            src={TRUST_INFO.heroBackground}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBgImgFailed(true)}
            style={{ y: bgY }}
            className="absolute inset-0 w-full h-[112%] -top-[6%] object-cover object-center opacity-40 scale-[1.03] will-change-transform"
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A241D]/96 via-[#123D32]/86 to-[#176B50]/62"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0A241D]/35 via-transparent to-[#0A241D]/90"
        />

        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.06, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 right-[6%] w-[34rem] h-[34rem] rounded-full bg-[#C6A15B]/16 blur-3xl pointer-events-none"
        />
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.25, 0.45, 0.25], scale: [1, 1.08, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute -bottom-28 left-[18%] w-[28rem] h-[28rem] rounded-full bg-[#176B50]/35 blur-3xl pointer-events-none"
        />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/40 to-transparent"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 sm:pt-20 sm:pb-28 lg:pt-22 lg:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 text-white">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                className="flex items-center gap-3 mb-5"
              >
                <span aria-hidden="true" className="h-px w-8 bg-[#C6A15B]" />
                <p className="text-xs sm:text-[13px] font-semibold tracking-[0.18em] uppercase text-[#DFC07C]">
                  {TRUST_INFO.kannadaName} · {TRUST_INFO.name}
                </p>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.08, ease: EDITORIAL_EASE }}
                className="font-display text-[2.45rem] sm:text-5xl lg:text-[3.75rem] font-semibold text-white leading-[1.06] tracking-[-0.02em] mb-6 max-w-2xl"
              >
                Dignity, warmth, and learning for every rural child.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.16, ease: EDITORIAL_EASE }}
                className="text-base sm:text-[1.09rem] text-[#FAF8F2]/86 leading-[1.75] max-w-xl mb-9"
              >
                Chandana Seva Trust—an initiative led by{' '}
                <span className="text-white font-semibold underline decoration-[#C6A15B]/65 underline-offset-4">
                  {TRUST_INFO.founderName}
                </span>
                —partners directly with government primary schools and families across Chikkamagaluru
                to deliver winter sweaters, school uniforms, books, and essential food kits.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.68, delay: 0.24, ease: EDITORIAL_EASE }}
                className="flex flex-wrap items-center gap-4"
              >
                <a
                  href="#donate"
                  className="btn-shimmer group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#C6A15B] to-[#DFC07C] hover:from-[#B7914A] hover:to-[#C6A15B] text-[#123D32] font-bold text-sm sm:text-base shadow-[0_18px_36px_-12px_rgba(198,161,91,0.55)] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[48px]"
                >
                  <span>Contribute via UPI / 80G</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>

                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-[#FAF8F2]/30 bg-white/8 hover:bg-white/16 hover:border-[#C6A15B]/60 backdrop-blur-sm text-white font-semibold text-sm sm:text-base transition-all duration-200 whitespace-nowrap shrink-0 min-h-[48px]"
                >
                  <HeartHandshake className="w-4 h-4 text-[#DFC07C]" />
                  <span>Explore Our Services</span>
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.16, ease: EDITORIAL_EASE }}
              style={{ y: cardY }}
              className="lg:col-span-5"
            >
              <div className="relative p-2.5 sm:p-3 rounded-[1.75rem] bg-gradient-to-br from-white/16 via-white/8 to-[#C6A15B]/20 backdrop-blur-md border border-[#C6A15B]/35 shadow-[0_32px_68px_-20px_rgba(0,0,0,0.65)]">
                <div className="group relative aspect-[4/3] rounded-[1.25rem] overflow-hidden bg-[#0B261F]">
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
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A231C]/96 via-[#0A231C]/72 to-transparent pt-14 p-5 sm:p-6">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]" />
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#DFC07C] font-semibold">
                        School Uniform Drive · Chikkamagaluru
                      </p>
                    </div>
                    <p className="text-sm text-[#FAF8F2]/95 font-medium leading-snug">
                      Direct campus handover of fresh uniform bundles alongside educators and
                      parents.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          className="relative rounded-2xl sm:rounded-3xl bg-white border border-[#123D32]/12 shadow-[0_24px_56px_-22px_rgba(18,61,50,0.26)] overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="h-[3px] w-full bg-gradient-to-r from-[#123D32] via-[#C6A15B] to-[#176B50]"
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#F2EDE2]">
            {IMPACT_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                className="p-5 sm:p-7 flex flex-col justify-between hover:bg-[#FAF8F2]/70 transition-colors duration-200"
              >
                <span className="font-display text-3xl sm:text-[2.25rem] font-bold text-[#123D32] tabular-nums tracking-tight leading-none">
                  {metric.value}
                </span>
                <div className="mt-3.5">
                  <span className="block text-sm font-bold text-[#202722]">{metric.label}</span>
                  <span className="block text-xs sm:text-[13px] text-[#4E5952] mt-1 leading-relaxed">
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
