import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Clock, HeartHandshake } from 'lucide-react';
import { weddingConfig, type Language } from '../weddingConfig';
import { uiStrings } from '../strings';
import { FloralDivider } from './BotanicalDecor';

interface DetailsSectionProps {
  language: Language;
}

interface TimeRemaining {
  completed: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeRemaining(targetISO: string): TimeRemaining {
  const targetMs = new Date(targetISO).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return { completed: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { completed: false, days, hours, minutes, seconds };
}

export const DetailsSection: React.FC<DetailsSectionProps> = ({ language }) => {
  const [countdown, setCountdown] = useState<TimeRemaining>(() =>
    calculateTimeRemaining(weddingConfig.event.weddingDateISO)
  );
  const prefersReducedMotion = useReducedMotion();
  const t = uiStrings[language];

  useEffect(() => {
    const update = () => {
      setCountdown(calculateTimeRemaining(weddingConfig.event.weddingDateISO));
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (value: number) => String(value).padStart(2, '0');

  return (
    <section
      id="details"
      className="border-b border-white/40 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface rounded-3xl px-6 py-10 text-center sm:px-12 sm:py-12"
        >
          <p
            className={`font-serif text-[27px] leading-[1.55] font-medium text-[#7A5622] ${
              language === 'en' ? 'tracking-[0.22em] uppercase' : ''
            }`}
          >
            {t.details.sectionKicker}
          </p>
          <h2 className="mt-3 font-sans text-[20px] leading-relaxed font-medium text-[#261814] sm:text-[26px] lg:text-[38px] text-balance">
            {t.details.sectionTitle}
          </h2>
          <FloralDivider className="mx-auto my-6 h-5 w-48" />
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#43322D] sm:text-base">
            {weddingConfig.event.invitationMessage[language]}
          </p>
          <FloralDivider className="mx-auto my-6 h-5 w-48" />

          {/* Parents Names Symmetry
          <div className="mt-10 grid grid-cols-1 gap-8 border-y border-white/55 py-8 sm:grid-cols-2 sm:gap-12">
            <div className="text-center">
              <p
                className={`text-[17px] font-medium text-[#3E5942] ${
                  language === 'en' ? 'tracking-[0.16em] uppercase' : ''
                }`}
              >
                {t.details.groomParentsLabel}
              </p>
              <p className="mt-2 font-serif text-xl font-medium text-[#261814] sm:text-2xl">
                {weddingConfig.couple.groomParents[language]}
              </p>
            </div>
            <div className="text-center">
              <p
                className={`text-[17px] font-medium text-[#3E5942] ${
                  language === 'en' ? 'tracking-[0.16em] uppercase' : ''
                }`}
              >
                {t.details.brideParentsLabel}
              </p>
              <p className="mt-2 font-serif text-xl font-medium text-[#261814] sm:text-2xl">
                {weddingConfig.couple.brideParents[language]}
              </p>
            </div> 
          </div> */}

          {/* Date, Day, Time Summary Strip */}
          <div className="mt-8 grid grid-cols-1 gap-6 text-center sm:grid-cols-3">
            <div className="px-4 py-2">
              <p
                className={`text-[17px] font-medium text-[#7A5622] ${
                  language === 'en' ? 'tracking-[0.16em] uppercase' : ''
                }`}
              >
                {t.details.dateLabel}
              </p>
              <p className="mt-2 font-serif text-lg font-medium text-[#261814] sm:text-xl">
                {weddingConfig.event.displayDate[language]}
              </p>
            </div>
            <div className="border-y border-white/50 px-4 py-4 sm:border-x sm:border-y-0 sm:py-2">
              <p
                className={`text-[17px] font-medium text-[#7A5622] ${
                  language === 'en' ? 'tracking-[0.16em] uppercase' : ''
                }`}
              >
                {t.details.dayLabel}
              </p>
              <p className="mt-2 font-serif text-lg font-medium text-[#261814] sm:text-xl">
                {weddingConfig.event.displayDay[language]}
              </p>
            </div>
            <div className="px-4 py-2">
              <p
                className={`text-[17px] font-medium text-[#7A5622] ${
                  language === 'en' ? 'tracking-[0.16em] uppercase' : ''
                }`}
              >
                {t.details.timeLabel}
              </p>
              <p className="mt-2 font-serif text-lg font-medium text-[#261814] sm:text-xl">
                {weddingConfig.event.displayTime[language]}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Ceremony & Reception Schedule Glass Cards */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          <div className="glass-surface flex flex-col justify-between rounded-3xl p-7 sm:p-8">
            <div>
              <div className="flex items-center gap-2.5 text-[#7A5622]">
                <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span
                  className={`text-[17px] font-medium ${
                    language === 'en' ? 'tracking-[0.15em] uppercase' : ''
                  }`}
                >
                  {weddingConfig.event.ceremony.time[language]}
                </span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-medium text-[#261814]">
                {weddingConfig.event.ceremony.title[language]}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#43322D]">
                {weddingConfig.event.ceremony.description[language]}
              </p>
            </div>
          </div>

          <div className="glass-surface flex flex-col justify-between rounded-3xl p-7 sm:p-8">
            <div>
              <div className="flex items-center gap-2.5 text-[#3E5942]">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span
                  className={`text-[17px] font-medium ${
                    language === 'en' ? 'tracking-[0.15em] uppercase' : ''
                  }`}
                >
                  {weddingConfig.event.reception.time[language]}
                </span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-medium text-[#261814]">
                {weddingConfig.event.reception.title[language]}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#43322D]">
                {weddingConfig.event.reception.description[language]}
              </p>
            </div>
          </div>
        </div>

        {/* Frosted Glass Countdown Timer */}
        <div className="glass-surface mt-10 rounded-3xl px-6 py-10 text-center sm:px-10">
          {!countdown.completed ? (
            <>
              <p
                className={`text-[17px] font-medium text-[#7A5622] ${
                  language === 'en' ? 'tracking-[0.2em] uppercase' : ''
                }`}
              >
                {t.details.countdownTitle}
              </p>
              <div className="mx-auto mt-6 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
                {[
                  { value: countdown.days, label: t.details.days },
                  { value: countdown.hours, label: t.details.hours },
                  { value: countdown.minutes, label: t.details.minutes },
                  { value: countdown.seconds, label: t.details.seconds },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="glass-tile rounded-2xl px-4 py-5"
                  >
                    <div className="font-serif text-4xl font-semibold text-[#261814] tabular-nums sm:text-5xl">
                      {pad(item.value)}
                    </div>
                    <div
                      className={`mt-1.5 text-[17px] font-medium text-[#4A3832] ${
                        language === 'en' ? 'tracking-[0.14em] uppercase' : ''
                      }`}
                    >
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="mx-auto max-w-xl py-2">
              <HeartHandshake className="mx-auto h-7 w-7 text-[#7A5622]" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-2xl font-medium text-[#261814] sm:text-3xl">
                {t.details.completedTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#43322D] sm:text-base">
                {t.details.completedMessage}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
