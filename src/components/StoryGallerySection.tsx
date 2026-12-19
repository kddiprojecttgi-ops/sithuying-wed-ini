import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Heart, X } from 'lucide-react';
import { weddingConfig, type Language } from '../weddingConfig';
import { uiStrings } from '../strings';
import { FloralDivider } from './BotanicalDecor';

interface StoryGallerySectionProps {
  language: Language;
}

export const StoryGallerySection: React.FC<StoryGallerySectionProps> = ({ language }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();
  const t = uiStrings[language];
  const photos = weddingConfig.gallery;

  const markError = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <section
      id="story"
      className="border-b border-white/40 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Photo Gallery */}
        <div id="gallery">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface mx-auto max-w-2xl rounded-3xl px-6 py-8 text-center sm:px-10"
          >
            <h2 className="font-serif text-3xl font-medium text-[#261814] sm:text-4xl lg:text-5xl text-balance">
              {t.story.galleryTitle}
            </h2>
            <FloralDivider className="mx-auto my-5 h-5 w-44" />
            <p className="text-xs text-[#4A3832] sm:text-sm">
              {t.story.galleryHint}
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="glass-image-frame group relative w-full overflow-hidden rounded-3xl p-2.5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_26px_54px_-18px_rgba(62,38,30,0.28)] focus-visible:ring-2 focus-visible:ring-[#7A5622] cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white/30">
                  {!failedImages[photo.id] ? (
                    <img
                      src={photo.src}
                      alt={photo.alt[language]}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => markError(photo.id)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-white/40 to-[#E8C5C8]/40 p-4">
                      <Heart className="h-7 w-7 text-[#7A5622]" aria-hidden="true" />
                    </div>
                  )}
                </div>

                {/* Caption & Fullscreen Indicator */}
                <div className="flex items-center justify-between gap-3 px-2.5 pt-3 pb-1">
                  <span className="truncate font-serif text-base font-medium text-[#261814]">
                    {photo.caption[language]}
                  </span>
                  <Expand
                    className="h-4 w-4 shrink-0 text-[#7A5622] transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Smoked Glass Fullscreen Lightbox (portaled to body above sticky header & floating controls) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedIndex !== null && photos[selectedIndex] && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                role="dialog"
                aria-modal="true"
                aria-label={photos[selectedIndex].caption[language]}
                className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#1E1412]/78 px-4 pt-20 pb-36 backdrop-blur-2xl sm:px-8"
                onClick={closeLightbox}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    closeLightbox();
                  }}
                  aria-label={t.story.closeLightbox}
                  className="absolute right-4 top-5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-white/18 text-[#FDF9F4] backdrop-blur-xl transition-colors hover:bg-white/30 sm:right-6 sm:top-6 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrev();
                  }}
                  aria-label={t.story.prevPhoto}
                  className="absolute bottom-20 left-4 z-20 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/35 bg-white/18 text-[#FDF9F4] backdrop-blur-xl transition-colors hover:bg-white/30 sm:left-6 cursor-pointer"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNext();
                  }}
                  aria-label={t.story.nextPhoto}
                  className="absolute bottom-20 right-4 z-20 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/35 bg-white/18 text-[#FDF9F4] backdrop-blur-xl transition-colors hover:bg-white/30 sm:right-6 cursor-pointer"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>

                <motion.div
                  key={photos[selectedIndex].id}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-4xl text-center"
                >
                  <div className="inline-block rounded-2xl border border-white/25 bg-white/10 p-2 backdrop-blur-xl shadow-2xl">
                    <img
                      src={photos[selectedIndex].src}
                      alt={photos[selectedIndex].alt[language]}
                      referrerPolicy="no-referrer"
                      className="mx-auto max-h-[58vh] w-auto rounded-xl object-contain sm:max-h-[64vh]"
                    />
                  </div>
                  <div className="mt-4 flex flex-col items-center gap-1 text-[#FDF9F4]">
                    <p className="font-serif text-xl sm:text-2xl">
                      {photos[selectedIndex].caption[language]}
                    </p>
                    <p className="text-xs tracking-widest uppercase text-[#E6CFA0] tabular-nums">
                      {selectedIndex + 1} / {photos.length}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};
