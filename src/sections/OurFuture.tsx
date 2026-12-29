import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, MoonStar } from 'lucide-react';
import { FUTURE_PHOTO, type PhotoItem } from '../data/storyData';
import { SafeImage } from '../components/SafeImage';

interface OurFutureProps {
  onInspectPhoto: (photo: PhotoItem) => void;
}

export function OurFuture({ onInspectPhoto }: OurFutureProps) {
  const stars = useMemo(
    () =>
      Array.from({ length: 68 }, (_, i) => ({
        id: i,
        left: `${(i * 17.3 + 2) % 98}%`,
        top: `${(i * 11.7 + 3) % 95}%`,
        size: 1.5 + (i % 4) * 0.9,
        delay: `${(i % 9) * 0.45}s`,
        duration: `${2.6 + (i % 5) * 0.9}s`,
      })),
    []
  );

  return (
    <section
      id="our-future"
      className="relative py-28 sm:py-36 px-5 sm:px-8 overflow-hidden text-[#fff9f5]"
      style={{
        background:
          'radial-gradient(circle at 75% 18%, rgba(217,93,132,0.28), transparent 44%), radial-gradient(circle at 20% 80%, rgba(154,114,209,0.28), transparent 46%), linear-gradient(180deg, #251133 0%, #1c0f2d 50%, #2b153c 100%)',
      }}
    >
      {/* Twinkling starfield */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {stars.map((s) => (
          <span
            key={s.id}
            className="star-twinkle absolute rounded-full bg-[#fff5e4]"
            style={
              {
                left: s.left,
                top: s.top,
                width: s.size,
                height: s.size,
                '--twinkle-delay': s.delay,
                '--twinkle-duration': s.duration,
                boxShadow:
                  s.size > 3 ? '0 0 10px rgba(242,213,155,0.85)' : 'none',
              } as React.CSSProperties
            }
          />
        ))}

        {/* Two subtle shooting stars */}
        <span
          className="shooting-star absolute top-[14%] right-[8%] w-28 h-[2px] rounded-full bg-gradient-to-l from-[#fff5dc] via-[#f2d59b]/60 to-transparent"
          style={{ animationDelay: '1.5s' }}
        />
        <span
          className="shooting-star absolute top-[40%] right-[-2%] w-24 h-[1.5px] rounded-full bg-gradient-to-l from-[#fadce6] via-[#f7c6d9]/50 to-transparent"
          style={{ animationDelay: '6s' }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-center">
        {/* Dreamy Couple Photo (couple-08: looking together toward the golden horizon) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.95 }}
          className="md:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-[360px]">
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-[#d95d84]/40 via-[#f2d59b]/25 to-[#9c70d6]/40 blur-3xl" />

            <div
              onClick={() => onInspectPhoto(FUTURE_PHOTO)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onInspectPhoto(FUTURE_PHOTO);
              }}
              aria-label="Open future vision photograph"
              className="group relative p-3 rounded-[2rem] bg-white/10 backdrop-blur-md border border-[#f2d59b]/45 shadow-[0_28px_80px_rgba(0,0,0,0.45)] cursor-pointer"
            >
              <div
                style={{ aspectRatio: FUTURE_PHOTO.aspect }}
                className="relative w-full overflow-hidden rounded-[1.5rem]"
              >
                <SafeImage
                  src={FUTURE_PHOTO.src}
                  alt={FUTURE_PHOTO.alt}
                  objectPosition={FUTURE_PHOTO.objectPosition}
                  className="group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1c0f2d]/45 via-transparent to-transparent" />
              </div>
              <p className="mt-3.5 text-center font-hand text-2xl text-[#f7e1ba]">
                {FUTURE_PHOTO.caption}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ delay: 0.15, duration: 0.9 }}
          className="md:col-span-7 text-center md:text-left"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#f2d59b]/35 text-[#f7e1ba] text-xs uppercase tracking-[0.24em] backdrop-blur-sm mb-6">
            <MoonStar className="w-3.5 h-3.5" />
            Our Future
          </span>

          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.08] text-[#fff9f5]">
            And This Is Only{' '}
            <span className="italic text-gold-shimmer">The Beginning...</span>
          </h2>

          <p className="mt-6 font-editorial italic text-2xl sm:text-3xl leading-relaxed text-[#f7dbe6]">
            “I don&apos;t want just beautiful memories of yesterday. I want a lifetime of beautiful tomorrows with you.”
          </p>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#dfd0ee]/90 max-w-xl mx-auto md:mx-0">
            One day, I hope we look back at this website, smile, and realize that this was just the beginning of our forever.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs uppercase tracking-[0.22em] text-[#f2d59b]">
            <span className="inline-flex items-center gap-2">
              <Heart className="w-3.5 h-3.5 fill-[#e686a5] text-[#e686a5]" />
              Today
            </span>
            <span className="opacity-45">•</span>
            <span className="inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              Tomorrow
            </span>
            <span className="opacity-45">•</span>
            <span>Throughout My Life</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
