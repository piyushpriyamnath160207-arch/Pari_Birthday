import { useEffect, useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LoadingScreen } from './components/LoadingScreen';
import { AmbientEffects } from './components/AmbientEffects';
import { HeartCursor } from './components/HeartCursor';
import { LightboxModal } from './components/LightboxModal';
import { FloatingControls } from './components/FloatingControls';
import { SecretHeartModal } from './components/SecretHeartModal';
import { SurpriseEntrance } from './sections/SurpriseEntrance';
import { HeroBirthday } from './sections/HeroBirthday';
import { StoryTimeline } from './sections/StoryTimeline';
import { FavouritePerson } from './sections/FavouritePerson';
import { OurLittleWorld } from './sections/OurLittleWorld';
import { LoveLetter } from './sections/LoveLetter';
import { BirthdayCake } from './sections/BirthdayCake';
import { OurFuture } from './sections/OurFuture';
import { FinalSurprise } from './sections/FinalSurprise';
import { audioEngine } from './utils/audioEngine';
import type { PhotoItem } from './data/storyData';

const STORY_SECTIONS = [
  { id: 'celebration', label: 'Happy Birthday' },
  { id: 'our-story', label: 'How It Started' },
  { id: 'favourite-person', label: 'Why You' },
  { id: 'our-little-world', label: 'Our Scrapbook' },
  { id: 'love-letter', label: 'Love Letter' },
  { id: 'birthday-wish', label: 'Make a Wish' },
  { id: 'our-future', label: 'Our Future' },
  { id: 'final-surprise', label: 'Forever' },
];

export default function App() {
  const [loading, setLoading] = useState(true);
  const [opened, setOpened] = useState(false);
  const [muted, setMuted] = useState(false);
  const [activeSection, setActiveSection] = useState('celebration');
  const [secretOpen, setSecretOpen] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    photos: PhotoItem[];
    index: number | null;
  }>({ photos: [], index: null });

  // Brief graceful loading screen so fonts & hero frame feel composed
  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 1150);
    return () => window.clearTimeout(t);
  }, []);

  // Prevent background scrolling while envelope entrance is open
  useEffect(() => {
    if (!opened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [opened]);

  // Track active section for side chapter dots
  useEffect(() => {
    if (!opened) return;
    const observers: IntersectionObserver[] = [];

    STORY_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(id);
          });
        },
        { rootMargin: '-38% 0px -45% 0px', threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [opened]);

  const handleOpenSurprise = useCallback(() => {
    audioEngine.playSparkleChime('envelope');
    audioEngine.startMusic();
    setMuted(audioEngine.isMuted());
    setOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleToggleMute = useCallback(() => {
    const nowMuted = audioEngine.toggleMute();
    setMuted(nowMuted);
  }, []);

  const handleExploreStory = useCallback(() => {
    const el = document.getElementById('our-story');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleInspectSinglePhoto = useCallback((photo: PhotoItem) => {
    audioEngine.playSparkleChime('soft');
    setLightboxState({ photos: [photo], index: 0 });
  }, []);

  const handleOpenGalleryLightbox = useCallback((index: number, photos: PhotoItem[]) => {
    audioEngine.playSparkleChime('soft');
    setLightboxState({ photos, index });
  }, []);

  const handleOpenSecret = useCallback(() => {
    audioEngine.playSparkleChime('envelope');
    setSecretOpen(true);
  }, []);

  const handleReplay = useCallback(() => {
    audioEngine.playSparkleChime('soft');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => {
      setOpened(false);
    }, 600);
  }, []);

  const nightMode = activeSection === 'our-future' || activeSection === 'final-surprise';

  return (
    <div className="relative min-h-screen bg-[#fff9f5] text-[#2c1638] selection:bg-[#f5c3d4] selection:text-[#2c1638]">
      <LoadingScreen visible={loading} />
      <HeartCursor />
      <AmbientEffects nightMode={nightMode} />

      {/* Section 1: Surprise Envelope Entrance */}
      <AnimatePresence>
        {!opened && <SurpriseEntrance onOpen={handleOpenSurprise} />}
      </AnimatePresence>

      {/* Floating Controls (Music Toggle, Secret Heart, Side Chapter Dots) */}
      <FloatingControls
        visible={opened}
        muted={muted}
        onToggleMute={handleToggleMute}
        onOpenSecret={handleOpenSecret}
        sections={STORY_SECTIONS}
        activeSection={activeSection}
      />

      {/* Continuous Story Experience (Sections 2 – 9) */}
      <main className="relative z-10">
        <HeroBirthday
          onExplore={handleExploreStory}
          onInspectPhoto={handleInspectSinglePhoto}
        />
        <StoryTimeline onInspectPhoto={handleInspectSinglePhoto} />
        <FavouritePerson onOpenGalleryLightbox={handleOpenGalleryLightbox} />
        <OurLittleWorld onOpenGalleryLightbox={handleOpenGalleryLightbox} />
        <LoveLetter />
        <BirthdayCake />
        <OurFuture onInspectPhoto={handleInspectSinglePhoto} />
        <FinalSurprise
          onReplay={handleReplay}
          onOpenSecret={handleOpenSecret}
        />
      </main>

      {/* Interactive Lightbox */}
      <LightboxModal
        photos={lightboxState.photos}
        activeIndex={lightboxState.index}
        onClose={() => setLightboxState((s) => ({ ...s, index: null }))}
        onNavigate={(nextIndex) =>
          setLightboxState((s) => ({ ...s, index: nextIndex }))
        }
      />

      {/* Secret Heart Easter Egg Modal */}
      <SecretHeartModal
        open={secretOpen}
        onClose={() => setSecretOpen(false)}
      />
    </div>
  );
}
