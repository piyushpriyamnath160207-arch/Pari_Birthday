import { motion } from 'framer-motion';
import { Camera, Heart } from 'lucide-react';
import { SCRAPBOOK_PHOTOS, type PhotoItem } from '../data/storyData';
import { SafeImage } from '../components/SafeImage';

interface OurLittleWorldProps {
  onOpenGalleryLightbox: (index: number, photos: PhotoItem[]) => void;
}

export function OurLittleWorld({ onOpenGalleryLightbox }: OurLittleWorldProps) {
  return (
    <section
      id="our-little-world"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden paper-grain bg-gradient-to-b from-[#fff7f3] via-[#fdf0f4] to-[#f8ecf7]"
    >
      {/* Decorative soft ambient blurs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-0 w-72 h-72 rounded-full bg-[#fadce6]/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 right-0 w-80 h-80 rounded-full bg-[#e8dff5]/65 blur-3xl"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#b46d87] mb-3">
            <Camera className="w-4 h-4" />
            Our Little World
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-[#2c1638] font-medium max-w-3xl mx-auto leading-[1.12]">
            Every Picture Has a Story,{' '}
            <span className="italic text-[#d95d84]">Every Memory Has You.</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-[#6e5078]">
            A little scrapbook of my favorite moments with you. Click any Polaroid to see it up close.
          </p>
        </motion.div>

        {/* Polaroid Scrapbook Grid — columns preserve natural portrait & landscape aspect ratios */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-7 sm:gap-9 space-y-10 sm:space-y-12 pt-4">
          {SCRAPBOOK_PHOTOS.map((photo, index) => {
            const rot = photo.rotation ?? 0;
            const isGoldTape = photo.tapeStyle === 'gold';
            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 32, rotate: rot * 1.4 }}
                whileInView={{ opacity: 1, y: 0, rotate: rot }}
                viewport={{ once: true, margin: '-50px' }}
                whileHover={{
                  rotate: 0,
                  y: -10,
                  scale: 1.03,
                  zIndex: 20,
                  transition: { type: 'spring', stiffness: 260, damping: 18 },
                }}
                transition={{
                  delay: (index % 3) * 0.08,
                  duration: 0.75,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => onOpenGalleryLightbox(index, SCRAPBOOK_PHOTOS)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ')
                    onOpenGalleryLightbox(index, SCRAPBOOK_PHOTOS);
                }}
                aria-label={`Open memory: ${photo.caption}`}
                className="break-inside-avoid relative group bg-[#fffdfb] p-3 pb-6 rounded-[4px] shadow-[0_18px_42px_rgba(44,22,56,0.14),0_2px_6px_rgba(44,22,56,0.06)] border border-[#eedde4] cursor-pointer"
              >
                {/* Washi tape at top center */}
                <span
                  aria-hidden="true"
                  className={`${
                    isGoldTape ? 'washi-tape-gold' : 'washi-tape'
                  } absolute -top-3.5 left-1/2 w-24 h-6 rounded-[2px] z-10 pointer-events-none`}
                  style={{
                    transform: `translateX(-50%) rotate(${rot > 0 ? -4 : 4}deg)`,
                  }}
                />

                {/* Inner photograph preserving exact aspect ratio */}
                <div
                  style={{ aspectRatio: photo.aspect }}
                  className="relative w-full overflow-hidden rounded-[2px] bg-[#f4e4eb]"
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    objectPosition={photo.objectPosition}
                    className="group-hover:scale-[1.04] transition-transform duration-700"
                  />
                </div>

                {/* Handwritten Polaroid caption */}
                <figcaption className="mt-4 px-1.5 text-center">
                  <p className="font-hand text-[23px] sm:text-2xl text-[#351e3e] leading-tight">
                    {photo.caption}
                  </p>
                  {photo.dateNote && (
                    <span className="mt-1.5 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#a7728b]">
                      <Heart className="w-2.5 h-2.5 fill-[#e686a5] text-[#e686a5]" />
                      {photo.dateNote}
                    </span>
                  )}
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
