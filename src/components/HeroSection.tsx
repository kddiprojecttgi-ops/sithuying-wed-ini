import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Heart } from 'lucide-react';
import { weddingConfig, type Language } from '../weddingConfig';
import { uiStrings } from '../strings';
import { FloralCornerTopLeft, FloralDivider, InitialsText } from './BotanicalDecor';

interface HeroSectionProps {
  language: Language;
  isRevealed?: boolean;
}

const PETAL_POSITIONS = [
  { left: '8%', delay: 0, duration: 11, size: 12 },
  { left: '22%', delay: 2.5, duration: 13, size: 10 },
  { left: '76%', delay: 1.2, duration: 12, size: 11 },
  { left: '89%', delay: 4.1, duration: 14, size: 13 },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  isRevealed = true,
}) => {
  const [imgError, setImgError] = useState(false);
  const [revealSettled, setRevealSettled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const t = uiStrings[language];

  const showBlurZoom = !prefersReducedMotion;
  const activeReveal = showBlurZoom && isRevealed;

  useEffect(() => {
    if (!isRevealed) {
      setRevealSettled(false);
    }
  }, [isRevealed]);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/40"
    >
      {/* Botanical Corners */}
      <FloralCornerTopLeft className="pointer-events-none absolute -top-3 -left-3 w-44 sm:w-64 opacity-75" />
      <FloralCornerTopLeft className="pointer-events-none absolute -bottom-3 -right-3 w-44 sm:w-64 rotate-180 opacity-65" />

      {/* Subtle Floating Petals (hidden for reduced-motion users) */}
      {!prefersReducedMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {PETAL_POSITIONS.map((petal, index) => (
            <motion.div
              key={index}
              initial={{ y: -30, x: 0, opacity: 0, rotate: 0 }}
              animate={{
                y: ['0vh', '85vh'],
                x: [0, index % 2 === 0 ? 28 : -28, 0],
                opacity: [0, 0.55, 0.55, 0],
                rotate: [0, 140, 260],
              }}
              transition={{
                duration: petal.duration,
                delay: petal.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{ left: petal.left, width: petal.size, height: petal.size * 1.4 }}
              className="absolute top-0 rounded-tl-full rounded-br-full bg-[#E8B8C0]/70 backdrop-blur-[1px]"
            />
          ))}
        </div>
      )}

      <motion.div
        initial={
          showBlurZoom
            ? { opacity: 0.55, scale: 0.9, filter: 'blur(18px)' }
            : false
        }
        animate={
          !showBlurZoom
            ? { opacity: 1, scale: 1, filter: 'none' }
            : activeReveal
              ? {
                  opacity: 1,
                  scale: 1,
                  filter: revealSettled ? 'none' : 'blur(0px)',
                }
              : { opacity: 0.55, scale: 0.9, filter: 'blur(18px)' }
        }
        transition={
          activeReveal && !revealSettled
            ? { duration: 1.6, ease: [0.22, 1, 0.36, 1] }
            : { duration: 0 }
        }
        onAnimationComplete={() => {
          if (isRevealed) setRevealSettled(true);
        }}
        style={{
          willChange: activeReveal && !revealSettled ? 'transform, filter, opacity' : 'auto',
        }}
        className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Frosted Glass Typographic Centerpiece */}
          <div className="glass-surface rounded-3xl px-7 py-10 text-center sm:px-10 sm:py-12 lg:col-span-6 lg:text-left">
            <p
              className={`text-[17px] font-medium text-[#7A5622] ${
                language === 'en' ? 'tracking-[0.2em] uppercase' : ''
              }`}
            >
              {t.hero.kicker}
            </p>

            <h1
              className={`mt-5 font-serif text-4xl font-medium text-[#261814] sm:text-5xl lg:text-6xl leading-[1.15] text-balance ${
                language === 'en' ? 'tracking-tight' : ''
              }`}
            >
              <span className="block">{weddingConfig.couple.groomName[language]}</span>
              <span className="my-1.5 block font-serif text-2xl italic text-[#7A5622] sm:text-3xl">
                {t.hero.and}
              </span>
              <span className="block">{weddingConfig.couple.brideName[language]}</span>
            </h1>

            <FloralDivider className="mx-auto my-6 h-5 w-52 lg:mx-0" />

            <p className="text-base font-medium text-[#261814] sm:text-lg">
              {weddingConfig.event.displayDate[language]}
            </p>
            <p className="mt-1 text-sm text-[#4A3832]">
              {weddingConfig.venue.name[language]}
            </p>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-[#43322D] sm:text-base lg:mx-0">
              {weddingConfig.event.heroMessage[language]}
            </p>

            <div className="mt-8 flex items-center justify-center lg:justify-start">
              <p className="inline-flex items-center gap-2 text-sm font-medium text-[#4A3832]">
                <span>{t.hero.scrollHint}</span>
                <ArrowDown className="h-4 w-4 text-[#7A5622]" aria-hidden="true" />
              </p>
            </div>
          </div>

          {/* Crystal Glass Couple Portrait Arch */}
          <div className="mx-auto w-full max-w-md lg:col-span-6 lg:max-w-lg">
            <div className="glass-image-frame relative rounded-t-[180px] rounded-b-3xl p-3">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-t-[168px] rounded-b-2xl bg-white/30">
                {!imgError ? (
                  <img
                    src={weddingConfig.couple.heroPhoto}
                    alt={`${weddingConfig.couple.groomName[language]} & ${weddingConfig.couple.brideName[language]}`}
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-white/40 to-[#E8C5C8]/40 p-6 text-center">
                    <Heart className="h-8 w-8 text-[#7A5622]" aria-hidden="true" />
                    <p className="mt-3 font-initials text-3xl text-[#261814]">
                      <InitialsText initials={weddingConfig.couple.initials} />
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
