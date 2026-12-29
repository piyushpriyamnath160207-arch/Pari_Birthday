import { useEffect, useState, useRef, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import { Feather, Heart, Eye } from 'lucide-react';
import {
  LOVE_LETTER_PARAGRAPHS,
  LOVE_LETTER_CLOSING,
} from '../data/storyData';

export function LoveLetter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });

  const fullText = useMemo(() => LOVE_LETTER_PARAGRAPHS.join('\n\n'), []);
  const [typedLength, setTypedLength] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (!inView || completed) return;

    const timer = window.setInterval(() => {
      setTypedLength((prev) => {
        if (prev >= fullText.length) {
          window.clearInterval(timer);
          setCompleted(true);
          return fullText.length;
        }
        return prev + 3; // smooth gentle typing speed
      });
    }, 28);

    return () => window.clearInterval(timer);
  }, [inView, completed, fullText.length]);

  const handleRevealAll = () => {
    setTypedLength(fullText.length);
    setCompleted(true);
  };

  const visibleText = completed ? fullText : fullText.slice(0, typedLength);
  const visibleParagraphs = visibleText.split('\n\n');

  return (
    <section
      id="love-letter"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden bg-gradient-to-b from-[#f8ecf7] via-[#fdf3ee] to-[#fbeaf1]"
    >
      <div className="max-w-3xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
          className="text-center mb-12 sm:mb-14"
        >
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#b46d87] mb-3">
            <Feather className="w-4 h-4" />
            Things I Want You to Know
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-[#2c1638] font-medium">
            A Letter From <span className="italic text-[#d95d84]">My Heart</span>
          </h2>
        </motion.div>

        {/* Realistic Digital Paper Letter */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.85 }}
          className="relative"
        >
          {/* Decorative tilted paper sheet underneath for depth */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-0 rounded-[1.25rem] bg-[#f7dce6]/55 border border-[#e8cbd6] rotate-[-1.4deg] translate-y-2"
          />

          <div className="letter-paper relative rounded-[1.25rem] border border-[#ebd4c8] px-7 py-10 sm:pl-20 sm:pr-12 sm:py-14">
            {/* Wax Seal corner stamp */}
            <div
              aria-hidden="true"
              className="absolute -top-5 right-6 sm:right-10 w-12 h-12 rounded-full flex items-center justify-center shadow-[0_8px_22px_rgba(217,93,132,0.45)]"
              style={{
                background:
                  'radial-gradient(circle at 35% 30%, #f48fb1 0%, #c9416e 60%, #8f2249 100%)',
                border: '2px solid rgba(242,213,155,0.65)',
              }}
            >
              <Heart className="w-5 h-5 text-[#fff6f9] fill-[#fff6f9]" />
            </div>

            {/* Subtle top date line */}
            <div className="flex items-center justify-between mb-6 pb-2 border-b border-[#e8d5cc]/70">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#a77888]">
                Written With Love
              </span>
              {!completed && inView && (
                <button
                  type="button"
                  onClick={handleRevealAll}
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#b44b74] hover:text-[#2c1638] transition"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Read all
                </button>
              )}
            </div>

            {/* Letter text rendered with smooth typewriter effect */}
            <div className="space-y-4 font-hand text-[23px] sm:text-[27px] leading-[1.48] text-[#351e3e] min-h-[520px]">
              {visibleParagraphs.map((para, idx) => {
                const isGreeting = idx === 0;
                const isLastVisible = idx === visibleParagraphs.length - 1;
                return (
                  <p
                    key={idx}
                    className={
                      isGreeting
                        ? 'text-3xl sm:text-4xl text-[#c44572] font-semibold'
                        : para.startsWith('Happy Birthday')
                          ? 'text-2xl sm:text-3xl text-[#b63c68] font-semibold pt-2'
                          : ''
                    }
                  >
                    {para}
                    {isLastVisible && !completed && (
                      <span className="inline-block w-[2px] h-[1em] align-middle ml-1 bg-[#d95d84] animate-pulse" />
                    )}
                  </p>
                );
              })}

              {/* Closing flourish */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: completed ? 1 : 0, y: completed ? 0 : 12 }}
                transition={{ duration: 0.8 }}
                className="pt-8 mt-6 border-t border-[#e8d5cc]/70 text-center"
              >
                <p className="font-editorial italic text-2xl sm:text-3xl text-[#8e3660]">
                  “{LOVE_LETTER_CLOSING}”
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
