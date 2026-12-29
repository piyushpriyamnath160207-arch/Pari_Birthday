import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Heart, CalendarHeart, Sparkles } from 'lucide-react';
import {
  TIMELINE_MILESTONES,
  RELATIONSHIP_DATES,
  type PhotoItem,
} from '../data/storyData';
import {
  calculateElapsedSince,
  type ElapsedDuration,
} from '../utils/relationshipTimer';
import { SafeImage } from '../components/SafeImage';

interface StoryTimelineProps {
  onInspectPhoto: (photo: PhotoItem) => void;
}

export function StoryTimeline({ onInspectPhoto }: StoryTimelineProps) {
  const [elapsed, setElapsed] = useState<ElapsedDuration>(() =>
    calculateElapsedSince(RELATIONSHIP_DATES.officialIso)
  );
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setElapsed(calculateElapsedSince(RELATIONSHIP_DATES.officialIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: elapsed.years === 1 ? 'Year' : 'Years', value: elapsed.years },
    { label: elapsed.months === 1 ? 'Month' : 'Months', value: elapsed.months },
    { label: elapsed.days === 1 ? 'Day' : 'Days', value: elapsed.days },
    { label: 'Hours', value: String(elapsed.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(elapsed.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(elapsed.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="our-story"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden bg-gradient-to-b from-[#f8effa] via-[#fff8f5] to-[#fdf1f5]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#b46d87] mb-3">
            <CalendarHeart className="w-4 h-4" />
            How It All Started
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-[#2c1638] font-medium">
            Two Dates That Changed{' '}
            <span className="italic text-[#d95d84]">Everything</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-[#6e5078]">
            Out of all the days on the calendar, these two quietly rewrote my entire story.
          </p>
        </motion.div>

        {/* Animated Vertical Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Background track line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-[#ead6e0]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale, transformOrigin: 'top' }}
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#d95d84] via-[#c582b8] to-[#d4a052]"
          />

          <div className="space-y-16 md:space-y-24">
            {TIMELINE_MILESTONES.map((item, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid md:grid-cols-2 gap-8 md:gap-14 items-center"
                >
                  {/* Center heart node */}
                  <div
                    aria-hidden="true"
                    className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white border-2 border-[#d95d84] shadow-[0_6px_22px_rgba(217,93,132,0.3)] items-center justify-center"
                  >
                    <Heart className="w-4 h-4 text-[#d95d84] fill-[#f7c6d9]" />
                  </div>

                  {/* Photo card */}
                  <div className={`${reversed ? 'md:order-2 md:pl-6' : 'md:pr-6'}`}>
                    <motion.div
                      whileHover={{ y: -6, rotate: reversed ? 1 : -1 }}
                      transition={{ type: 'spring', stiffness: 240, damping: 20 }}
                      onClick={() => onInspectPhoto(item.photo)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') onInspectPhoto(item.photo);
                      }}
                      className="relative max-w-sm mx-auto bg-white p-3 pb-5 rounded-xl shadow-[0_22px_55px_rgba(44,22,56,0.12)] border border-[#f2d59b]/50 cursor-pointer"
                      style={{ transform: `rotate(${reversed ? 2 : -2}deg)` }}
                    >
                      {/* Washi tape */}
                      <div
                        className={`${
                          reversed ? 'washi-tape-gold' : 'washi-tape'
                        } absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 rounded-[2px]`}
                        style={{ transform: `translateX(-50%) rotate(${reversed ? -3 : 3}deg)` }}
                      />
                      <div
                        style={{ aspectRatio: item.photo.aspect }}
                        className="w-full overflow-hidden rounded-lg"
                      >
                        <SafeImage
                          src={item.photo.src}
                          alt={item.photo.alt}
                          objectPosition={item.photo.objectPosition}
                          className="hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                      <p className="mt-3 text-center font-hand text-xl text-[#4a2b56]">
                        {item.photo.caption}
                      </p>
                    </motion.div>
                  </div>

                  {/* Text block */}
                  <div
                    className={`text-center ${
                      reversed
                        ? 'md:order-1 md:text-right md:pr-6'
                        : 'md:text-left md:pl-6'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#fadce6]/70 border border-[#f5c3d4] text-[#9b3d62] text-[11px] uppercase tracking-[0.22em] mb-3">
                      {item.eyebrow}
                    </span>
                    <p className="font-editorial text-2xl sm:text-3xl text-[#b88035] font-semibold">
                      {item.date}
                    </p>
                    <h3 className="mt-1 font-editorial text-3xl sm:text-4xl text-[#2c1638] font-medium">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#654970]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Live Relationship Counter */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.85 }}
          className="mt-24 sm:mt-28 relative rounded-[2rem] p-7 sm:p-11 overflow-hidden border border-[#f2d59b]/70 shadow-[0_24px_70px_rgba(44,22,56,0.12)]"
          style={{
            background:
              'radial-gradient(circle at 12% 15%, rgba(250,220,230,0.85), transparent 45%), radial-gradient(circle at 88% 85%, rgba(232,223,245,0.85), transparent 45%), linear-gradient(135deg, #fffdf9 0%, #fdf2f6 100%)',
          }}
        >
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#b46d87] mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#d4a052]" />
              Together Since {RELATIONSHIP_DATES.officialLabel}
            </div>
            <h3 className="font-editorial text-3xl sm:text-4xl text-[#2c1638]">
              Every Second With You Has Been Worth It
            </h3>
            <p className="mt-2 font-editorial italic text-lg text-[#70537a]">
              {elapsed.totalDays.toLocaleString()} golden days and still counting...
            </p>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4">
            {units.map((u) => (
              <div
                key={u.label}
                className="flex flex-col items-center justify-center rounded-2xl bg-white/82 backdrop-blur-sm border border-[#ead4df] py-4 px-2 shadow-[0_8px_22px_rgba(217,93,132,0.08)]"
              >
                <span className="font-editorial text-3xl sm:text-4xl font-semibold text-[#2c1638] tabular-nums">
                  {u.value}
                </span>
                <span className="mt-1 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#9c6380]">
                  {u.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
