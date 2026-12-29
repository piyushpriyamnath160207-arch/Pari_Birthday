import { useEffect, useState, useRef } from 'react';
import { motion, useSpring, AnimatePresence } from 'framer-motion';

interface TrailHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

export function HeartCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [trail, setTrail] = useState<TrailHeart[]>([]);
  const lastSpawnRef = useRef(0);
  const counterRef = useRef(0);

  const springConfig = { damping: 26, stiffness: 320, mass: 0.45 };
  const x = useSpring(-100, springConfig);
  const y = useSpring(-100, springConfig);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const colors = ['#d95d84', '#e686a5', '#c9b5e8', '#d4a052'];

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('button, a, [role="button"], input, textarea')
      );
      setHovering(isInteractive);

      const now = performance.now();
      if (now - lastSpawnRef.current > 110) {
        lastSpawnRef.current = now;
        const id = ++counterRef.current;
        const newHeart: TrailHeart = {
          id,
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          size: 7 + Math.random() * 5,
          color: colors[id % colors.length],
        };
        setTrail((prev) => [...prev.slice(-7), newHeart]);
        window.setTimeout(() => {
          setTrail((prev) => prev.filter((item) => item.id !== id));
        }, 720);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200]">
      <AnimatePresence>
        {trail.map((h) => (
          <motion.svg
            key={h.id}
            viewBox="0 0 24 24"
            initial={{ opacity: 0.72, scale: 0.5, x: h.x - h.size / 2, y: h.y - h.size / 2 }}
            animate={{ opacity: 0, scale: 1.2, y: h.y - 26 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            style={{ width: h.size, height: h.size, color: h.color }}
            className="fixed top-0 left-0"
          >
            <path
              fill="currentColor"
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          </motion.svg>
        ))}
      </AnimatePresence>

      <motion.div
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovering ? 1.38 : 1,
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 flex items-center justify-center"
      >
        <div
          className={`w-7 h-7 rounded-full border transition-colors duration-200 flex items-center justify-center ${
            hovering
              ? 'border-[#d95d84] bg-[#fadce6]/35'
              : 'border-[#d95d84]/45 bg-white/10'
          }`}
        >
          <svg viewBox="0 0 24 24" className="w-3 h-3 text-[#d95d84]">
            <path
              fill="currentColor"
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
