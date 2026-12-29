import { motion } from 'framer-motion';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';

interface FinalSurpriseProps {
  onReplay: () => void;
  onOpenSecret: () => void;
}

export function FinalSurprise({ onReplay, onOpenSecret }: FinalSurpriseProps) {
  return (
    <section
      id="final-surprise"
      className="relative min-h-[90vh] flex flex-col items-center justify-center px-5 sm:px-8 py-24 overflow-hidden text-center text-[#fff9f5]"
      style={{
        background:
          'radial-gradient(circle at 50% 42%, rgba(217,93,132,0.34), transparent 50%), linear-gradient(180deg, #2b153c 0%, #3e1948 52%, #24102e 100%)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-2xl mx-auto"
      >
        {/* Radiant beating heart centerpiece */}
        <div className="relative mx-auto w-28 h-28 flex items-center justify-center mb-10">
          <motion.span
            animate={{ scale: [1, 1.55, 1], opacity: [0.45, 0, 0.45] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
            className="absolute inset-0 rounded-full border border-[#f7c6d9]/60"
          />
          <motion.span
            animate={{ scale: [1, 1.32, 1], opacity: [0.55, 0.1, 0.55] }}
            transition={{ duration: 2.2, delay: 0.35, repeat: Infinity, ease: 'easeOut' }}
            className="absolute inset-2 rounded-full bg-[#d95d84]/35 blur-md"
          />
          <motion.div
            animate={{ scale: [1, 1.14, 1, 1.07, 1] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-20 h-20 rounded-full bg-gradient-to-br from-[#fadce6] via-[#d95d84] to-[#913063] flex items-center justify-center shadow-[0_0_48px_rgba(217,93,132,0.65)] border border-[#f2d59b]/60"
          >
            <Heart className="w-9 h-9 text-white fill-white" />
          </motion.div>
        </div>

        <h2 className="font-editorial text-5xl sm:text-6xl md:text-7xl font-medium leading-[1.08] tracking-tight">
          Happy Birthday,{' '}
          <span className="block sm:inline font-flourish font-normal text-6xl sm:text-7xl md:text-8xl text-[#f7c6d9]">
            My Love!
          </span>{' '}
          <span className="inline-block">❤️</span>
        </h2>

        <p className="mt-6 font-editorial italic text-2xl sm:text-3xl text-[#f7e1ba]">
          Thank you for coming into my life, Pari.
        </p>

        <p className="mt-3 text-base sm:text-lg text-[#e7d4f0]">
          With all my love, today and always.
        </p>

        <motion.button
          type="button"
          onClick={onReplay}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="mt-11 inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white/14 hover:bg-white/22 backdrop-blur-md border border-[#f2d59b]/65 text-[#fff9f5] text-xs sm:text-sm font-medium uppercase tracking-[0.2em] shadow-[0_14px_38px_rgba(0,0,0,0.28)] transition"
        >
          <RotateCcw className="w-4 h-4" />
          Play Our Memories Again
        </motion.button>
      </motion.div>

      {/* Quiet Footer with Secret Heart Hint */}
      <footer className="relative z-10 mt-20 pt-6 border-t border-white/10 w-full max-w-md flex flex-col items-center gap-2 text-xs text-[#cbb5d9]/80">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#f2d59b]" />
          <span>Made with endless love exclusively for Pari</span>
        </div>
        <button
          type="button"
          onClick={onOpenSecret}
          className="mt-1 inline-flex items-center gap-1.5 text-[11px] tracking-widest uppercase text-[#f7c6d9]/75 hover:text-[#f7e1ba] transition"
        >
          <Heart className="w-3 h-3 fill-[#e686a5] text-[#e686a5]" />
          Found the secret heart?
        </button>
      </footer>
    </section>
  );
}
