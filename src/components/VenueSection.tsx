import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { weddingConfig, type Language } from '../weddingConfig';
import { uiStrings } from '../strings';
import { FloralDivider } from './BotanicalDecor';

interface VenueSectionProps {
  language: Language;
}

export const VenueSection: React.FC<VenueSectionProps> = ({ language }) => {
  const [venueImgError, setVenueImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const t = uiStrings[language];

  const embedUrl =
    weddingConfig.venue.googleMapsEmbedUrl.trim() ||
    `https://maps.google.com/maps?q=${encodeURIComponent(
      `${weddingConfig.venue.name.en} ${weddingConfig.venue.address.en}`
    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      id="venue"
      className="border-b border-white/40 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p
            className={`text-[17px] font-medium text-[#7A5622] ${
              language === 'en' ? 'tracking-[0.22em] uppercase' : ''
            }`}
          >
            {t.venue.sectionKicker}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#261814] sm:text-4xl lg:text-5xl text-balance">
            {t.venue.sectionTitle}
          </h2>
          <FloralDivider className="mx-auto my-6 h-5 w-48" />
        </motion.div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Frosted Glass Venue Photo & Address Column */}
          <div className="glass-surface flex flex-col justify-between overflow-hidden rounded-3xl lg:col-span-5">
            {weddingConfig.venue.photo && (
              <div className="aspect-[16/10] w-full overflow-hidden bg-white/30">
                {!venueImgError ? (
                  <img
                    src={weddingConfig.venue.photo}
                    alt={weddingConfig.venue.name[language]}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setVenueImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-white/40 to-[#E8EDE6]/60 p-6">
                    <MapPin className="h-8 w-8 text-[#3E5942]" aria-hidden="true" />
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
              <div>
                <h3 className="font-serif text-2xl font-medium text-[#261814] sm:text-3xl">
                  {weddingConfig.venue.name[language]}
                </h3>

                <div className="mt-4 flex items-start gap-3 text-sm text-[#43322D]">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5622]"
                    aria-hidden="true"
                  />
                  <div>
                    <p
                      className={`text-[17px] font-medium text-[#7A5622] ${
                        language === 'en' ? 'tracking-[0.14em] uppercase' : ''
                      }`}
                    >
                      {t.venue.addressLabel}
                    </p>
                    <p className="mt-1 leading-relaxed">
                      {weddingConfig.venue.address[language]}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={weddingConfig.venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-button-primary inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-medium sm:w-auto whitespace-nowrap"
                >
                  <Navigation className="h-4 w-4 text-[#E6CFA0]" aria-hidden="true" />
                  <span>{t.venue.directionsButton}</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Crystal Glass Google Maps Interactive Embed */}
          <div className="glass-surface flex flex-col rounded-3xl p-3 lg:col-span-7">
            <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-2xl border border-white/60 bg-white/30 lg:min-h-[420px]">
              <iframe
                title={weddingConfig.venue.name[language]}
                src={embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full min-h-[320px] border-0 lg:min-h-[420px]"
                allowFullScreen
              />
            </div>
            <p className="px-2 pt-3 pb-1 text-xs text-[#4A3832]">
              {t.venue.mapCaption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
