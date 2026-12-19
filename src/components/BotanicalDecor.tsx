import React from 'react';

interface FloralProps {
  className?: string;
}

export const FloralCornerTopLeft: React.FC<FloralProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 260 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    {/* Soft Watercolor Blush Wash */}
    <circle cx="65" cy="70" r="54" fill="#E8C5C8" fillOpacity="0.28" />
    <circle cx="118" cy="48" r="36" fill="#E8EDE6" fillOpacity="0.45" />
    <circle cx="44" cy="130" r="38" fill="#E8EDE6" fillOpacity="0.38" />

    {/* Botanical Eucalyptus Leaves */}
    <path
      d="M18 190C34 140 62 96 112 58C144 34 185 24 230 22"
      stroke="#6E7F6B"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeOpacity="0.7"
    />
    <ellipse cx="78" cy="112" rx="18" ry="9" transform="rotate(-35 78 112)" fill="#6E7F6B" fillOpacity="0.22" stroke="#6E7F6B" strokeOpacity="0.45" strokeWidth="0.8" />
    <ellipse cx="108" cy="88" rx="15" ry="7.5" transform="rotate(-15 108 88)" fill="#6E7F6B" fillOpacity="0.18" stroke="#6E7F6B" strokeOpacity="0.45" strokeWidth="0.8" />
    <ellipse cx="148" cy="52" rx="16" ry="7" transform="rotate(14 148 52)" fill="#6E7F6B" fillOpacity="0.2" stroke="#6E7F6B" strokeOpacity="0.45" strokeWidth="0.8" />
    <ellipse cx="48" cy="152" rx="14" ry="7" transform="rotate(-55 48 152)" fill="#6E7F6B" fillOpacity="0.18" stroke="#6E7F6B" strokeOpacity="0.45" strokeWidth="0.8" />

    {/* Delicate Garden Rose Blossom */}
    <g transform="translate(64 68)">
      <path d="M0 -24C14 -24 24 -13 24 0C24 14 13 24 0 24C-14 24 -24 13 -24 0C-24 -14 -13 -24 0 -24Z" fill="#E8C5C8" fillOpacity="0.55" />
      <path d="M0 -17C10 -17 17 -9 17 0C17 10 9 17 0 17C-10 17 -17 9 -17 0C-17 -10 -9 -17 0 -17Z" fill="#F4D7D9" fillOpacity="0.7" stroke="#B6747B" strokeOpacity="0.45" strokeWidth="0.8" />
      <path d="M-8 -4C-5 -10 5 -10 9 -4C11 2 6 9 -1 9C-7 9 -10 3 -8 -4Z" stroke="#B6747B" strokeOpacity="0.6" strokeWidth="0.9" fill="#E8C5C8" fillOpacity="0.4" />
      <path d="M-3 -1C-1 -4 3 -4 4 -1C5 2 2 4 -1 4C-3 4 -4 1 -3 -1Z" stroke="#8A6D3B" strokeOpacity="0.65" strokeWidth="0.8" />
    </g>

    {/* Secondary Ivory Blossom */}
    <g transform="translate(122 44)">
      <circle cx="0" cy="0" r="15" fill="#FDFBF7" fillOpacity="0.85" stroke="#B5945B" strokeOpacity="0.45" strokeWidth="0.8" />
      <circle cx="0" cy="0" r="8" fill="#E8C5C8" fillOpacity="0.35" stroke="#B5945B" strokeOpacity="0.5" strokeWidth="0.7" />
      <circle cx="0" cy="0" r="2.2" fill="#B5945B" fillOpacity="0.7" />
    </g>

    {/* Gold Botanical Berry Accents */}
    <circle cx="176" cy="36" r="2.5" fill="#B5945B" fillOpacity="0.65" />
    <circle cx="188" cy="28" r="1.8" fill="#B5945B" fillOpacity="0.5" />
    <circle cx="34" cy="118" r="2.2" fill="#B5945B" fillOpacity="0.6" />
  </svg>
);

export const FloralDivider: React.FC<FloralProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 320 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <line x1="16" y1="20" x2="122" y2="20" stroke="#B5945B" strokeOpacity="0.38" strokeWidth="0.9" />
    <line x1="198" y1="20" x2="304" y2="20" stroke="#B5945B" strokeOpacity="0.38" strokeWidth="0.9" />
    <path
      d="M132 20C140 12 148 12 154 20C148 28 140 28 132 20Z"
      fill="#6E7F6B"
      fillOpacity="0.22"
      stroke="#6E7F6B"
      strokeOpacity="0.55"
      strokeWidth="0.8"
    />
    <path
      d="M188 20C180 12 172 12 166 20C172 28 180 28 188 20Z"
      fill="#6E7F6B"
      fillOpacity="0.22"
      stroke="#6E7F6B"
      strokeOpacity="0.55"
      strokeWidth="0.8"
    />
    <circle cx="160" cy="20" r="6" fill="#E8C5C8" fillOpacity="0.6" stroke="#B5945B" strokeOpacity="0.7" strokeWidth="0.9" />
    <circle cx="160" cy="20" r="2" fill="#8A6D3B" />
  </svg>
);

export const WaxSealEmblem: React.FC<{ initials: string; className?: string }> = ({
  initials,
  className = '',
}) => (
  <div
    className={`relative inline-flex items-center justify-center select-none ${className}`}
    style={{
      filter: 'drop-shadow(0 10px 22px rgba(92, 70, 34, 0.30))',
    }}
  >
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <radialGradient
          id="gold-wax-heart-grad"
          cx="0.34"
          cy="0.30"
          r="0.72"
        >
          <stop offset="0%" stopColor="#E5CE9E" />
          <stop offset="50%" stopColor="#C4A265" />
          <stop offset="100%" stopColor="#9B7B42" />
        </radialGradient>

        <radialGradient
          id="gold-wax-heart-inset"
          cx="0.50"
          cy="0.46"
          r="0.55"
        >
          <stop offset="70%" stopColor="#483414" stopOpacity="0" />
          <stop offset="100%" stopColor="#483414" stopOpacity="0.28" />
        </radialGradient>
      </defs>

      {/* Main Champagne Gold Wax Heart */}
      <path
        d="M 50 22 C 42 5, 14 4, 6 26 C -1 47, 14 68, 50 96 C 86 68, 101 47, 94 26 C 86 4, 58 5, 50 22 Z"
        fill="url(#gold-wax-heart-grad)"
      />

      {/* Subtle Wax Edge Depth */}
      <path
        d="M 50 22 C 42 5, 14 4, 6 26 C -1 47, 14 68, 50 96 C 86 68, 101 47, 94 26 C 86 4, 58 5, 50 22 Z"
        fill="url(#gold-wax-heart-inset)"
      />

      {/* Outer Wax Ridge */}
      <g transform="translate(50 50) scale(0.88) translate(-50 -50)">
        <path
          d="M 50 22 C 42 5, 14 4, 6 26 C -1 47, 14 68, 50 96 C 86 68, 101 47, 94 26 C 86 4, 58 5, 50 22 Z"
          stroke="#FBF8F3"
          strokeOpacity="0.48"
          strokeWidth="1.3"
        />
      </g>

      {/* Inner Wax Ridge */}
      <g transform="translate(50 50) scale(0.78) translate(-50 -50)">
        <path
          d="M 50 22 C 42 5, 14 4, 6 26 C -1 47, 14 68, 50 96 C 86 68, 101 47, 94 26 C 86 4, 58 5, 50 22 Z"
          stroke="#6E5222"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
      </g>
    </svg>

    <span
      className="relative z-10 -mt-1.5 font-initials text-xl sm:text-2xl text-[#382A14]"
      style={{
        textShadow: '0 1px 0 rgba(255, 250, 235, 0.45)',
      }}
    >
      {initials}
    </span>
  </div>
);
