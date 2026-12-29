import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

interface LoadingScreenProps {
  visible: boolean;
}

export function LoadingScreen({ visible }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-gradient-to-br from-[#fff5f8] via-[#f4e8fa] to-[#fff9f2]"
        >
          <motion.div
            animate={{ scale: [1, 1.12, 1, 1.07, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="relative flex items-center justify-center w-24 h-24 rounded-full bg-white/70 shadow-[0_12px_40px_rgba(217,93,132,0.18)] border border-[#f2d59b]/60"
          >
            <Heart className="w-10 h-10 text-[#d95d84] fill-[#f7c6d9]" strokeWidth={1.6} />
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-[-6px] rounded-full border border-dashed border-[#d4a052]/60"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mt-7 font-editorial italic text-2xl sm:text-3xl text-[#3f1f4c] tracking-wide"
          >
            Preparing something special for Pari
          </motion.p>

          <div className="mt-5 w-44 h-[2px] rounded-full bg-[#e8dff5] overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.35, repeat: Infinity, ease: 'easeInOut' }}
              className="w-2/3 h-full rounded-full bg-gradient-to-r from-[#f7c6d9] via-[#d95d84] to-[#d4a052]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
