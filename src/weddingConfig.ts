import { weddingContentStrings, type BilingualText, type Language } from './strings';

export type { BilingualText, Language };

export interface TimelineMilestone {
  id: string;
  date: BilingualText;
  title: BilingualText;
  description: BilingualText;
  image: string;
  imageAlt: BilingualText;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: BilingualText;
  caption: BilingualText;
}

export interface WeddingConfig {
  /** Default website language ('en' for English, 'my' for Myanmar) */
  defaultLanguage: Language;

  /**
   * Public URL of the deployed wedding invitation (used for Share & QR Code).
   * Leave empty ('') to automatically use the current browser URL.
   */
  publicUrl: string;

  couple: {
    brideName: BilingualText;
    groomName: BilingualText;
    /** 2–3 characters shown on the envelope wax seal & navigation monogram */
    initials: string;
    brideParents: BilingualText;
    groomParents: BilingualText;
    /** Hero portrait image (recommended 3:4 vertical portrait) */
    heroPhoto: string;
    /** Closing landscape image (recommended 16:9 wide shot) */
    closingPhoto: string;
  };

  event: {
    /**
     * Exact ISO 8601 date & time used by the automatic countdown timer.
     * Format: 'YYYY-MM-DDTHH:MM:SS+06:30' (Myanmar Time UTC+6:30)
     */
    weddingDateISO: string;
    displayDate: BilingualText;
    displayDay: BilingualText;
    displayTime: BilingualText;
    heroMessage: BilingualText;
    invitationMessage: BilingualText;
    ceremony: {
      title: BilingualText;
      time: BilingualText;
      description: BilingualText;
    };
    reception: {
      title: BilingualText;
      time: BilingualText;
      description: BilingualText;
    };
  };

  venue: {
    name: BilingualText;
    address: BilingualText;
    /** Optional photograph of the wedding venue */
    photo: string;
    /** Direct Google Maps URL opened when guests click "Get Directions" */
    googleMapsUrl: string;
    /**
     * Optional custom Google Maps embed iframe URL.
     * Leave empty ('') to auto-generate an embed from the venue name and address.
     */
    googleMapsEmbedUrl: string;
  };

  loveStory: {
    intro: BilingualText;
    milestones: TimelineMilestone[];
  };

  gallery: GalleryPhoto[];

  closing: {
    thankYouMessage: BilingualText;
    bestWishesMessage: BilingualText;
  };

  music: {
    /**
     * Direct link to an MP3 / M4A audio file (e.g. '/music/our-song.mp3').
     * When left empty (''), the built-in romantic ambient piano & chime melody plays automatically.
     */
    url: string;
    title: BilingualText;
  };
}

/**
 * ============================================================================
 * CENTRALIZED WEDDING CONFIGURATION
 * ============================================================================
 * All text strings are imported from `./strings.ts`.
 * Update dates, image paths, map links, and audio URLs below.
 * ============================================================================
 */
export const weddingConfig: WeddingConfig = {
  defaultLanguage: 'my',
  publicUrl: '',

  couple: {
    brideName: weddingContentStrings.couple.brideName,
    groomName: weddingContentStrings.couple.groomName,
    initials: weddingContentStrings.couple.initials,
    brideParents: weddingContentStrings.couple.brideParents,
    groomParents: weddingContentStrings.couple.groomParents,
    heroPhoto: '/src/assets/images/hero_couple_portrait_1797485330459.jpg',
    closingPhoto: '/src/assets/images/closing_couple_sunset_1797485332211.jpg',
  },

  event: {
    weddingDateISO: '2027-02-14T10:00:00+06:30',
    displayDate: weddingContentStrings.event.displayDate,
    displayDay: weddingContentStrings.event.displayDay,
    displayTime: weddingContentStrings.event.displayTime,
    heroMessage: weddingContentStrings.event.heroMessage,
    invitationMessage: weddingContentStrings.event.invitationMessage,
    ceremony: weddingContentStrings.event.ceremony,
    reception: weddingContentStrings.event.reception,
  },

  venue: {
    name: weddingContentStrings.venue.name,
    address: weddingContentStrings.venue.address,
    photo: '/src/assets/images/venue_garden_pavilion_1797485328507.jpg',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Yangon+Botanical+Garden',
    googleMapsEmbedUrl: '',
  },

  loveStory: {
    intro: weddingContentStrings.loveStory.intro,
    milestones: [
      {
        id: 'milestone-1',
        date: weddingContentStrings.loveStory.milestones.milestone1.date,
        title: weddingContentStrings.loveStory.milestones.milestone1.title,
        description: weddingContentStrings.loveStory.milestones.milestone1.description,
        image: '/src/assets/images/story_first_meet_1797485329929.jpg',
        imageAlt: weddingContentStrings.loveStory.milestones.milestone1.imageAlt,
      },
      {
        id: 'milestone-2',
        date: weddingContentStrings.loveStory.milestones.milestone2.date,
        title: weddingContentStrings.loveStory.milestones.milestone2.title,
        description: weddingContentStrings.loveStory.milestones.milestone2.description,
        image: '/src/assets/images/gallery_floral_details_1797485331448.jpg',
        imageAlt: weddingContentStrings.loveStory.milestones.milestone2.imageAlt,
      },
      {
        id: 'milestone-3',
        date: weddingContentStrings.loveStory.milestones.milestone3.date,
        title: weddingContentStrings.loveStory.milestones.milestone3.title,
        description: weddingContentStrings.loveStory.milestones.milestone3.description,
        image: '/src/assets/images/story_proposal_1797485330695.jpg',
        imageAlt: weddingContentStrings.loveStory.milestones.milestone3.imageAlt,
      },
      {
        id: 'milestone-4',
        date: weddingContentStrings.loveStory.milestones.milestone4.date,
        title: weddingContentStrings.loveStory.milestones.milestone4.title,
        description: weddingContentStrings.loveStory.milestones.milestone4.description,
        image: '/src/assets/images/hero_couple_portrait_1797485330459.jpg',
        imageAlt: weddingContentStrings.loveStory.milestones.milestone4.imageAlt,
      },
    ],
  },

  gallery: [
    {
      id: 'gal-1',
      src: '/src/assets/images/hero_couple_portrait_1797485330459.jpg',
      alt: weddingContentStrings.gallery.gal1.alt,
      caption: weddingContentStrings.gallery.gal1.caption,
    },
    {
      id: 'gal-2',
      src: '/src/assets/images/story_first_meet_1797485329929.jpg',
      alt: weddingContentStrings.gallery.gal2.alt,
      caption: weddingContentStrings.gallery.gal2.caption,
    },
    {
      id: 'gal-3',
      src: '/src/assets/images/story_proposal_1797485330695.jpg',
      alt: weddingContentStrings.gallery.gal3.alt,
      caption: weddingContentStrings.gallery.gal3.caption,
    },
    {
      id: 'gal-4',
      src: '/src/assets/images/gallery_floral_details_1797485331448.jpg',
      alt: weddingContentStrings.gallery.gal4.alt,
      caption: weddingContentStrings.gallery.gal4.caption,
    },
    {
      id: 'gal-5',
      src: '/src/assets/images/venue_garden_pavilion_1797485328507.jpg',
      alt: weddingContentStrings.gallery.gal5.alt,
      caption: weddingContentStrings.gallery.gal5.caption,
    },
    {
      id: 'gal-6',
      src: '/src/assets/images/closing_couple_sunset_1797485332211.jpg',
      alt: weddingContentStrings.gallery.gal6.alt,
      caption: weddingContentStrings.gallery.gal6.caption,
    },
  ],

  closing: weddingContentStrings.closing,

  music: {
    url: 'https://dpieotagixxxxsdwwxud.supabase.co/storage/v1/object/sign/background_sound/background_music.mp3?token=eyJraWQiOiIxODAyNDdiNi1kYzliLTRmMTktODM0MC03YzkzYTI2MTM2ZDEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJiYWNrZ3JvdW5kX3NvdW5kL2JhY2tncm91bmRfbXVzaWMubXAzIiwic2NvcGUiOiJkb3dubG9hZCIsImlhdCI6MTc5NzU4MjE1NCwiZXhwIjoxODI5MTE4MTU0fQ.rLXubnVRXbdKGQb8pYr1iUCZX4mHzesSaN1ziwTCppw',
    title: weddingContentStrings.music.title,
  },
};
