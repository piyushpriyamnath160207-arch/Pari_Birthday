import { Volume2, VolumeX, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

interface FloatingControlsProps {
  visible: boolean;
  muted: boolean;
  onToggleMute: () => void;
  onOpenSecret: () => void;
  sections: { id: string; label: string }[];
  activeSection: string;
}

export function FloatingControls({
  visible,
  muted,
  onToggleMute,
  onOpenSecret,
  sections,
  activeSection,
}: FloatingControlsProps) {
  if (!visible) return null;

  return (
    <>
      {/* Floating bottom-right controls: Secret tiny heart + Music toggle (keeps headers clear!) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[80] flex items-center gap-2"
      >
        <button
          type="button"
          onClick={onOpenSecret}
          title="Psst... click this tiny heart"
          aria-label="Open secret heart message"
          className="group relative flex items-center justify-center w-10 h-10 rounded-full bg-white/75 backdrop-blur-md border border-[#f2d59b]/60 shadow-[0_6px_22px_rgba(44,22,56,0.12)] hover:scale-110 transition-transform"
        >
          <span className="absolute inset-0 rounded-full bg-[#f7c6d9]/40 animate-ping opacity-55" />
          <Heart className="relative w-4 h-4 text-[#d95d84] fill-[#e686a5] group-hover:fill-[#d95d84] transition-colors" />
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Play background music' : 'Mute background music'}
          className="flex items-center gap-2 px-3.5 h-10 rounded-full bg-white/78 backdrop-blur-md border border-[#f2d59b]/60 text-[#3f1f4c] shadow-[0_6px_22px_rgba(44,22,56,0.12)] hover:bg-white/95 transition"
        >
          {muted ? (
            <VolumeX className="w-4 h-4 text-[#8d6b99]" />
          ) : (
            <span className="relative flex items-center">
              <Volume2 className="w-4 h-4 text-[#d95d84]" />
            </span>
          )}
          <span className="hidden sm:inline text-xs font-medium tracking-wider uppercase">
            {muted ? 'Music Off' : 'Playing'}
          </span>
        </button>
      </motion.div>

      {/* Side chapter dots on larger screens */}
      <nav
        aria-label="Story chapters"
        className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-[70] flex-col gap-3"
      >
        {sections.map((s) => {
          const isActive = activeSection === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-label={s.label}
              title={s.label}
              className="group relative flex items-center justify-end gap-2.5"
            >
              <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-[#2c1638]/85 text-[#fff9f5] whitespace-nowrap pointer-events-none">
                {s.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-2.5 h-2.5 bg-[#d95d84] ring-4 ring-[#f7c6d9]/65'
                    : 'w-2 h-2 bg-[#c9b5e8]/80 group-hover:bg-[#d95d84]/75'
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
