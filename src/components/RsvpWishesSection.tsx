import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Heart, Loader2 } from 'lucide-react';
import type { Language } from '../weddingConfig';
import { uiStrings } from '../strings';
import {
  fetchApprovedWishes,
  submitGuestWish,
  type GuestWish,
} from '../services/guestbookService';
import { FloralDivider } from './BotanicalDecor';

interface RsvpWishesSectionProps {
  language: Language;
}

export const RsvpWishesSection: React.FC<RsvpWishesSectionProps> = ({ language }) => {
  const t = uiStrings[language];
  const prefersReducedMotion = useReducedMotion();

  const [wishes, setWishes] = useState<GuestWish[]>([]);
  const [wishName, setWishName] = useState('');
  const [wishMessage, setWishMessage] = useState('');
  const [wishSubmitting, setWishSubmitting] = useState(false);
  const [wishError, setWishError] = useState<string | null>(null);
  const [wishSuccess, setWishSuccess] = useState(false);

  useEffect(() => {
    fetchApprovedWishes().then(setWishes).catch(() => {});
  }, []);

  const handleWishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setWishError(null);
    setWishSuccess(false);

    if (!wishName.trim() || !wishMessage.trim()) {
      setWishError(t.wishes.validationError);
      return;
    }

    setWishSubmitting(true);
    try {
      const savedWish = await submitGuestWish({
        guestName: wishName,
        message: wishMessage,
      });
      setWishes((prev) => [savedWish, ...prev]);
      setWishName('');
      setWishMessage('');
      setWishSuccess(true);
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      setWishError(code === 'INVALID_WISH' ? t.wishes.validationError : t.wishes.submitError);
    } finally {
      setWishSubmitting(false);
    }
  };

  const formatWishDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(language === 'my' ? 'my-MM' : 'en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(new Date(iso));
    } catch {
      return '';
    }
  };

  return (
    <section
      id="wishes"
      className="border-b border-white/40 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface flex flex-col justify-between rounded-3xl p-7 sm:p-10"
        >
          <div>
            <p
              className={`text-[17px] font-medium text-[#3E5942] ${
                language === 'en' ? 'tracking-[0.22em] uppercase' : ''
              }`}
            >
              {t.wishes.sectionKicker}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#261814] sm:text-4xl">
              {t.wishes.sectionTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#43322D]">
              {t.wishes.sectionSubtitle}
            </p>

            <form onSubmit={handleWishSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="wish-name"
                  className={`block text-[17px] font-medium text-[#43322D] ${
                    language === 'en' ? 'tracking-[0.12em] uppercase' : ''
                  }`}
                >
                  {t.wishes.nameLabel}
                </label>
                <input
                  id="wish-name"
                  type="text"
                  required
                  maxLength={100}
                  value={wishName}
                  onChange={(e) => setWishName(e.target.value)}
                  placeholder={t.wishes.namePlaceholder}
                  className="glass-input mt-1.5 block min-h-[44px] w-full rounded-xl px-3.5 py-2 text-sm placeholder:text-[#5C4942]/65"
                />
              </div>

              <div>
                <label
                  htmlFor="wish-message"
                  className={`block text-[17px] font-medium text-[#43322D] ${
                    language === 'en' ? 'tracking-[0.12em] uppercase' : ''
                  }`}
                >
                  {t.wishes.messageLabel}
                </label>
                <textarea
                  id="wish-message"
                  rows={3}
                  required
                  maxLength={500}
                  value={wishMessage}
                  onChange={(e) => setWishMessage(e.target.value)}
                  placeholder={t.wishes.messagePlaceholder}
                  className="glass-input mt-1.5 block w-full rounded-xl px-3.5 py-2 text-sm placeholder:text-[#5C4942]/65"
                />
              </div>

              {wishError && (
                <p role="alert" className="text-xs font-medium text-[#922B37]">
                  {wishError}
                </p>
              )}

              {wishSuccess && (
                <p
                  role="status"
                  className="flex items-center gap-2 text-xs font-medium text-[#2F5334]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.wishes.successNotice}</span>
                </p>
              )}

              <button
                type="submit"
                disabled={wishSubmitting}
                className="glass-button-secondary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-medium disabled:opacity-60 cursor-pointer"
              >
                {wishSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Heart className="h-4 w-4 text-[#924C57]" aria-hidden="true" />
                )}
                <span>{wishSubmitting ? t.wishes.submitting : t.wishes.submitButton}</span>
              </button>
            </form>

            <FloralDivider className="my-7 h-4 w-40" />

            {/* Approved Guest Wishes Feed */}
            <div className="max-h-72 space-y-5 overflow-y-auto pr-1">
              {wishes.length === 0 ? (
                <p className="text-sm italic text-[#4A3832]">{t.wishes.emptyState}</p>
              ) : (
                wishes.map((wish) => (
                  <article
                    key={wish.id}
                    className="border-b border-white/50 pb-4 last:border-b-0 last:pb-0"
                  >
                    <p className="text-sm leading-relaxed text-[#261814]">
                      “{wish.message}”
                    </p>
                    <div className="mt-2 flex items-center gap-2 text-xs text-[#4A3832]">
                      <span className="font-medium text-[#7A5622]">{wish.guestName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatWishDate(wish.createdAt)}</span>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
