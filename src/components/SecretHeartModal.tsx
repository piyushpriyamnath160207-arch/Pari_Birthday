import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Heart } from 'lucide-react';
import { SECRET_NOTE } from '../data/storyData';

interface SecretHeartModalProps {
  open: boolean;
  onClose: () => void;
}

export function SecretHeartModal({ open, onClose }: SecretHeartModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="secret-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[160] flex items-center justify-center bg-[#23102d]/70 backdrop-blur-md p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Secret romantic message"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ type: 'spring', damping: 24, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full rounded-3xl bg-gradient-to-br from-[#fffaf6] via-[#fdf0f6] to-[#f4ecfb] p-8 sm:p-10 shadow-[0_30px_80px_rgba(25,8,34,0.45)] border border-[#f2d59b]/60 text-center"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close secret message"
              className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-[#70537a] hover:bg-[#fadce6]/60 transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mx-auto w-14 h-14 rounded-full bg-gradient-to-br from-[#fadce6] to-[#e8dff5] flex items-center justify-center shadow-inner mb-5">
              <Heart className="w-7 h-7 text-[#d95d84] fill-[#d95d84]" />
            </div>

            <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.24em] text-[#b88035] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Secret Note
            </div>

            <h3 className="font-editorial text-3xl text-[#2c1638] mb-4">
              {SECRET_NOTE.title}
            </h3>

            <p className="font-editorial italic text-xl leading-relaxed text-[#4f3159]">
              “{SECRET_NOTE.message}”
            </p>

            <p className="mt-6 font-hand text-2xl text-[#d95d84]">
              {SECRET_NOTE.signoff}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
