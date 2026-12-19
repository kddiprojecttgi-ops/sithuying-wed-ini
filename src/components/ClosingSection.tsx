import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Heart, RotateCcw } from 'lucide-react';
import { weddingConfig, type Language } from '../weddingConfig';
import { uiStrings } from '../strings';
import { FloralCornerTopLeft, FloralDivider } from './BotanicalDecor';

interface ClosingSectionProps {
  language: Language;
  onReplayEnvelope: () => void;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({
  language,
  onReplayEnvelope,
}) => {
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const t = uiStrings[language];

  return (
    <footer
      id="closing"
      className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-28"
    >
      <FloralCornerTopLeft className="pointer-events-none absolute -top-4 -left-4 w-44 sm:w-64 opacity-70" />
      <FloralCornerTopLeft className="pointer-events-none absolute -bottom-4 -right-4 w-44 sm:w-64 rotate-180 opacity-70" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Final Couple Photograph in Crystal Glass Frame */}
          <div className="glass-image-frame mx-auto max-w-2xl overflow-hidden rounded-3xl p-2.5">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-white/30">
              {!imgError ? (
                <img
                  src={weddingConfig.couple.closingPhoto}
                  alt={`${weddingConfig.couple.brideName[language]} & ${weddingConfig.couple.groomName[language]}`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-white/40 to-[#E8C5C8]/40">
                  <Heart className="h-8 w-8 text-[#7A5622]" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>

          <div className="glass-surface mx-auto mt-10 max-w-3xl rounded-3xl px-5 py-10 sm:px-10 sm:py-12">
            <FloralDivider className="mx-auto mb-7 h-5 w-48" />

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#261814] sm:text-lg">
              {weddingConfig.closing.thankYouMessage[language]}
            </p>

            <p className="mx-auto mt-4 max-w-xl text-sm italic text-[#4A3832] sm:text-base">
              {weddingConfig.closing.bestWishesMessage[language]}
            </p>

            <h2 className="mt-8 flex flex-col items-center justify-center gap-0.5 font-serif text-2xl font-medium leading-[1.45] text-[#261814] sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-2.5 sm:text-3xl lg:text-[34px]">
              <span className="max-w-full break-words">{weddingConfig.couple.groomName[language]}</span>
              <span
                className={`text-lg sm:text-2xl lg:text-[26px] ${
                  language === 'en' ? 'italic text-[#7A5622]' : 'text-[#7A5622]'
                }`}
              >
                {t.hero.and}
              </span>
              <span className="max-w-full break-words">{weddingConfig.couple.brideName[language]}</span>
            </h2>

            <p
              className={`mt-3 text-[17px] font-medium text-[#7A5622] ${
                language === 'en' ? 'tracking-[0.2em] uppercase' : ''
              }`}
            >
              {weddingConfig.event.displayDate[language]}
            </p>

            <div className="mt-9 flex items-center justify-center">
              <button
                type="button"
                onClick={onReplayEnvelope}
                className="glass-button-secondary inline-flex min-h-[42px] items-center gap-2 rounded-xl px-5 py-2 text-xs font-medium cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#7A5622]" aria-hidden="true" />
                <span>{t.closing.replayEnvelope}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
