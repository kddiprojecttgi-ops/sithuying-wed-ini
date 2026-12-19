import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { weddingConfig, type Language } from './weddingConfig';
import { WeddingMusicEngine } from './services/musicEngine';
import { EnvelopeOpening } from './components/EnvelopeOpening';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FloatingControls } from './components/FloatingControls';

const DetailsSection = lazy(() =>
  import('./components/DetailsSection').then((m) => ({ default: m.DetailsSection }))
);
const VenueSection = lazy(() =>
  import('./components/VenueSection').then((m) => ({ default: m.VenueSection }))
);
const StoryGallerySection = lazy(() =>
  import('./components/StoryGallerySection').then((m) => ({ default: m.StoryGallerySection }))
);
const RsvpWishesSection = lazy(() =>
  import('./components/RsvpWishesSection').then((m) => ({ default: m.RsvpWishesSection }))
);
const ShareQrSection = lazy(() =>
  import('./components/ShareQrSection').then((m) => ({ default: m.ShareQrSection }))
);
const ClosingSection = lazy(() =>
  import('./components/ClosingSection').then((m) => ({ default: m.ClosingSection }))
);

const ENVELOPE_SESSION_KEY = 'wedding_envelope_opened_v1';

export default function App() {
  const language: Language = weddingConfig.defaultLanguage;

  const [envelopeOpened, setEnvelopeOpened] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ENVELOPE_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);

  const musicRef = useRef<WeddingMusicEngine | null>(null);
  const userPausedRef = useRef(false);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const engine = new WeddingMusicEngine(weddingConfig.music.url, setIsPlaying);
    musicRef.current = engine;

    const unlockEvents: Array<keyof WindowEventMap> = [
      'pointerdown',
      'touchstart',
      'keydown',
    ];

    const cleanupUnlock = () => {
      unlockEvents.forEach((evt) => window.removeEventListener(evt, handleFirstInteraction));
    };

    const handleFirstInteraction = (e: Event) => {
      if (userPausedRef.current) {
        cleanupUnlock();
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-music-control]')) {
        cleanupUnlock();
        return;
      }
      engine.start().then((started) => {
        if (started) {
          cleanupUnlock();
        }
      });
    };

    // Attempt immediate autoplay as soon as the app opens
    engine.start().then((started) => {
      if (!started && !userPausedRef.current) {
        // Fallback for browsers that require a user gesture before audio plays
        unlockEvents.forEach((evt) =>
          window.addEventListener(evt, handleFirstInteraction, { passive: true })
        );
      }
    });

    return () => {
      cleanupUnlock();
      engine.destroy();
      musicRef.current = null;
    };
  }, []);

  const startMusic = async () => {
    if (!musicRef.current || userPausedRef.current) return;
    const started = await musicRef.current.start();
    if (started) {
      setIsPlaying(true);
    }
  };

  const handleTogglePlay = async () => {
    if (!musicRef.current) return;
    if (isPlaying) {
      userPausedRef.current = true;
      musicRef.current.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      const started = await musicRef.current.start();
      setIsPlaying(started);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    musicRef.current?.setMuted(nextMuted);
  };

  const handleChangeVolume = (nextVol: number) => {
    setVolume(nextVol);
    setIsMuted(nextVol === 0);
    musicRef.current?.setVolume(nextVol);
  };

  const handleOpenComplete = () => {
    setEnvelopeOpened(true);
    try {
      sessionStorage.setItem(ENVELOPE_SESSION_KEY, '1');
    } catch {
      // Ignore storage failures
    }
  };

  const handleReplayEnvelope = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setEnvelopeOpened(false);
    try {
      sessionStorage.removeItem(ENVELOPE_SESSION_KEY);
    } catch {
      // Ignore storage failures
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#261814]">
      {/* Fixed Luminous Ambient Canvas for Glass Refraction */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden glass-ambient-bg"
      >
        <div className="glass-orb absolute -top-24 -left-20 h-[28rem] w-[28rem] bg-[#E8AEB7]/60" />
        <div className="glass-orb absolute top-[14%] -right-24 h-[30rem] w-[30rem] bg-[#E0C28C]/55" />
        <div className="glass-orb absolute top-[44%] left-[8%] h-[26rem] w-[26rem] bg-[#A7C4A8]/50" />
        <div className="glass-orb absolute top-[62%] -right-16 h-[28rem] w-[28rem] bg-[#D8B2BE]/55" />
        <div className="glass-orb absolute -bottom-24 left-[34%] h-[32rem] w-[32rem] bg-[#DFC39B]/55" />
        <div className="absolute inset-0 paper-grain opacity-60" />
      </div>

      <AnimatePresence>
        {!envelopeOpened && (
          <EnvelopeOpening
            language={language}
            onOpenComplete={handleOpenComplete}
            onStartMusic={startMusic}
          />
        )}
      </AnimatePresence>

      {envelopeOpened && (
        <>
          <Navbar language={language} />

          <main className="relative z-10">
            <HeroSection language={language} />
            <Suspense fallback={null}>
              <DetailsSection language={language} />
              <VenueSection language={language} />
              <StoryGallerySection language={language} />
              <RsvpWishesSection language={language} />
              <ShareQrSection language={language} />
            </Suspense>
          </main>

          <Suspense fallback={null}>
            <ClosingSection
              language={language}
              onReplayEnvelope={handleReplayEnvelope}
            />
          </Suspense>

          <FloatingControls
            language={language}
            isPlaying={isPlaying}
            isMuted={isMuted}
            volume={volume}
            onTogglePlay={handleTogglePlay}
            onToggleMute={handleToggleMute}
            onChangeVolume={handleChangeVolume}
          />
        </>
      )}
    </div>
  );
}
