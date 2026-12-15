import { useState, useEffect } from 'react';
import { Play, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_ITEMS, GalleryItem } from '../data/trustData';
import { Tilt3DCard } from './Motion3D';
import { EDITORIAL_EASE, Reveal, StaggerCard, StaggerGrid } from './Reveal';
import { SectionHeader } from './SectionHeader';

type MediaFilter = 'all' | 'photo' | 'video';

export function GallerySection() {
  const [filter, setFilter] = useState<MediaFilter>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const photoItems = GALLERY_ITEMS.filter((item) => item.type === 'photo');
  const videoItems = GALLERY_ITEMS.filter((item) => item.type === 'video');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    if (selectedItem) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedItem]);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden section-pad border-b border-white/10 bg-botanical-dark text-[#FAF7F0]"
    >
      <div className="site-container">
        <Reveal>
          <SectionHeader
            theme="dark"
            eyebrow="Field Archive · Photo & Video Gallery"
            title="Real drives across government schools in Chikkamagaluru."
            rightSlot={
              <div
                role="tablist"
                aria-label="Filter field media"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/[0.08] backdrop-blur-xl border border-white/14 rounded-2xl sm:rounded-full"
              >
                {(
                  [
                    { id: 'all', label: 'All Media' },
                    { id: 'photo', label: 'Distribution Photos' },
                    { id: 'video', label: 'Field Videos' },
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(tab.id)}
                      className={`relative px-3 sm:px-4 py-2 text-[11.5px] sm:text-sm font-semibold rounded-xl sm:rounded-full transition-colors whitespace-nowrap shrink-0 min-h-[38px] z-10 ${
                        active ? 'text-white' : 'text-[#FAF7F0]/72 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="gallery-filter-pill"
                          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-xl sm:rounded-full bg-[#D9531E] shadow-xs -z-10"
                        />
                      )}
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            }
          />
        </Reveal>

        {filter !== 'video' && (
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {photoItems.map((item) => (
              <StaggerCard key={item.id} className="h-full min-w-0">
                <Tilt3DCard maxTilt={4} glowColor="rgba(217, 83, 30, 0.16)" className="h-full">
                  <article className="group h-full rounded-2xl overflow-hidden bg-white/[0.05] backdrop-blur-md border border-white/12 hover:border-[#D9531E]/50 transition-all duration-300 flex flex-col">
                    <div className="relative aspect-[4/3] w-full bg-[#142E24] overflow-hidden shrink-0">
                      {!failedImages[item.id] ? (
                        <img
                          src={item.src}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-[#FAF7F0]/70">
                          {item.title}
                        </div>
                      )}

                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#091611]/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      />

                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        aria-label={`Inspect ${item.title} in full view`}
                        className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#091611]/75 hover:bg-[#D9531E] border border-white/20 text-white backdrop-blur-md transition-all duration-200 hover:scale-105"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#D9531E] mb-1.5">
                          <span>{item.location}</span>
                          <span aria-hidden="true" className="text-white/35"> · </span>
                          <span className="text-[#FAF7F0]/68">{item.date}</span>
                        </p>
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-white leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#FAF7F0]/74 mt-2 leading-relaxed">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  </article>
                </Tilt3DCard>
              </StaggerCard>
            ))}
          </StaggerGrid>
        )}

        {filter !== 'photo' && (
          <div className={filter === 'all' ? 'mt-12 pt-10 border-t border-white/12' : ''}>
            {filter === 'all' && (
              <div className="flex items-center gap-2.5 mb-6">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#D9531E]" />
                <p className="font-mono text-xs uppercase tracking-[0.18em] font-semibold text-[#FAF7F0]/80">
                  On-Site Video Recordings
                </p>
              </div>
            )}
            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7 items-stretch">
              {videoItems.map((item) => (
                <StaggerCard key={item.id} className="h-full min-w-0">
                  <article className="h-full flex flex-col justify-between rounded-2xl overflow-hidden bg-white/[0.05] backdrop-blur-md border border-white/12 hover:border-[#D9531E]/45 transition-colors">
                    <div className="relative aspect-video bg-[#091611] overflow-hidden shrink-0">
                      <video
                        src={item.src}
                        poster={item.poster}
                        controls
                        preload="metadata"
                        className="w-full h-full object-cover"
                      >
                        Your browser does not support video playback.
                      </video>

                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        aria-label={`Open ${item.title} in theater view`}
                        className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#091611]/82 hover:bg-[#D9531E] border border-white/20 text-white text-xs font-semibold backdrop-blur-md transition-colors"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Expand</span>
                      </button>
                    </div>

                    <div className="p-5 sm:p-6 flex-1">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#D9531E] mb-1.5">
                        <span>{item.location}</span>
                        <span aria-hidden="true" className="text-white/35"> · </span>
                        <span className="text-[#FAF7F0]/68">{item.date}</span>
                      </p>
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#FAF7F0]/74 mt-2 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                  </article>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#091611]/90 backdrop-blur-lg flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              className="relative max-w-4xl w-full bg-[#0D1F18] text-white rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#D9531E]">
                    {selectedItem.location} · {selectedItem.date}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                    {selectedItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close media viewer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white hover:bg-[#D9531E] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-black flex items-center justify-center max-h-[70vh]">
                {selectedItem.type === 'video' ? (
                  <video
                    src={selectedItem.src}
                    poster={selectedItem.poster}
                    controls
                    autoPlay
                    className="max-h-[70vh] w-full object-contain"
                  />
                ) : (
                  <img
                    src={selectedItem.src}
                    alt={selectedItem.title}
                    referrerPolicy="no-referrer"
                    className="max-h-[70vh] w-full object-contain"
                  />
                )}
              </div>

              <div className="px-6 py-4 bg-[#091611] border-t border-white/10">
                <p className="text-sm text-[#FAF7F0]/80">{selectedItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
