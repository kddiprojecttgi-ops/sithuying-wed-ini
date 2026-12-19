import React, { useEffect, useState } from 'react';
import { Check, Copy, Download, Share2 } from 'lucide-react';
import { weddingConfig, type Language } from '../weddingConfig';
import { uiStrings } from '../strings';

interface ShareQrSectionProps {
  language: Language;
}

export const ShareQrSection: React.FC<ShareQrSectionProps> = ({ language }) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const t = uiStrings[language];

  const shareUrl =
    weddingConfig.publicUrl.trim() ||
    (typeof window !== 'undefined' ? window.location.href.split('#')[0] : '');

  useEffect(() => {
    if (!shareUrl) return;
    let active = true;
    import('qrcode')
      .then(({ default: QRCode }) =>
        QRCode.toDataURL(shareUrl, {
          width: 320,
          margin: 2,
          color: {
            dark: '#2A2421',
            light: '#FDFBF7',
          },
        })
      )
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [shareUrl]);

  const handleCopyLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback textarea copy
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${weddingConfig.couple.brideName[language]} & ${weddingConfig.couple.groomName[language]} — ${t.envelope.kicker}`,
          text: weddingConfig.event.heroMessage[language],
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or share unavailable — fallback to copy
      }
    }
    await handleCopyLink();
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = 'wedding-invitation-qr.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="border-b border-white/40 py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="glass-surface grid grid-cols-1 items-center gap-8 rounded-3xl p-7 sm:p-10 md:grid-cols-12">
          {/* Share Actions */}
          <div className="md:col-span-7 text-center md:text-left">
            <p
              className={`text-[17px] font-medium text-[#7A5622] ${
                language === 'en' ? 'tracking-[0.2em] uppercase' : ''
              }`}
            >
              {t.share.sectionKicker}
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-[#261814] sm:text-3xl">
              {t.share.sectionTitle}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#43322D]">
              {t.share.qrDescription}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <button
                type="button"
                onClick={handleNativeShare}
                className="glass-button-primary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium whitespace-nowrap cursor-pointer"
              >
                <Share2 className="h-4 w-4 text-[#E6CFA0]" aria-hidden="true" />
                <span>{t.share.shareButton}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="glass-button-secondary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium whitespace-nowrap cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#3E5942]" aria-hidden="true" />
                    <span>{t.share.copiedConfirm}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#7A5622]" aria-hidden="true" />
                    <span>{t.share.copyButton}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* QR Code & PNG Download */}
          <div className="flex flex-col items-center justify-center md:col-span-5">
            {qrDataUrl && (
              <div className="rounded-2xl border border-white/80 bg-white/82 p-3 shadow-[0_14px_30px_-14px_rgba(62,38,30,0.2)] backdrop-blur-xl">
                <img
                  src={qrDataUrl}
                  alt={t.share.qrTitle}
                  className="h-36 w-36 rounded-lg object-contain"
                />
              </div>
            )}
            <button
              type="button"
              onClick={handleDownloadQr}
              disabled={!qrDataUrl}
              className="mt-3 inline-flex min-h-[40px] items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-[#7A5622] underline decoration-[#7A5622]/45 underline-offset-4 transition-colors hover:text-[#261814] disabled:opacity-50 whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.share.downloadQrButton}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
