import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import {
  PARI_GALLERY,
  HEARTFELT_MESSAGES,
  type PhotoItem,
} from '../data/storyData';
import { SafeImage } from '../components/SafeImage';

interface FavouritePersonProps {
  onOpenGalleryLightbox: (index: number, photos: PhotoItem[]) => void;
}

export function FavouritePerson({ onOpenGalleryLightbox }: FavouritePersonProps) {
  return (
    <section
      id="favourite-person"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden bg-gradient-to-b from-[#fdf1f5] via-[#faf4fc] to-[#fff7f3]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#9f5f9e] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#d4a052]" />
            My Favourite Person
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-[#2c1638] font-medium">
            Do You Know How <span className="italic text-[#d95d84]">Special</span> You Are?
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-[#6e5078]">
            Just in case you ever forget what you mean to me, here are seven little truths I carry in my heart every single day.
          </p>
        </motion.div>

        {/* Scroll-revealed heartfelt messages */}
        <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-4 mb-20">
          {HEARTFELT_MESSAGES.map((message, idx) => {
            const isLast = idx === HEARTFELT_MESSAGES.length - 1;
            return (
              <motion.div
                key={message}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  delay: (idx % 2) * 0.1,
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group flex items-center gap-4 px-6 py-4 rounded-2xl border backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(217,93,132,0.12)] ${
                  isLast
                    ? 'sm:col-span-2 justify-center text-center bg-gradient-to-r from-[#fadce6]/80 via-[#fff7f9] to-[#e8dff5]/80 border-[#f2d59b]/80'
                    : 'bg-white/75 border-[#ebd6e2]'
                }`}
              >
                <span className="shrink-0 w-9 h-9 rounded-full bg-[#fce6ef] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Heart className="w-4 h-4 text-[#d95d84] fill-[#e686a5]" />
                </span>
                <p
                  className={`font-editorial text-xl sm:text-2xl text-[#351e3e] ${
                    isLast ? 'italic font-semibold text-[#8a3260]' : ''
                  }`}
                >
                  {message}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Staggered editorial portrait gallery of Pari's 6 unique photos */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {PARI_GALLERY.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                delay: (index % 3) * 0.08,
                duration: 0.75,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => onOpenGalleryLightbox(index, PARI_GALLERY)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ')
                  onOpenGalleryLightbox(index, PARI_GALLERY);
              }}
              aria-label={`View photo: ${photo.caption}`}
              className="break-inside-avoid group relative overflow-hidden rounded-[1.5rem] bg-white p-2.5 pb-4 shadow-[0_18px_46px_rgba(44,22,56,0.1)] border border-[#f2d59b]/45 cursor-pointer hover:-translate-y-1.5 transition-transform duration-500"
            >
              <div
                style={{ aspectRatio: photo.aspect }}
                className="relative w-full overflow-hidden rounded-[1.1rem]"
              >
                <SafeImage
                  src={photo.src}
                  alt={photo.alt}
                  objectPosition={photo.objectPosition}
                  className="group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2c1638]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4">
                  <span className="px-3 py-1 rounded-full bg-white/88 backdrop-blur-sm text-[11px] uppercase tracking-widest text-[#351e3e]">
                    Open
                  </span>
                </div>
              </div>
              <figcaption className="mt-3 px-2 flex items-center justify-between gap-2">
                <p className="font-hand text-xl text-[#44264f] leading-snug">
                  {photo.caption}
                </p>
                <Heart className="w-3.5 h-3.5 shrink-0 text-[#e686a5] group-hover:fill-[#d95d84] group-hover:text-[#d95d84] transition-colors" />
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
