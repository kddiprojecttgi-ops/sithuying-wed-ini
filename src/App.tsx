import { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { weddingConfig, type Language } from './weddingConfig';
import { WeddingMusicEngine } from './services/musicEngine';
import { EnvelopeOpening } from './components/EnvelopeOpening';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DetailsSection } from './components/DetailsSection';
import { VenueSection } from './components/VenueSection';
import { StoryGallerySection } from './components/StoryGallerySection';
import { ClosingSection } from './components/ClosingSection';
import { FloatingControls } from './components/FloatingControls';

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
  const [envelopeReplay, setEnvelopeReplay] = useState(false);
  const [heroEntering, setHeroEntering] = useState(false);
  const [isClosingToReplay, setIsClosingToReplay] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);

  const musicRef = useRef<WeddingMusicEngine | null>(null);
  const userPausedRef = useRef(false);
  const replayStartTimerRef = useRef<number | null>(null);
  const replayScrollTimerRef = useRef<number | null>(null);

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
      if (replayStartTimerRef.current !== null) {
        window.clearTimeout(replayStartTimerRef.current);
      }
      if (replayScrollTimerRef.current !== null) {
        window.clearTimeout(replayScrollTimerRef.current);
      }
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

  const handleRevealStart = () => {
    setHeroEntering(true);
  };

  const handleOpenComplete = () => {
    setEnvelopeOpened(true);
    setEnvelopeReplay(false);
    setHeroEntering(false);
    try {
      sessionStorage.setItem(ENVELOPE_SESSION_KEY, '1');
    } catch {
      // Ignore storage failures
    }
  };

  const handleReplayEnvelope = () => {
    if (isClosingToReplay) return;
    if (replayStartTimerRef.current !== null) {
      window.clearTimeout(replayStartTimerRef.current);
    }
    if (replayScrollTimerRef.current !== null) {
      window.clearTimeout(replayScrollTimerRef.current);
    }
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {
      sessionStorage.removeItem(ENVELOPE_SESSION_KEY);
    } catch {
      // Ignore storage failures
    }

    if (prefersReducedMotion) {
      setHeroEntering(false);
      setEnvelopeReplay(true);
      setEnvelopeOpened(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    // 1. Blur & zoom out the Closing page smoothly
    setIsClosingToReplay(true);
    setHeroEntering(false);

    // 2. Overlap the Envelope blur & zoom-out entrance mid-crossfade
    replayStartTimerRef.current = window.setTimeout(() => {
      setEnvelopeReplay(true);
      setEnvelopeOpened(false);
    }, 420);

    // 3. Silently scroll to top & reset the page wrapper once covered by the envelope
    replayScrollTimerRef.current = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      setIsClosingToReplay(false);
    }, 1050);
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
            key={envelopeReplay ? 'envelope-replay' : 'envelope-initial'}
            language={language}
            startClosing={envelopeReplay}
            onRevealStart={handleRevealStart}
            onOpenComplete={handleOpenComplete}
            onStartMusic={startMusic}
          />
        )}
      </AnimatePresence>

      <div
        aria-hidden={!envelopeOpened || isClosingToReplay}
        className={envelopeOpened && !isClosingToReplay ? '' : 'pointer-events-none select-none'}
      >
        <Navbar language={language} forceHidden={!envelopeOpened || isClosingToReplay} />

        <div
          className={`origin-bottom transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isClosingToReplay ? 'scale-[0.88] opacity-0 blur-[18px]' : 'scale-100 opacity-100'
          }`}
        >
          <main className="relative z-10">
            <HeroSection
              language={language}
              isRevealed={(envelopeOpened || heroEntering) && !isClosingToReplay}
            />
            <DetailsSection language={language} />
            <VenueSection language={language} revealEnabled={envelopeOpened} />
            <StoryGallerySection language={language} revealEnabled={envelopeOpened} />
          </main>

          <ClosingSection
            language={language}
            onReplayEnvelope={handleReplayEnvelope}
          />
        </div>

        <FloatingControls
          language={language}
          isPlaying={isPlaying}
          isMuted={isMuted}
          volume={volume}
          onTogglePlay={handleTogglePlay}
          onToggleMute={handleToggleMute}
          onChangeVolume={handleChangeVolume}
        />
      </div>
    </div>
  );
}
