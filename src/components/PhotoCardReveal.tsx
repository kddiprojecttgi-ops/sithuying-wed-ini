import React, { useEffect, useRef, useState } from 'react';

interface PhotoCardRevealProps {
  children: (photoVisible: boolean) => React.ReactNode;
  /** Keep hidden and avoid triggering until the envelope overlay is dismissed */
  enabled?: boolean;
  /** Extra classes for the always-visible frame container */
  className?: string;
}

/**
 * Keeps the photo frame always visible from initial load and triggers
 * `photoVisible = true` once at least 75% of the frame enters the viewport.
 */
export const PhotoCardReveal: React.FC<PhotoCardRevealProps> = ({
  children,
  enabled = true,
  className = '',
}) => {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [photoVisible, setPhotoVisible] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setPhotoVisible(false);
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhotoVisible(true);
      return;
    }

    const node = frameRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const viewportHeight = entry.rootBounds?.height ?? window.innerHeight;
          const isTallForViewport = entry.boundingClientRect.height > viewportHeight * 0.95;
          if (
            entry.isIntersecting &&
            (entry.intersectionRatio >= 0.75 || (isTallForViewport && entry.intersectionRatio >= 0.5))
          ) {
            setPhotoVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: [0.5, 0.75] }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [enabled]);

  return (
    <div ref={frameRef} className={className}>
      {children(photoVisible)}
    </div>
  );
};

export const PhotoFade: React.FC<{ visible: boolean; children: React.ReactNode }> = ({
  visible,
  children,
}) => (
  <div
    className="h-full w-full"
    style={{
      opacity: visible ? 1 : 0,
      transition: visible ? 'opacity 2000ms ease-in-out' : 'none',
    }}
  >
    {children}
  </div>
);
