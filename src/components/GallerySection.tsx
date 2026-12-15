import { useState, useEffect } from 'react';
import { Play, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_ITEMS, GalleryItem } from '../data/trustData';
import { EDITORIAL_EASE, Reveal, StaggerCard, StaggerGrid } from './Reveal';

type MediaFilter = 'all' | 'photo' | 'video';

const PHOTO_SPAN_CLASSES = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
  'lg:col-span-6',
  'lg:col-span-6',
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
      className="relative overflow-hidden py-16 sm:py-22 border-b border-[#123D32]/10 bg-white"
    >
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-11 sm:mb-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 mb-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#C6A15B]" />
                <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#176B50]">
                  Field Archive · Photo &amp; Video Gallery
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-[2.5rem] font-semibold text-[#202722] leading-[1.14] tracking-tight">
                Real drives across government schools in Chikkamagaluru.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter field media"
              className="inline-flex items-center gap-1 p-1.5 bg-[#F2EDE2] border border-[#123D32]/10 rounded-full shadow-xs self-start"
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
                      active ? 'text-white' : 'text-[#4E5952] hover:text-[#123D32]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="gallery-filter-pill"
                        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[#123D32] shadow-xs -z-10"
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
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-7">
            {photoItems.map((item, idx) => (
              <StaggerCard
                key={item.id}
                className={`sm:col-span-1 ${PHOTO_SPAN_CLASSES[idx % PHOTO_SPAN_CLASSES.length]}`}
              >
                <article className="group h-full rounded-3xl overflow-hidden border border-[#123D32]/10 bg-[#FAF8F2] shadow-[0_14px_34px_-22px_rgba(18,61,50,0.2)] hover:shadow-[0_24px_48px_-20px_rgba(18,61,50,0.28)] hover:border-[#C6A15B]/45 hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[300px] bg-[#F2EDE2] overflow-hidden">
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
                      <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-[#4E5952]">
                        {item.title}
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0A231C]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    />

                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      aria-label={`Inspect ${item.title} in full view`}
                      className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#123D32]/80 hover:bg-[#123D32] border border-[#C6A15B]/45 text-white backdrop-blur-sm transition-all duration-200 hover:scale-105"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <p className="text-xs font-medium text-[#176B50] mb-1.5">
                        <span>{item.location}</span>
                        <span aria-hidden="true" className="text-[#C6A15B]"> · </span>
                        <span className="text-[#8C6A2B]">{item.date}</span>
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[#202722] leading-snug group-hover:text-[#123D32] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#4E5952] mt-2 leading-relaxed">{item.caption}</p>
                    </div>
                  </div>
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>
        )}

        {filter !== 'photo' && (
          <div className={filter === 'all' ? 'mt-12 pt-10 border-t border-[#F2EDE2]' : ''}>
            {filter === 'all' && (
              <div className="flex items-center gap-2.5 mb-6">
                <span aria-hidden="true" className="h-px w-6 bg-[#C6A15B]" />
                <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#8C6A2B]">
                  On-Site Video Recordings
                </p>
              </div>
            )}
            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {videoItems.map((item) => (
                <StaggerCard key={item.id}>
                  <article className="group h-full rounded-3xl overflow-hidden border border-[#123D32]/12 bg-white shadow-[0_16px_38px_-22px_rgba(18,61,50,0.2)] hover:border-[#C6A15B]/45 transition-all duration-300 flex flex-col">
                    <div className="relative aspect-video bg-[#123D32] overflow-hidden">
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
                        className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#123D32]/85 hover:bg-[#123D32] border border-[#C6A15B]/45 text-white text-xs font-semibold backdrop-blur-sm transition-colors"
                      >
                        <Play className="w-3.5 h-3.5 text-[#DFC07C]" />
                        <span>Expand</span>
                      </button>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-medium text-[#176B50] mb-1.5">
                          <span>{item.location}</span>
                          <span aria-hidden="true" className="text-[#C6A15B]"> · </span>
                          <span className="text-[#8C6A2B]">{item.date}</span>
                        </p>
                        <h3 className="font-display text-xl font-semibold text-[#202722] leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#4E5952] mt-2 leading-relaxed">
                          {item.caption}
                        </p>
                      </div>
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
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#0A231C]/82 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden border border-[#C6A15B]/35 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#F2EDE2]">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#176B50] font-semibold">
                    {selectedItem.location} · {selectedItem.date}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#202722]">
                    {selectedItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close media viewer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#123D32]/15 text-[#202722] hover:bg-[#FAF8F2] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-[#0B261F] flex items-center justify-center max-h-[70vh]">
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

              <div className="px-6 py-4 bg-[#FAF8F2] border-t border-[#F2EDE2]">
                <p className="text-sm text-[#4E5952]">{selectedItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
