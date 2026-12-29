import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import type { PhotoItem } from '../data/storyData';

interface LightboxModalProps {
  photos: PhotoItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const activePhoto = isOpen ? photos[activeIndex] : null;
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [activeIndex, activePhoto?.id]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft')
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activePhoto && activeIndex !== null && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          className="fixed inset-0 z-[150] flex items-center justify-center bg-[#1b0d24]/88 backdrop-blur-md p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex items-center justify-center w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 backdrop-blur-sm transition"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Counter badge */}
          <div className="absolute top-5 left-5 sm:top-7 sm:left-7 z-20 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/90 text-xs tracking-widest uppercase backdrop-blur-sm">
            {activeIndex + 1} / {photos.length}
          </div>

          {/* Prev / Next arrows */}
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex - 1 + photos.length) % photos.length);
                }}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 text-white border border-white/20 backdrop-blur-sm transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex + 1) % photos.length);
                }}
                aria-label="Next photo"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 text-white border border-white/20 backdrop-blur-sm transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Polaroid lightbox card */}
          <motion.div
            key={activePhoto.id}
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', damping: 26, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[92vw] sm:max-w-[78vw] md:max-w-[680px] w-full bg-[#fffaf6] p-3 pb-5 sm:p-4 sm:pb-6 rounded-2xl shadow-[0_32px_90px_rgba(0,0,0,0.55)] border border-[#f2d59b]/40"
          >
            <div className="relative flex items-center justify-center max-h-[68vh] w-full overflow-hidden rounded-xl bg-[#f7ebf0]">
              {imgError ? (
                <div className="flex flex-col items-center justify-center py-20 text-[#8e5778]">
                  <Heart className="w-10 h-10 mb-2 opacity-60" />
                  <p className="font-editorial italic text-base">A cherished memory</p>
                </div>
              ) : (
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  onError={() => setImgError(true)}
                  className="max-h-[68vh] w-auto max-w-full object-contain rounded-xl"
                />
              )}
            </div>

            <div className="mt-4 px-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <p className="font-hand text-2xl sm:text-[26px] text-[#351e3e] leading-snug">
                {activePhoto.caption}
              </p>
              {activePhoto.dateNote && (
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#b46d87] shrink-0">
                  <Heart className="w-3 h-3 fill-[#d95d84] text-[#d95d84]" />
                  {activePhoto.dateNote}
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
