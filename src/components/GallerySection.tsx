import { useState, useEffect } from 'react';
import { Play, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/trustData';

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
      className="relative overflow-hidden py-14 sm:py-16 border-b border-[#E3DDD0] bg-white"
    >
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[#14532D] mb-2.5">
              Field Archive · Photo &amp; Video Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E1E14] leading-[1.15] tracking-tight">
              Real drives across government schools in Chikkamagaluru.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter field media"
            className="inline-flex items-center gap-1 p-1 bg-[#FAF8F3] border border-[#DED6C8] rounded-xl shadow-xs self-start"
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
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 min-h-[38px] ${
                    active
                      ? 'bg-[#14532D] text-white shadow-xs font-semibold'
                      : 'text-[#45564A] hover:text-[#0E1E14]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filter !== 'video' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {photoItems.map((item) => (
              <article
                key={item.id}
                className="group rounded-2xl overflow-hidden border border-[#E2DDD2] bg-[#FAF8F3]/60 shadow-[0_10px_26px_-16px_rgba(14,30,20,0.16)] hover:shadow-[0_18px_36px_-16px_rgba(14,30,20,0.22)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[#EFF5EC] overflow-hidden">
                  {!failedImages[item.id] ? (
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-[#45564A]">
                      {item.title}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    aria-label={`Inspect ${item.title} in full view`}
                    className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#071E11]/75 hover:bg-[#071E11]/95 text-white transition-colors"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <p className="text-xs text-[#45564A] mb-1.5">
                      <span>{item.location}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.date}</span>
                    </p>
                    <h3 className="font-display text-lg font-semibold text-[#0E1E14] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#45564A] mt-2 leading-relaxed">{item.caption}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {filter !== 'photo' && (
          <div className={filter === 'all' ? 'mt-8 pt-8 border-t border-[#ECE6DA]' : ''}>
            {filter === 'all' && (
              <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[#EA580C] mb-5">
                On-Site Video Recordings
              </p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {videoItems.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl overflow-hidden border border-[#E2DDD2] bg-white shadow-[0_12px_28px_-16px_rgba(14,30,20,0.16)] flex flex-col"
                >
                  <div className="relative aspect-video bg-[#071E11] overflow-hidden">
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
                      className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#071E11]/80 hover:bg-[#071E11] text-white text-xs font-medium transition-colors"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Expand</span>
                    </button>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#45564A] mb-1.5">
                        <span>{item.location}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{item.date}</span>
                      </p>
                      <h3 className="font-display text-lg font-semibold text-[#0E1E14] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#45564A] mt-2 leading-relaxed">{item.caption}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden border border-[#DED6C8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#ECE6DA]">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#45564A]">
                  {selectedItem.location} · {selectedItem.date}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#0E1E14]">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close media viewer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DED6C8] text-[#0E1E14] hover:bg-[#FAF8F3]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#071E11] flex items-center justify-center max-h-[70vh]">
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

            <div className="px-5 py-4 bg-[#FAF8F3] border-t border-[#ECE6DA]">
              <p className="text-sm text-[#45564A]">{selectedItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
