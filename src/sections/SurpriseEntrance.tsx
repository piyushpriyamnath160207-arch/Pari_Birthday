import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

interface SurpriseEntranceProps {
  onOpen: () => void;
}

interface BurstParticle {
  id: number;
  x: number;
  y: number;
  scale: number;
  rotate: number;
  delay: number;
  color: string;
  isHeart: boolean;
}

export function SurpriseEntrance({ onOpen }: SurpriseEntranceProps) {
  const [opening, setOpening] = useState(false);

  const burst = useMemo<BurstParticle[]>(() => {
    const colors = ['#d95d84', '#f2a6c2', '#f2d59b', '#c9b5e8', '#fff5f8'];
    return Array.from({ length: 28 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 28 + (Math.random() - 0.5) * 0.25;
      const dist = 120 + (i % 5) * 48;
      return {
        id: i,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 60,
        scale: 0.7 + (i % 4) * 0.3,
        rotate: (i % 2 === 0 ? 1 : -1) * (25 + (i % 5) * 18),
        delay: (i % 4) * 0.04,
        color: colors[i % colors.length],
        isHeart: i % 3 !== 0,
      };
    });
  }, []);

  const stars = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        left: `${(i * 19.7 + 3) % 97}%`,
        top: `${(i * 13.3 + 5) % 94}%`,
        size: 2 + (i % 3) * 1.4,
        delay: `${(i % 7) * 0.5}s`,
        dur: `${2.8 + (i % 5) * 0.8}s`,
      })),
    []
  );

  const handleOpenClick = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => {
      onOpen();
    }, 1550);
  };

  return (
    <motion.section
      key="surprise-entrance"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-5 py-10"
      style={{
        background:
          'radial-gradient(circle at 22% 18%, rgba(217,93,132,0.34), transparent 46%), radial-gradient(circle at 80% 78%, rgba(169,131,222,0.32), transparent 50%), linear-gradient(150deg, #271232 0%, #3d1c4b 45%, #5b2858 80%, #3c183c 100%)',
      }}
    >
      {/* Twinkling starfield */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {stars.map((s) => (
          <span
            key={s.id}
            className="star-twinkle absolute rounded-full bg-[#fff3e2]"
            style={
              {
                left: s.left,
                top: s.top,
                width: s.size,
                height: s.size,
                '--twinkle-delay': s.delay,
                '--twinkle-duration': s.dur,
                boxShadow: '0 0 8px rgba(242,213,155,0.75)',
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Heading copy */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: opening ? 0 : 1, y: opening ? -14 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 text-center mb-10 sm:mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#f2d59b]/30 text-[#f7e1ba] text-xs uppercase tracking-[0.26em] backdrop-blur-sm mb-5">
          <Sparkles className="w-3.5 h-3.5" />
          A Birthday Letter For You
        </div>

        <h1 className="font-editorial text-5xl sm:text-6xl md:text-7xl text-[#fff9f5] font-medium tracking-tight drop-shadow-[0_4px_24px_rgba(217,93,132,0.4)]">
          Hey Pari... <span className="inline-block animate-pulse">❤️</span>
        </h1>
        <p className="mt-3 font-editorial italic text-xl sm:text-2xl text-[#f7dbe6]/90">
          Someone has something special for you.
        </p>
      </motion.div>

      {/* 3D Animated Envelope */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Burst particles when opening */}
        <AnimatePresence>
          {opening && (
            <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 z-40">
              {burst.map((p) => (
                <motion.div
                  key={p.id}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
                  animate={{
                    x: p.x,
                    y: p.y,
                    scale: p.scale,
                    opacity: [1, 1, 0],
                    rotate: p.rotate,
                  }}
                  transition={{
                    duration: 1.35,
                    delay: p.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ color: p.color }}
                >
                  {p.isHeart ? (
                    <Heart className="w-5 h-5 fill-current drop-shadow-[0_0_8px_rgba(242,213,155,0.65)]" />
                  ) : (
                    <Sparkles className="w-4 h-4 drop-shadow-[0_0_8px_rgba(242,213,155,0.9)]" />
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Soft glowing halo behind envelope */}
        <motion.div
          animate={{
            scale: opening ? 1.55 : [1, 1.07, 1],
            opacity: opening ? 0.85 : [0.45, 0.7, 0.45],
          }}
          transition={
            opening
              ? { duration: 1.1, ease: 'easeOut' }
              : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[400px] h-[240px] rounded-full bg-gradient-to-r from-[#d95d84]/45 via-[#f2d59b]/35 to-[#c9b5e8]/45 blur-3xl pointer-events-none"
        />

        {/* Envelope body */}
        <motion.div
          onClick={handleOpenClick}
          role="button"
          tabIndex={0}
          aria-label="Open birthday envelope"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleOpenClick();
          }}
          whileHover={opening ? undefined : { y: -6, scale: 1.02 }}
          animate={opening ? { y: 24, scale: 1.05 } : { y: [0, -5, 0] }}
          transition={
            opening
              ? { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
              : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
          }
          className="perspective-1200 relative w-[300px] h-[200px] sm:w-[370px] sm:h-[240px] cursor-pointer select-none"
        >
          {/* Back interior wall */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#eed6df] to-[#dfc0cf] shadow-[0_28px_80px_rgba(18,4,26,0.55)] border border-[#f2d59b]/50 overflow-hidden" />

          {/* Rising love letter card inside */}
          <motion.div
            animate={
              opening
                ? { y: -115, scale: 1.04, opacity: 1 }
                : { y: 0, scale: 0.96, opacity: 0.95 }
            }
            transition={{ duration: 0.9, delay: opening ? 0.25 : 0, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-4 top-4 bottom-4 rounded-xl bg-gradient-to-br from-[#fffdf9] to-[#fdf1f5] border border-[#f2d59b]/60 shadow-md flex flex-col items-center justify-center px-5 text-center z-10"
          >
            <p className="font-flourish text-3xl sm:text-4xl text-[#d95d84]">For My Pari</p>
            <p className="mt-1 font-editorial italic text-sm sm:text-base text-[#6e5078]">
              With all my love, today & always
            </p>
          </motion.div>

          {/* Left & Right envelope folds */}
          <div
            className="absolute inset-0 z-20 rounded-2xl pointer-events-none"
            style={{
              background:
                'linear-gradient(135deg, #fbeaf0 0%, #f5dce5 100%)',
              clipPath: 'polygon(0 0, 50% 54%, 0 100%)',
            }}
          />
          <div
            className="absolute inset-0 z-20 rounded-2xl pointer-events-none"
            style={{
              background:
                'linear-gradient(225deg, #f9e4ec 0%, #f1d3df 100%)',
              clipPath: 'polygon(100% 0, 50% 54%, 100% 100%)',
            }}
          />

          {/* Bottom triangle fold */}
          <div
            className="absolute inset-0 z-20 rounded-2xl pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, #fff6f9 0%, #f3d7e2 100%)',
              clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
              boxShadow: 'inset 0 2px 10px rgba(217,93,132,0.12)',
            }}
          />

          {/* Subtle gold trim along envelope bottom edge */}
          <div className="absolute inset-0 z-20 rounded-2xl border border-[#f2d59b]/55 pointer-events-none" />

          {/* Top Flap (3D hinged!) */}
          <motion.div
            animate={opening ? { rotateX: -175 } : { rotateX: 0 }}
            transition={{ duration: 0.72, ease: [0.34, 1.26, 0.64, 1] }}
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
            }}
            className={`absolute top-0 inset-x-0 h-[56%] ${opening ? 'z-0' : 'z-30'}`}
          >
            <div
              className="absolute inset-0 rounded-t-2xl"
              style={{
                background: 'linear-gradient(180deg, #fff1f5 0%, #f3d0de 100%)',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                backfaceVisibility: 'hidden',
                boxShadow: '0 8px 20px rgba(44,22,56,0.16)',
              }}
            />
          </motion.div>

          {/* Glowing Wax Heart Seal */}
          <motion.div
            animate={
              opening
                ? { scale: 0, opacity: 0, rotate: 20 }
                : { scale: [1, 1.07, 1], opacity: 1 }
            }
            transition={
              opening
                ? { duration: 0.3 }
                : { duration: 2.1, repeat: Infinity, ease: 'easeInOut' }
            }
            className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-30 flex items-center justify-center w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full"
            style={{
              background:
                'radial-gradient(circle at 35% 30%, #f48fb1 0%, #c9416e 55%, #8f2249 100%)',
              boxShadow:
                '0 8px 26px rgba(217,93,132,0.55), 0 0 0 4px rgba(242,213,155,0.45), inset 0 2px 6px rgba(255,255,255,0.35)',
            }}
          >
            <Heart className="w-7 h-7 sm:w-8 sm:h-8 text-[#fff5f8] fill-[#fff5f8]" />
          </motion.div>
        </motion.div>

        {/* CTA Button */}
        <motion.button
          type="button"
          onClick={handleOpenClick}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: opening ? 0 : 1, y: opening ? 10 : 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="mt-10 sm:mt-12 inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#d95d84] via-[#c95384] to-[#a259b5] text-[#fff9f5] font-medium tracking-wider uppercase text-xs sm:text-sm shadow-[0_14px_40px_rgba(217,93,132,0.45)] border border-[#f2d59b]/55 hover:shadow-[0_18px_48px_rgba(217,93,132,0.6)] transition-shadow"
        >
          <Heart className="w-4 h-4 fill-current" />
          Open Your Surprise
        </motion.button>
      </div>
    </motion.section>
  );
}
