import { useState, useEffect } from 'react';
import { Play, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_ITEMS, GalleryItem } from '../data/trustData';
import { EDITORIAL_EASE, ImageReveal, Reveal, StaggerCard, StaggerGrid } from './Reveal';

type MediaFilter = 'all' | 'photo' | 'video';

const PHOTO_LAYOUT_CLASSES = [
  { col: 'lg:col-span-7', aspect: 'aspect-[4/3] lg:aspect-[16/10]' },
  { col: 'lg:col-span-5 lg:mt-10', aspect: 'aspect-[4/3]' },
  { col: 'lg:col-span-5', aspect: 'aspect-[4/3]' },
  { col: 'lg:col-span-7 lg:-mt-4', aspect: 'aspect-[4/3] lg:aspect-[16/10]' },
  { col: 'lg:col-span-6', aspect: 'aspect-[4/3] lg:aspect-[16/10]' },
  { col: 'lg:col-span-6 lg:mt-8', aspect: 'aspect-[4/3]' },
];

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
      className="relative overflow-hidden py-18 sm:py-24 lg:py-28 border-b border-[#092F25]/10 bg-white"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <span aria-hidden="true" className="h-px w-8 bg-[#D6B56D]" />
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#145B43]">
                  Field Archive · Photo &amp; Video Gallery
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-[2.75rem] font-semibold text-[#092F25] leading-[1.1] tracking-[-0.02em]">
                Real drives across government schools in Chikkamagaluru.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter field media"
              className="inline-flex items-center gap-1 p-1.5 bg-[#F0EBDD] rounded-full self-start"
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
                    className={`relative px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 min-h-[38px] z-10 ${
                      active ? 'text-white' : 'text-[#092F25]/70 hover:text-[#092F25]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="gallery-filter-pill"
                        transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[#092F25] shadow-sm -z-10"
                      />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {filter !== 'video' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-8 items-start">
            {photoItems.map((item, idx) => {
              const layout = PHOTO_LAYOUT_CLASSES[idx % PHOTO_LAYOUT_CLASSES.length];
              return (
                <Reveal key={item.id} delayMs={idx * 50} className={`sm:col-span-1 ${layout.col}`}>
                  <article className="group flex flex-col">
                    <ImageReveal>
                      <div
                        className={`relative ${layout.aspect} rounded-3xl bg-[#F0EBDD] overflow-hidden shadow-[0_20px_48px_-24px_rgba(6,30,25,0.22)]`}
                      >
                        {!failedImages[item.id] ? (
                          <img
                            src={item.src}
                            alt={item.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                            }
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-[#092F25]/70">
                            {item.title}
                          </div>
                        )}

                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#061E19]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                        />

                        <button
                          type="button"
                          onClick={() => setSelectedItem(item)}
                          aria-label={`Inspect ${item.title} in full view`}
                          className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#061E19]/75 hover:bg-[#092F25] text-white backdrop-blur-md transition-all duration-200 hover:scale-105"
                        >
                          <Maximize2 className="w-4 h-4 text-[#D6B56D]" />
                        </button>
                      </div>
                    </ImageReveal>

                    <div className="pt-4 px-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#145B43] mb-1.5">
                        <span>{item.location}</span>
                        <span aria-hidden="true" className="text-[#D6B56D]"> · </span>
                        <span className="text-[#8A6B29]">{item.date}</span>
                      </p>
                      <h3 className="font-display text-xl sm:text-[1.35rem] font-semibold text-[#092F25] leading-snug group-hover:text-[#145B43] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#092F25]/72 mt-1.5 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        {filter !== 'photo' && (
          <div className={filter === 'all' ? 'mt-16 sm:mt-20' : ''}>
            <div className="rounded-[2rem] bg-luxury-dark text-white p-6 sm:p-10 shadow-[0_28px_64px_-24px_rgba(6,30,25,0.5)]">
              {filter === 'all' && (
                <div className="flex items-center gap-3 mb-7">
                  <span aria-hidden="true" className="h-px w-7 bg-[#D6B56D]" />
                  <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D6B56D]">
                    On-Site Video Recordings
                  </p>
                </div>
              )}
              <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8">
                {videoItems.map((item) => (
                  <StaggerCard key={item.id}>
                    <article className="group h-full flex flex-col">
                      <div className="relative aspect-video rounded-2xl bg-[#061E19] overflow-hidden ring-1 ring-white/12">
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
                          className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#061E19]/85 hover:bg-[#092F25] text-white text-xs font-semibold backdrop-blur-md transition-colors"
                        >
                          <Play className="w-3.5 h-3.5 text-[#D6B56D]" />
                          <span>Expand</span>
                        </button>
                      </div>

                      <div className="pt-4">
                        <p className="text-xs font-medium text-[#D6B56D] mb-1.5">
                          <span>{item.location}</span>
                          <span aria-hidden="true"> · </span>
                          <span className="text-[#FAF8F1]/70">{item.date}</span>
                        </p>
                        <h3 className="font-display text-xl font-semibold text-white leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#FAF8F1]/75 mt-1.5 leading-relaxed">
                          {item.caption}
                        </p>
                      </div>
                    </article>
                  </StaggerCard>
                ))}
              </StaggerGrid>
            </div>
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
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#061E19]/88 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#F0EBDD]">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#145B43] font-semibold">
                    {selectedItem.location} · {selectedItem.date}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#092F25]">
                    {selectedItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close media viewer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FAF8F1] text-[#092F25] hover:bg-[#F0EBDD] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-[#061E19] flex items-center justify-center max-h-[70vh]">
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

              <div className="px-6 py-4 bg-[#FAF8F1] border-t border-[#F0EBDD]">
                <p className="text-sm text-[#092F25]/80">{selectedItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
