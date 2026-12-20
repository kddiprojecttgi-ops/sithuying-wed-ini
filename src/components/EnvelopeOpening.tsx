import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { weddingConfig, type Language } from '../weddingConfig';
import { uiStrings } from '../strings';
import { FloralCornerTopLeft, FloralDivider, WaxSealEmblem } from './BotanicalDecor';

interface EnvelopeOpeningProps {
  language: Language;
  startClosing?: boolean;
  onRevealStart?: () => void;
  onOpenComplete: () => void;
  onStartMusic: () => void;
}

type EnvelopePhase = 'idle' | 'opening' | 'closing';

interface RosePetalSpec {
  id: number;
  startX: number;
  endX: number;
  endY: number;
  midX: number;
  scale: number;
  rotateStart: number;
  rotateEnd: number;
  delay: number;
  duration: number;
  fill: string;
  stroke: string;
}

const ROSE_PETAL_BURST: RosePetalSpec[] = [
  { id: 1, startX: -18, endX: -185, midX: -95, endY: -255, scale: 0.92, rotateStart: -22, rotateEnd: -195, delay: 0.22, duration: 2.35, fill: '#E59BA7', stroke: '#C87684' },
  { id: 2, startX: 14, endX: 192, midX: 96, endY: -275, scale: 1.0, rotateStart: 18, rotateEnd: 210, delay: 0.24, duration: 2.4, fill: '#DF8E9B', stroke: '#BE6B79' },
  { id: 3, startX: -6, endX: -118, midX: -60, endY: -330, scale: 0.85, rotateStart: -40, rotateEnd: 145, delay: 0.28, duration: 2.55, fill: '#F0BCC4', stroke: '#D4919C' },
  { id: 4, startX: 8, endX: 124, midX: 62, endY: -345, scale: 0.95, rotateStart: 25, rotateEnd: -160, delay: 0.3, duration: 2.5, fill: '#D9808E', stroke: '#B85F6E' },
  { id: 5, startX: -24, endX: -225, midX: -120, endY: -195, scale: 0.78, rotateStart: -15, rotateEnd: -240, delay: 0.32, duration: 2.25, fill: '#F4CFD5', stroke: '#D8A2AC' },
  { id: 6, startX: 22, endX: 228, midX: 125, endY: -205, scale: 0.82, rotateStart: 35, rotateEnd: 230, delay: 0.34, duration: 2.3, fill: '#E8A5B0', stroke: '#CB808D' },
  { id: 7, startX: 0, endX: -48, midX: -22, endY: -375, scale: 1.08, rotateStart: 10, rotateEnd: -135, delay: 0.26, duration: 2.6, fill: '#E2929F', stroke: '#C16D7B' },
  { id: 8, startX: 4, endX: 54, midX: 28, endY: -365, scale: 0.9, rotateStart: -28, rotateEnd: 165, delay: 0.29, duration: 2.55, fill: '#F2C5CC', stroke: '#D599A3' },
  { id: 9, startX: -32, endX: -156, midX: -84, endY: -295, scale: 1.05, rotateStart: -52, rotateEnd: -220, delay: 0.36, duration: 2.4, fill: '#D67C8B', stroke: '#B35A69' },
  { id: 10, startX: 30, endX: 158, midX: 88, endY: -305, scale: 1.02, rotateStart: 42, rotateEnd: 195, delay: 0.38, duration: 2.45, fill: '#ECAFB9', stroke: '#CF8894' },
  { id: 11, startX: -12, endX: -88, midX: -46, endY: -245, scale: 0.72, rotateStart: 15, rotateEnd: -180, delay: 0.42, duration: 2.15, fill: '#F6D7DC', stroke: '#D9AAB3' },
  { id: 12, startX: 16, endX: 94, midX: 50, endY: -250, scale: 0.76, rotateStart: -18, rotateEnd: 175, delay: 0.44, duration: 2.2, fill: '#E0909D', stroke: '#C06D7B' },
  { id: 13, startX: -40, endX: -205, midX: -115, endY: -240, scale: 0.88, rotateStart: -30, rotateEnd: 155, delay: 0.46, duration: 2.3, fill: '#EBABB5', stroke: '#CE8591' },
  { id: 14, startX: 38, endX: 204, midX: 112, endY: -245, scale: 0.9, rotateStart: 28, rotateEnd: -175, delay: 0.48, duration: 2.3, fill: '#D87F8D', stroke: '#B65E6D' },
  { id: 15, startX: -4, endX: -18, midX: -10, endY: -315, scale: 0.8, rotateStart: -12, rotateEnd: 190, delay: 0.4, duration: 2.4, fill: '#F3C9D0', stroke: '#D69CA6' },
  { id: 16, startX: 10, endX: 24, midX: 16, endY: -285, scale: 0.94, rotateStart: 22, rotateEnd: -145, delay: 0.33, duration: 2.45, fill: '#E498A4', stroke: '#C67381' },
  { id: 17, startX: -20, endX: -142, midX: -72, endY: -210, scale: 0.68, rotateStart: 40, rotateEnd: -205, delay: 0.52, duration: 2.1, fill: '#F5D2D8', stroke: '#D7A3AC' },
  { id: 18, startX: 20, endX: 146, midX: 78, endY: -215, scale: 0.72, rotateStart: -36, rotateEnd: 215, delay: 0.54, duration: 2.15, fill: '#E69EA9', stroke: '#C87886' },
  { id: 19, startX: -28, endX: -172, midX: -92, endY: -348, scale: 0.96, rotateStart: -45, rotateEnd: -235, delay: 0.31, duration: 2.6, fill: '#DC8593', stroke: '#BA6473' },
  { id: 20, startX: 26, endX: 175, midX: 96, endY: -352, scale: 0.98, rotateStart: 48, rotateEnd: 225, delay: 0.35, duration: 2.55, fill: '#EFB8C1', stroke: '#D28E99' },
  { id: 21, startX: -10, endX: -74, midX: -38, endY: -395, scale: 0.84, rotateStart: -20, rotateEnd: 170, delay: 0.39, duration: 2.6, fill: '#E9A7B2', stroke: '#CB828E' },
  { id: 22, startX: 12, endX: 78, midX: 42, endY: -390, scale: 0.86, rotateStart: 20, rotateEnd: -170, delay: 0.41, duration: 2.58, fill: '#D77D8C', stroke: '#B55C6B' },
];

export const EnvelopeOpening: React.FC<EnvelopeOpeningProps> = ({
  language,
  startClosing = false,
  onRevealStart,
  onOpenComplete,
  onStartMusic,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const shouldPlayClosing = startClosing && !prefersReducedMotion;
  const [phase, setPhase] = useState<EnvelopePhase>(shouldPlayClosing ? 'closing' : 'idle');
  const [flapOnTop, setFlapOnTop] = useState<boolean>(!shouldPlayClosing);
  const timerRef = useRef<number | null>(null);
  const flapTimerRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const t = uiStrings[language];

  const isOpening = phase === 'opening';
  const isClosing = phase === 'closing';

  const clearTimers = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (flapTimerRef.current !== null) {
      window.clearTimeout(flapTimerRef.current);
      flapTimerRef.current = null;
    }
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (!shouldPlayClosing) return;
    // Keep the open flap strictly behind the card until after the card tucks inside
    // and the closing flap passes vertical (~90deg).
    flapTimerRef.current = window.setTimeout(() => {
      setFlapOnTop(true);
    }, 2220);
    timerRef.current = window.setTimeout(() => {
      setPhase('idle');
    }, 3200);
    return clearTimers;
  }, [shouldPlayClosing]);

  useEffect(() => {
    return clearTimers;
  }, []);

  const handleOpen = () => {
    if (phase !== 'idle') return;
    onStartMusic();

    if (prefersReducedMotion) {
      onRevealStart?.();
      onOpenComplete();
      return;
    }

    clearTimers();
    setPhase('opening');
    flapTimerRef.current = window.setTimeout(() => {
      setFlapOnTop(false);
    }, 300);
    // Start revealing HeroSection mid-crossfade for one unbroken blur+zoom transition
    revealTimerRef.current = window.setTimeout(() => {
      onRevealStart?.();
    }, 2250);
    timerRef.current = window.setTimeout(() => {
      onOpenComplete();
    }, 3450);
  };

  return (
    <motion.div
      initial={
        shouldPlayClosing
          ? { opacity: 0, scale: 1.18, filter: 'blur(18px)' }
          : { opacity: 1, scale: 1, filter: 'blur(0px)' }
      }
      animate={
        isOpening
          ? { opacity: 0, scale: 1.18, filter: 'blur(18px)' }
          : { opacity: 1, scale: 1, filter: 'blur(0px)' }
      }
      transition={
        isOpening
          ? { duration: 1.35, delay: 2.05, ease: [0.22, 1, 0.36, 1] }
          : isClosing
            ? { duration: 1.05, ease: [0.22, 1, 0.36, 1] }
            : { duration: 0 }
      }
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden glass-ambient-bg px-4 py-6"
      role="dialog"
      aria-modal="true"
      aria-label={t.envelope.kicker}
    >
      {/* Ambient watercolor floral corners */}
      <FloralCornerTopLeft className="pointer-events-none absolute -top-4 -left-4 w-52 sm:w-72 opacity-80" />
      <FloralCornerTopLeft className="pointer-events-none absolute -bottom-4 -right-4 w-52 sm:w-72 rotate-180 opacity-80" />

      {/* Frosted Crystal Glass Envelope */}
      <div className="relative z-10 w-full max-w-md">
        {/* Rose Petal Burst emerging upward from behind the envelope */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[26%] z-0 flex justify-center overflow-visible"
        >
          {isOpening &&
            ROSE_PETAL_BURST.map((petal) => (
              <motion.svg
                key={petal.id}
                viewBox="0 0 32 40"
                initial={{
                  x: petal.startX,
                  y: 40,
                  scale: 0.35,
                  rotate: petal.rotateStart,
                  opacity: 0,
                }}
                animate={{
                  x: [petal.startX, petal.midX, petal.endX],
                  y: [40, petal.endY * 0.62, petal.endY],
                  scale: [0.35, petal.scale * 1.05, petal.scale * 0.88],
                  rotate: [
                    petal.rotateStart,
                    (petal.rotateStart + petal.rotateEnd) / 2,
                    petal.rotateEnd,
                  ],
                  opacity: [0, 0.95, 0.88, 0],
                }}
                transition={{
                  duration: petal.duration,
                  delay: petal.delay,
                  ease: [0.22, 1, 0.36, 1],
                  opacity: {
                    times: [0, 0.14, 0.68, 1],
                    duration: petal.duration,
                    delay: petal.delay,
                  },
                }}
                style={{
                  position: 'absolute',
                  width: 22,
                  height: 28,
                }}
                className="drop-shadow-[0_4px_10px_rgba(148,74,88,0.22)]"
              >
                <path
                  d="M16 3 C23 5, 29 13, 27 23 C25 32, 19 37, 16 37 C13 37, 6 31, 5 22 C4 12, 10 4, 16 3 Z"
                  fill={petal.fill}
                  fillOpacity="0.92"
                  stroke={petal.stroke}
                  strokeOpacity="0.45"
                  strokeWidth="0.7"
                />
                <path
                  d="M16 7 C19 10, 21 17, 19 26"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.42"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                />
              </motion.svg>
            ))}
        </div>

        <div className="relative z-10 mx-auto aspect-[4/3] w-full rounded-2xl border border-white/70 bg-white/25 backdrop-blur-2xl shadow-[0_28px_70px_-18px_rgba(62,38,30,0.28),inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-1px_0_rgba(255,255,255,0.3)]">
          {/* Animated Frosted Glass Top Flap (non-transformed wrapper enforces strict z-index above/below card) */}
          <div
            aria-hidden="true"
            style={{ perspective: '1200px' }}
            className={`pointer-events-none absolute inset-x-0 top-0 h-[58%] ${
              flapOnTop ? 'z-[25]' : 'z-[5]'
            }`}
          >
            <motion.div
              initial={shouldPlayClosing ? { rotateX: 165 } : { rotateX: 0 }}
              animate={isOpening ? { rotateX: 165 } : { rotateX: 0 }}
              transition={
                isOpening
                  ? { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
                  : isClosing
                    ? { duration: 0.8, delay: 1.85, ease: [0.22, 1, 0.36, 1] }
                    : { duration: 0 }
              }
              style={{ transformOrigin: 'top center' }}
              className="h-full w-full overflow-hidden rounded-t-2xl"
            >
              <svg viewBox="0 0 400 175" preserveAspectRatio="none" className="h-full w-full drop-shadow-sm">
                <defs>
                  <linearGradient id="glass-flap-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                    <stop offset="55%" stopColor="#FCF6F1" stopOpacity="0.82" />
                    <stop offset="100%" stopColor="#F0E4DC" stopOpacity="0.76" />
                  </linearGradient>
                </defs>
                <path
                  d="M 0.8,14 Q 0.8,0.8 14,0.8 L 386,0.8 Q 399.2,0.8 399.2,14 L 208,167 Q 200,174 192,167 Z"
                  fill="url(#glass-flap-grad)"
                  stroke="#FFFFFF"
                  strokeOpacity="0.95"
                  strokeWidth="1.3"
                />
              </svg>
            </motion.div>
          </div>

          {/* Inner Frosted Invitation Card (sits strictly above the open flap z-[5] and behind the pocket z-[15]) */}
          <motion.div
            initial={shouldPlayClosing ? { y: -112, opacity: 1 } : { y: 12, opacity: 0 }}
            animate={
              isOpening
                ? { y: -112, opacity: 1 }
                : { y: 12, opacity: 0 }
            }
            transition={
              isOpening
                ? { duration: 1.3, delay: 0.55, ease: [0.16, 1, 0.3, 1] }
                : isClosing
                  ? {
                      y: { duration: 1.05, delay: 0.8, ease: [0.4, 0, 0.2, 1] },
                      opacity: { duration: 0.3, delay: 1.55, ease: 'easeIn' },
                    }
                  : { duration: 0 }
            }
            aria-hidden={!isOpening && !isClosing}
            className="pointer-events-none absolute inset-x-4 top-3 bottom-3 z-[12] flex flex-col items-center justify-center rounded-xl glass-surface-strong px-5 py-6 text-center"
          >
            <p
              className={`text-[16px] font-medium text-[#7A5622] ${
                language === 'en' ? 'tracking-[0.22em] uppercase' : ''
              }`}
            >
              {t.envelope.kicker}
            </p>
            <FloralDivider className="my-2.5 h-5 w-40" />
            <h1 className="font-serif text-xl sm:text-2xl font-medium text-[#261814] leading-snug">
              {weddingConfig.couple.groomName[language]}{' '}
              <span
                className={
                  language === 'en' ? 'italic text-[#7A5622]' : 'text-[#7A5622]'
                }
              >
                {t.hero.and}
              </span>{' '}
              {weddingConfig.couple.brideName[language]}
            </h1>
            <p className="mt-2 max-w-xs text-xs sm:text-sm text-[#4A3832] leading-relaxed">
              {t.envelope.subtitle}
            </p>
          </motion.div>

          {/* Heavily Frosted Glass Lower Pocket Folds (obscures card inside) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[15] overflow-hidden rounded-2xl"
          >
            {/* Left frosted pocket flap */}
            <div
              style={{
                clipPath: 'polygon(0% 100%, 0% 0%, 50% 58.33%)',
                background:
                  'linear-gradient(135deg, rgba(252, 246, 242, 0.90) 0%, rgba(240, 228, 223, 0.84) 100%)',
                backdropFilter: 'blur(28px) saturate(145%)',
                WebkitBackdropFilter: 'blur(28px) saturate(145%)',
              }}
              className="absolute inset-0"
            />

            {/* Right frosted pocket flap */}
            <div
              style={{
                clipPath: 'polygon(100% 100%, 100% 0%, 50% 58.33%)',
                background:
                  'linear-gradient(225deg, rgba(248, 241, 237, 0.90) 0%, rgba(235, 222, 217, 0.85) 100%)',
                backdropFilter: 'blur(28px) saturate(145%)',
                WebkitBackdropFilter: 'blur(28px) saturate(145%)',
              }}
              className="absolute inset-0"
            />

            {/* Bottom frosted pocket flap */}
            <div
              style={{
                clipPath: 'polygon(0% 100%, 50% 50.67%, 100% 100%)',
                background:
                  'linear-gradient(180deg, rgba(255, 252, 249, 0.95) 0%, rgba(245, 236, 231, 0.90) 100%)',
                backdropFilter: 'blur(32px) saturate(150%)',
                WebkitBackdropFilter: 'blur(32px) saturate(150%)',
              }}
              className="absolute inset-0"
            />

            {/* Delicate specular white seam lines */}
            <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="relative h-full w-full">
              <polyline
                points="0,0 200,175 400,0"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.82"
                strokeWidth="1.2"
              />
              <polyline
                points="0,300 200,152 400,300"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.95"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          {/* Wax Seal Button on Flap Tip */}
          <motion.button
            type="button"
            onClick={handleOpen}
            disabled={phase !== 'idle'}
            aria-label={t.envelope.openButton}
            initial={
              shouldPlayClosing
                ? { scale: 1.2, opacity: 0, y: -14 }
                : { scale: 1, opacity: 1, y: 0 }
            }
            animate={
              isOpening
                ? { scale: 1.18, opacity: 0, y: -16 }
                : { scale: 1, opacity: 1, y: 0 }
            }
            whileHover={phase === 'idle' ? { scale: 1.06 } : undefined}
            whileTap={phase === 'idle' ? { scale: 0.96 } : undefined}
            transition={
              isClosing
                ? { duration: 0.5, delay: 2.45, ease: [0.16, 1, 0.3, 1] }
                : { duration: 0.4 }
            }
            className="absolute left-1/2 top-[53%] z-30 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full focus-visible:ring-2 focus-visible:ring-[#7A5622] disabled:pointer-events-none"
          >
            <WaxSealEmblem
              initials={weddingConfig.couple.initials}
              className="h-20 w-20 sm:h-24 sm:w-24"
            />
          </motion.button>
        </div>

        {/* Open Invitation Frosted Glass Button Below Envelope */}
        <motion.div
          initial={shouldPlayClosing ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            isClosing
              ? { duration: 0.5, delay: 2.6, ease: [0.16, 1, 0.3, 1] }
              : { duration: 0 }
          }
          className="mt-8 flex flex-col items-center text-center"
        >
          <button
            type="button"
            onClick={handleOpen}
            disabled={phase !== 'idle'}
            className={`glass-button-primary inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl px-8 py-3 text-sm font-medium active:scale-[0.98] disabled:opacity-70 whitespace-nowrap cursor-pointer ${
              language === 'en' ? 'tracking-wide' : ''
            }`}
          >
            <Sparkles className="h-4 w-4 text-[#E6CFA0]" aria-hidden="true" />
            <span>{t.envelope.openButton}</span>
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};
