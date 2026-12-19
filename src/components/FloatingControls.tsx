import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { weddingConfig, type Language } from '../weddingConfig';
import { uiStrings } from '../strings';

interface FloatingControlsProps {
  language: Language;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onChangeVolume: (vol: number) => void;
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({
  language,
  isPlaying,
  isMuted,
  volume,
  onTogglePlay,
  onToggleMute,
  onChangeVolume,
}) => {
  const [showTop, setShowTop] = useState(false);
  const [showVolume, setShowVolume] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const t = uiStrings[language];

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 460);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      {/* Floating Frosted Glass Music Player (Bottom Left) */}
      <div
        data-music-control
        className="glass-surface-strong fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-full px-3 py-1.5"
      >
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? t.music.pause : t.music.play}
          className="glass-button-primary inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[1px]" aria-hidden="true" />
          )}
        </button>

        {/* Animated Equalizer Bars */}
        <div className="flex h-4 items-end gap-0.5 px-0.5" aria-hidden="true">
          {[0.6, 1, 0.75].map((scale, idx) => (
            <span
              key={idx}
              className={`w-0.5 rounded-full bg-[#7A5622] transition-all duration-300 ${
                isPlaying && !prefersReducedMotion ? 'animate-pulse' : ''
              }`}
              style={{
                height: isPlaying ? `${Math.round(scale * 14)}px` : '4px',
                animationDelay: `${idx * 180}ms`,
              }}
            />
          ))}
        </div>

        <div className="hidden max-w-[140px] sm:block">
          <p className="truncate text-xs font-medium text-[#261814]">
            {weddingConfig.music.title[language]}
          </p>
        </div>

        <div className="relative flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              onToggleMute();
              setShowVolume((prev) => !prev);
            }}
            aria-label={isMuted ? t.music.unmute : t.music.mute}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#4A3832] transition-colors hover:bg-white/60 hover:text-[#261814] cursor-pointer"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {showVolume && (
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => onChangeVolume(Number(e.target.value))}
              aria-label={t.music.volumeLabel}
              className="hidden h-1.5 w-16 accent-[#7A5622] sm:block cursor-pointer"
            />
          )}
        </div>
      </div>

      {/* Back to Top Floating Glass Button (Bottom Right) */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            aria-label={t.closing.backToTop}
            className="glass-surface-strong fixed bottom-4 right-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full text-[#261814] transition-colors hover:bg-[#261814]/90 hover:text-[#FDF9F4] cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
