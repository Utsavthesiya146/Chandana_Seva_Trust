import { useState } from 'react';
import { ArrowRight, HeartHandshake } from 'lucide-react';
import { IMPACT_METRICS, TRUST_INFO } from '../data/trustData';

export function Hero() {
  const [bgImgFailed, setBgImgFailed] = useState(false);
  const [driveImgFailed, setDriveImgFailed] = useState(false);

  return (
    <section id="home" className="relative bg-[#FAF8F3] pb-12 sm:pb-14 border-b border-[#E3DDD0]">
      <div className="relative overflow-hidden bg-[#071E11]">
        {!bgImgFailed && (
          <img
            src={TRUST_INFO.heroBackground}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBgImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-45 scale-[1.01]"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#061A0E]/96 via-[#0A2917]/84 to-[#0C311C]/62"
        />
        <div
          aria-hidden="true"
          className="absolute -top-28 right-0 w-[34rem] h-[34rem] rounded-full bg-[#4C9A2A]/16 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#061A0E] to-transparent"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-11 pb-20 sm:pt-16 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 text-white">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#FDBA74] mb-3.5">
                {TRUST_INFO.kannadaName} · {TRUST_INFO.name}
              </p>

              <h1 className="font-display text-[2.35rem] sm:text-5xl lg:text-[3.55rem] font-semibold text-white leading-[1.08] tracking-[-0.02em] mb-5 max-w-xl">
                Dignity, warmth, and learning for every rural child.
              </h1>

              <p className="text-base sm:text-[1.0625rem] text-white/85 leading-relaxed max-w-xl mb-8">
                Chandana Seva Trust—an initiative led by{' '}
                <span className="text-white font-semibold">{TRUST_INFO.founderName}</span>—partners
                directly with government primary schools and families across Chikkamagaluru to
                deliver winter sweaters, school uniforms, books, and essential food kits.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#donate"
                  className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#D94A08] hover:from-[#C2410C] hover:to-[#B53606] text-white font-semibold text-sm sm:text-base shadow-[0_14px_28px_-10px_rgba(234,88,12,0.65)] transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>Contribute via UPI / 80G</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>

                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-white/30 bg-white/10 hover:bg-white/18 backdrop-blur-xs text-white font-semibold text-sm sm:text-base transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <HeartHandshake className="w-4 h-4 text-[#FDBA74]" />
                  <span>Explore Our Services</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-2 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 shadow-[0_28px_60px_-18px_rgba(0,0,0,0.65)]">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#0A2917]">
                  {!driveImgFailed ? (
                    <img
                      src="/assets/aistudio/image_bb029114.webp"
                      alt="Students seated at a Chandana Seva Trust school uniform distribution drive"
                      referrerPolicy="no-referrer"
                      onError={() => setDriveImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 text-center text-white font-display">
                      Chandana Seva Trust · School Outreach
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061A0E]/95 via-[#061A0E]/68 to-transparent pt-12 p-4 sm:p-5">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#FDBA74] font-semibold mb-1">
                      School Uniform Drive · Chikkamagaluru
                    </p>
                    <p className="text-sm text-white/95 font-medium leading-snug">
                      Direct campus handover of fresh uniform bundles alongside educators and
                      parents.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12">
        <div className="rounded-2xl bg-white border border-[#DED6C8] shadow-[0_20px_48px_-20px_rgba(14,30,20,0.22)] grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#ECE6DA]">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.label} className="p-5 sm:p-6 flex flex-col justify-between">
              <span className="font-display text-3xl sm:text-[2.1rem] font-bold text-[#14532D] tabular-nums tracking-tight leading-none">
                {metric.value}
              </span>
              <div className="mt-3">
                <span className="block text-sm font-semibold text-[#0E1E14]">{metric.label}</span>
                <span className="block text-xs sm:text-[13px] text-[#45564A] mt-1 leading-snug">
                  {metric.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
