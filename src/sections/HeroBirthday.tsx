import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, Heart, Cake } from 'lucide-react';
import { HERO_PORTRAIT, CENTRAL_MESSAGE, type PhotoItem } from '../data/storyData';
import { SafeImage } from '../components/SafeImage';

interface HeroBirthdayProps {
  onExplore: () => void;
  onInspectPhoto: (photo: PhotoItem) => void;
}

const BALLOONS = [
  { left: '6%', top: '18%', size: 46, color: 'rgba(247, 198, 217, 0.72)', delay: 0, dur: 6.8 },
  { left: '14%', top: '62%', size: 36, color: 'rgba(232, 223, 245, 0.78)', delay: 1.2, dur: 7.4 },
  { right: '8%', top: '16%', size: 42, color: 'rgba(242, 213, 155, 0.56)', delay: 0.7, dur: 6.2 },
  { right: '13%', top: '68%', size: 50, color: 'rgba(230, 134, 165, 0.5)', delay: 1.8, dur: 8.1 },
];

export function HeroBirthday({ onExplore, onInspectPhoto }: HeroBirthdayProps) {
  return (
    <section
      id="celebration"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden px-5 sm:px-8 py-14 md:py-16"
      style={{
        background:
          'radial-gradient(circle at 15% 20%, rgba(250,220,230,0.88), transparent 48%), radial-gradient(circle at 86% 14%, rgba(232,223,245,0.82), transparent 46%), radial-gradient(circle at 75% 88%, rgba(242,213,155,0.28), transparent 44%), linear-gradient(180deg, #fff9f5 0%, #fdf2f6 52%, #f8effa 100%)',
      }}
    >
      {/* Floating dreamy balloons */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {BALLOONS.map((b, idx) => (
          <motion.div
            key={idx}
            initial={{ y: 0 }}
            animate={{ y: [-14, 16, -14], x: [-5, 6, -5] }}
            transition={{
              duration: b.dur,
              delay: b.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="hidden sm:flex flex-col items-center absolute opacity-80"
            style={{ left: b.left, right: b.right, top: b.top }}
          >
            <div
              className="rounded-full shadow-inner backdrop-blur-[1px]"
              style={{
                width: b.size,
                height: b.size * 1.18,
                background: `radial-gradient(circle at 30% 28%, rgba(255,255,255,0.85), ${b.color} 55%, rgba(217,93,132,0.18) 100%)`,
                border: '1px solid rgba(255,255,255,0.65)',
              }}
            />
            <div className="w-[1px] h-16 bg-gradient-to-b from-[#d4a052]/55 to-transparent" />
          </motion.div>
        ))}

        {/* Soft blurred romantic orbs */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#fadce6]/55 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-[#e8dff5]/65 blur-3xl" />
      </div>

      {/* Main content layout */}
      <div className="relative z-10 max-w-6xl w-full mx-auto grid md:grid-cols-12 gap-10 md:gap-8 lg:gap-10 items-center">
        {/* Left copy column */}
        <div className="md:col-span-7 text-center md:text-left order-2 md:order-1">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-sm border border-[#f2d59b]/70 text-[#b07633] text-xs uppercase tracking-[0.24em] shadow-sm mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Today Is All About You
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.2rem] font-semibold leading-[1.03] tracking-tight text-[#2c1638]"
          >
            <span className="block text-rose-gradient">HAPPY</span>
            <span className="block">BIRTHDAY,</span>
            <span className="inline-flex items-center gap-3 flex-wrap justify-center md:justify-start">
              <span className="font-flourish font-normal text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#d95d84] tracking-normal pr-1">
                Pari!
              </span>
              <motion.span
                animate={{ scale: [1, 1.18, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="text-4xl sm:text-5xl"
              >
                ❤️
              </motion.span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.22, duration: 0.75 }}
            className="mt-5 font-editorial italic text-2xl sm:text-3xl text-[#63386d]"
          >
            To the most beautiful part of my life.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.32, duration: 0.75 }}
            className="mt-5 max-w-xl mx-auto md:mx-0 text-sm sm:text-base leading-relaxed text-[#6e5078]"
          >
            {CENTRAL_MESSAGE}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.44, duration: 0.75 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
          >
            <button
              type="button"
              onClick={onExplore}
              className="group whitespace-nowrap shrink-0 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#d95d84] to-[#9b5eb8] text-white text-xs sm:text-sm font-medium uppercase tracking-[0.16em] shadow-[0_14px_34px_rgba(217,93,132,0.32)] hover:shadow-[0_18px_42px_rgba(217,93,132,0.45)] hover:-translate-y-0.5 transition-all"
            >
              Explore Our Story
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </button>

            <div className="whitespace-nowrap inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#8d5c7c]">
              <Heart className="w-3.5 h-3.5 fill-[#d95d84] text-[#d95d84]" />
              Since 2 August 2023
            </div>
          </motion.div>
        </div>

        {/* Right portrait column — Arched Editorial Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-5 flex justify-center order-1 md:order-2"
        >
          <div className="relative w-full max-w-[300px] sm:max-w-[330px] md:max-w-[340px] lg:max-w-[385px]">
            {/* Glowing backdrop aura */}
            <div className="absolute -inset-5 rounded-t-full rounded-b-[2.5rem] bg-gradient-to-tr from-[#f7c6d9]/60 via-[#f2d59b]/35 to-[#c9b5e8]/55 blur-2xl" />

            {/* Outer delicate gold arch outline */}
            <div className="relative p-3 sm:p-3.5 rounded-t-full rounded-b-[2.2rem] bg-white/75 backdrop-blur-sm border border-[#f2d59b]/80 shadow-[0_28px_70px_rgba(44,22,56,0.16)]">
              <div
                onClick={() => onInspectPhoto(HERO_PORTRAIT)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onInspectPhoto(HERO_PORTRAIT);
                }}
                aria-label="Open Pari's birthday portrait"
                style={{ aspectRatio: HERO_PORTRAIT.aspect }}
                className="group relative w-full overflow-hidden rounded-t-full rounded-b-[1.6rem] cursor-pointer"
              >
                <SafeImage
                  src={HERO_PORTRAIT.src}
                  alt={HERO_PORTRAIT.alt}
                  objectPosition={HERO_PORTRAIT.objectPosition}
                  eager
                  className="group-hover:scale-[1.04] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2c1638]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-5">
                  <span className="px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-sm text-xs tracking-widest uppercase text-[#3f1f4c]">
                    View Portrait
                  </span>
                </div>
              </div>
            </div>

            {/* Floating glowing birthday cake emblem */}
            <motion.div
              animate={{ y: [-5, 6, -5], rotate: [-2, 2, -2] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-5 -left-4 sm:-left-8 flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/92 backdrop-blur-md border border-[#f2d59b]/80 shadow-[0_14px_34px_rgba(44,22,56,0.14)]"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#fadce6] to-[#f2d59b]/70 text-[#b04b72]">
                <Cake className="w-5 h-5" />
              </span>
              <div className="text-left">
                <p className="font-hand text-xl leading-none text-[#2c1638]">Happy Birthday</p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#9b6a86] mt-0.5">
                  My Dearest Pari
                </p>
              </div>
            </motion.div>

            {/* Tiny golden sparkle accent */}
            <motion.div
              animate={{ scale: [0.9, 1.25, 0.9], rotate: [0, 18, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-3 -right-2 sm:-right-4 w-11 h-11 rounded-full bg-gradient-to-br from-[#f2d59b] to-[#d4a052] flex items-center justify-center text-white shadow-[0_8px_24px_rgba(212,160,82,0.45)]"
            >
              <Sparkles className="w-5 h-5" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
