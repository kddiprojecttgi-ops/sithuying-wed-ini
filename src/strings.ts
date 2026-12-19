export type Language = 'en' | 'my';

export interface BilingualText {
  en: string;
  my: string;
}

export interface UiStrings {
  envelope: {
    kicker: string;
    subtitle: string;
    openButton: string;
  };
  nav: {
    home: string;
    details: string;
    venue: string;
    story: string;
    closing: string;
    menuLabel: string;
    primaryAriaLabel: string;
    mobileAriaLabel: string;
  };
  hero: {
    kicker: string;
    and: string;
    scrollHint: string;
  };
  details: {
    sectionKicker: string;
    sectionTitle: string;
    brideParentsLabel: string;
    groomParentsLabel: string;
    dateLabel: string;
    dayLabel: string;
    timeLabel: string;
    countdownTitle: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    completedTitle: string;
    completedMessage: string;
  };
  venue: {
    sectionKicker: string;
    sectionTitle: string;
    addressLabel: string;
    directionsButton: string;
    mapCaption: string;
  };
  story: {
    sectionKicker: string;
    sectionTitle: string;
    galleryTitle: string;
    galleryHint: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  wishes: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    submitting: string;
    successNotice: string;
    emptyState: string;
    validationError: string;
    submitError: string;
  };
  share: {
    sectionKicker: string;
    sectionTitle: string;
    shareButton: string;
    copyButton: string;
    copiedConfirm: string;
    qrTitle: string;
    qrDescription: string;
    downloadQrButton: string;
  };
  closing: {
    replayEnvelope: string;
    backToTop: string;
  };
  music: {
    play: string;
    pause: string;
    mute: string;
    unmute: string;
    volumeLabel: string;
  };
}

/**
 * ============================================================================
 * DEDICATED STRINGS FILE — ALL TITLES & BODY COPY
 * ============================================================================
 * Edit any title, name, description, or UI label across the entire website
 * in one place. Supports English ('en') and Myanmar ('my').
 * ============================================================================
 */

export const weddingContentStrings = {
  couple: {
    initials: 'S & Y',
    brideName: {
      en: 'Nang Ying Ying Oo',
      my: 'နန်းယိင်းယိင်းဦး',
    },
    groomName: {
      en: 'Sithu Hein',
      my: 'စည်သူဟိန်း',
    },
    brideParents: {
      en: "Bride's Father Name & Bride's Mother Name",
      my: 'သတို့သမီး ဖခင်အမည် နှင့် မိခင်အမည်',
    },
    groomParents: {
      en: "U Thet Wai & Daw Nang Khin Win San",
      my: 'ဦးသက်ဝေ နှင့် ဒေါ်နန်းခင်ဝင်းစန်း',
    },
  },

  event: {
    displayDate: {
      en: 'Wedding Date (e.g., February 14, 2027)',
      my: 'မင်္ဂလာရက်မြတ် (ဥပမာ - ၂၀၂၇ ခုနှစ်၊ ဖေဖော်ဝါရီလ ၁၄ ရက်)',
    },
    displayDay: {
      en: 'Wedding Day (e.g., Sunday)',
      my: 'နေ့ရက် (ဥပမာ - တနင်္ဂနွေနေ့)',
    },
    displayTime: {
      en: 'Wedding Time (e.g., 10:00 AM – 2:00 PM)',
      my: 'အချိန် (ဥပမာ - နံနက် ၁၀:၀၀ နာရီ မှ နေ့လယ် ၂:၀၀ နာရီ)',
    },
    heroMessage: {
      en: 'Two hearts, one journey, surrounded by the warmth of family and cherished friends.',
      my: 'ချစ်ခင်ရသော မိဘဆွေမျိုး မိတ်သင်္ဂဟများ၏ ရှေ့မှောက်တွင် ဘဝခရီးတစ်ခုကို အတူတကွ စတင်လိုပါသည်။',
    },
    invitationMessage: {
      en: 'Together with our beloved parents, we joyfully invite you to join us as we exchange our vows and celebrate the beginning of our forever.',
      my: 'နှစ်ဖက်သော မိဘများနှင့်အတူ ကျွန်ုပ်တို့၏ မင်္ဂလာအခမ်းအနားသို့ ကြွရောက်ချီးမြှင့်ပေးပါရန် လေးမြတ်စွာ ဖိတ်ကြားအပ်ပါသည်။',
    },
    ceremony: {
      title: {
        en: 'Wedding Ceremony',
        my: 'မင်္ဂလာဧည့်ခံပွဲ အခမ်းအနား',
      },
      time: {
        en: '10:00 AM — Morning Vows',
        my: 'နံနက် ၁၀:၀၀ နာရီ — မင်္ဂလာအခမ်းအနား စတင်ချိန်',
      },
      description: {
        en: 'Floral garden procession, blessing ceremony, and exchange of wedding vows.',
        my: 'မင်္ဂလာသတို့သားနှင့် သတို့သမီး ကြွရောက်ခြင်း၊ မင်္ဂလာဆုတောင်းမေတ္တာ ပို့သခြင်းနှင့် ကတိသစ္စာပြုခြင်း။',
      },
    },
    reception: {
      title: {
        en: 'Wedding Reception & Luncheon',
        my: 'မင်္ဂလာနေ့လယ်စာ တည်ခင်းဧည့်ခံခြင်း',
      },
      time: {
        en: '11:30 AM – 2:00 PM — Celebration Feast',
        my: 'နံနက် ၁၁:၃၀ နာရီ မှ နေ့လယ် ၂:၀၀ နာရီ — ဧည့်ခံကျွေးမွေးချိန်',
      },
      description: {
        en: 'Seated garden luncheon, toasts, acoustic music, and photographs with our guests.',
        my: 'ကြွရောက်လာသော ဧည့်သည်တော်များအား မင်္ဂလာနေ့လယ်စာဖြင့် တည်ခင်းဧည့်ခံခြင်းနှင့် အမှတ်တရ ဓာတ်ပုံရိုက်ကူးခြင်း။',
      },
    },
  },

  venue: {
    name: {
      en: 'Wedding Venue Name',
      my: 'မင်္ဂလာခန်းမ / ဥယျာဉ်အမည်',
    },
    address: {
      en: 'Full Venue Street Address, Township, City',
      my: 'မင်္ဂလာကျင်းပမည့် နေရာလိပ်စာအပြည့်အစုံ၊ မြို့နယ်၊ မြို့',
    },
  },

  loveStory: {
    intro: {
      en: 'Every love story is beautiful, but ours is our favorite. Here are the quiet moments and milestones that brought us to this celebration.',
      my: 'အချစ်ဇာတ်လမ်းတိုင်းသည် လှပကြသော်လည်း ကျွန်ုပ်တို့နှစ်ဦး၏ အမှတ်တရခရီးစဉ်လေးကို ချစ်ခင်ရသူများနှင့် မျှဝေခံစားလိုပါသည်။',
    },
    milestones: {
      milestone1: {
        date: {
          en: 'Milestone Date 01',
          my: 'ပထမဆုံး အမှတ်တရနေ့စွဲ',
        },
        title: {
          en: 'The Day Our Paths Crossed',
          my: 'ပထမဆုံး ဆုံတွေ့ခဲ့သည့်နေ့',
        },
        description: {
          en: 'Share the story of how you first met—a quiet coffee, an unexpected conversation, and the moment that sparked everything.',
          my: 'ကျွန်ုပ်တို့နှစ်ဦး စတင်ဆုံတွေ့ခဲ့ပုံ၊ မမျှော်လင့်ဘဲ စကားစမြည်ပြောဖြစ်ခဲ့ကြသည့် နွေးထွေးသော အမှတ်တရလေးကို ဤနေရာတွင် ရေးသားနိုင်ပါသည်။',
        },
        imageAlt: {
          en: 'Couple walking together on a sunlit botanical path',
          my: 'ဥယျာဉ်လမ်းလေးထဲတွင် အတူလမ်းလျှောက်နေသော စုံတွဲပုံ',
        },
      },
      milestone2: {
        date: {
          en: 'Milestone Date 02',
          my: 'ဒုတိယ အမှတ်တရနေ့စွဲ',
        },
        title: {
          en: 'Growing Together Through Seasons',
          my: 'အတူတကွ ဖြတ်သန်းခဲ့သော နေ့ရက်များ',
        },
        description: {
          en: 'From weekend journeys to quiet evenings, every shared laugh and challenge deepened our understanding and love.',
          my: 'ခရီးစဉ်များ၊ ပျော်ရွှင်မှုများနှင့် အခက်အခဲများကို အတူတကွ ဖြတ်သန်းရင်း တစ်ဦးကိုတစ်ဦး ပိုမိုနားလည် ချစ်ခင်လာခဲ့ကြသည်။',
        },
        imageAlt: {
          en: 'Wedding keepsakes, roses, and handwritten letters',
          my: 'မင်္ဂလာအမှတ်တရ ပန်းစည်းနှင့် ဖိတ်စာဒီဇိုင်း',
        },
      },
      milestone3: {
        date: {
          en: 'Milestone Date 03',
          my: 'စေ့စပ်လက်ထပ်ရန် ကတိပြုသည့်နေ့',
        },
        title: {
          en: 'The Question & Our Forever Yes',
          my: 'တစ်သက်တာ လက်တွဲရန် ကတိပြုခြင်း',
        },
        description: {
          en: 'Beneath a golden sunset sky, a heartfelt promise was made to walk hand in hand for all the years to come.',
          my: 'နေဝင်ချိန် ရွှေရောင်သန်းသော ကောင်းကင်အောက်တွင် တစ်သက်တာလုံး လက်တွဲသွားရန် ကတိသစ္စာ ပြုခဲ့ကြသည်။',
        },
        imageAlt: {
          en: 'Couple embracing by a calm lake pier at sunset',
          my: 'နေဝင်ချိန် ကန်ဘောင်တံတားပေါ်တွင် ပွေ့ဖက်နေသော စုံတွဲပုံ',
        },
      },
      milestone4: {
        date: {
          en: 'Wedding Date',
          my: 'မင်္ဂလာရက်မြတ်',
        },
        title: {
          en: 'Beginning Our Forever Together',
          my: 'မင်္ဂလာခရီးသစ် စတင်ခြင်း',
        },
        description: {
          en: 'Now we cannot wait to celebrate our wedding day surrounded by the people who mean the world to us.',
          my: 'ယခုအခါ ကျွန်ုပ်တို့၏ မင်္ဂလာနေ့ရက်လေးတွင် ချစ်ခင်ရသူများနှင့်အတူ ပျော်ရွှင်စွာ ဆင်နွှဲရန် စောင့်မျှော်လျက်ရှိပါသည်။',
        },
        imageAlt: {
          en: 'Couple smiling beneath a floral wedding arch',
          my: 'ပန်းမုခ်ဦးအောက်တွင် ပြုံးရွှင်နေသော သတို့သားနှင့် သတို့သမီး',
        },
      },
    },
  },

  gallery: {
    gal1: {
      alt: {
        en: 'Couple portrait under floral arch',
        my: 'ပန်းမုခ်ဦးအောက်မှ အမှတ်တရ ဓာတ်ပုံ',
      },
      caption: {
        en: 'Beneath the Garden Arch',
        my: 'ပန်းဥယျာဉ် မုခ်ဦးအောက်ဝယ်',
      },
    },
    gal2: {
      alt: {
        en: 'Morning stroll through botanical gardens',
        my: 'နံနက်ခင်း ဥယျာဉ်လမ်းလျှောက် ဓာတ်ပုံ',
      },
      caption: {
        en: 'Morning Sunlight Stroll',
        my: 'နံနက်ခင်း နေခြည်နွေးနွေး',
      },
    },
    gal3: {
      alt: {
        en: 'Lakeside sunset embrace',
        my: 'နေဝင်ချိန် ကန်ဘေးအမှတ်တရ',
      },
      caption: {
        en: 'Sunset Promise by the Lake',
        my: 'ကန်ရေပြင်ထက်မှ နေဝင်ချိန် ကတိသစ္စာ',
      },
    },
    gal4: {
      alt: {
        en: 'Wedding invitation suite with blush roses and wax seal',
        my: 'ပန်းနုရောင်နှင်းဆီနှင့် ဖိတ်စာအမှတ်တရ',
      },
      caption: {
        en: 'Ivory Paper & Blush Blooms',
        my: 'မင်္ဂလာဖိတ်စာနှင့် ပန်းပွင့်လွှာများ',
      },
    },
    gal5: {
      alt: {
        en: 'Reception pavilion at twilight with candlelit floral tables',
        my: 'မင်္ဂလာဧည့်ခံပွဲ ခန်းမအပြင်အဆင်',
      },
      caption: {
        en: 'Candlelit Garden Reception',
        my: 'ဖယောင်းတိုင်မီးရောင်အောက်မှ မင်္ဂလာညစာစားပွဲ',
      },
    },
    gal6: {
      alt: {
        en: 'Couple walking across wildflower meadow at sunset',
        my: 'တောပန်းခင်းထဲတွင် လက်တွဲလျှောက်နေသော စုံတွဲ',
      },
      caption: {
        en: 'Into Our Golden Forever',
        my: 'ရွှေရောင်သန်းသော အနာဂတ်ဆီသို့',
      },
    },
  },

  closing: {
    thankYouMessage: {
      en: 'Thank you for being a meaningful part of our lives and for sharing in the joy of our wedding day.',
      my: 'ကျွန်ုပ်တို့၏ ဘဝခရီးတစ်လျှောက် ချစ်ခင်အားပေးခဲ့ကြသည့်အတွက်လည်းကောင်း၊ မင်္ဂလာအခမ်းအနားသို့ ကြွရောက်ချီးမြှင့်ပေးသည့်အတွက်လည်းကောင်း အထူးပင် ကျေးဇူးတင်ရှိပါသည်။',
    },
    bestWishesMessage: {
      en: 'With all our love and gratitude, we look forward to celebrating together.',
      my: 'ချစ်ခြင်းမေတ္တာများစွာဖြင့် ကြိုဆိုလျက်...',
    },
  },

  music: {
    title: {
      en: 'A Waltz in Cannon In D x Blue',
      my: 'A Waltz in Cannon In D x Blue',
    },
  },

  sampleWishes: [
    {
      id: 'sample-wish-1',
      guestName: 'Su Myat & Ko Min',
      message:
        'Wishing you both a lifetime filled with gentle mornings, shared laughter, and endless love.',
      createdAt: '2026-12-10T09:30:00.000Z',
    },
    {
      id: 'sample-wish-2',
      guestName: 'ဒေါ်ခင်မေနှင့် မိသားစု',
      message:
        'မင်္ဂလာသတို့သားနှင့် သတို့သမီးတို့ တစ်သက်တာလုံး စိတ်ချမ်းသာ ကိုယ်ကျန်းမာစွာဖြင့် ပျော်ရွှင်ချမ်းမြေ့ကြပါစေ။',
      createdAt: '2026-12-12T14:15:00.000Z',
    },
  ],
};

export const uiStrings: Record<Language, UiStrings> = {
  en: {
    envelope: {
      kicker: 'Wedding Invitation',
      subtitle: 'Together with their families, joyfully invite you',
      openButton: 'Open Invitation',
    },
    nav: {
      home: 'Home',
      details: 'Details',
      venue: 'Venue',
      story: 'Our Story',
      closing: 'Closing',
      menuLabel: 'Toggle navigation menu',
      primaryAriaLabel: 'Primary',
      mobileAriaLabel: 'Mobile Navigation',
    },
    hero: {
      kicker: 'Cordially Invited to the Wedding of',
      and: '&',
      scrollHint: 'Scroll to explore',
    },
    details: {
      sectionKicker: 'The Celebration',
      sectionTitle: 'Wedding Details',
      brideParentsLabel: 'Daughter of',
      groomParentsLabel: 'Son of',
      dateLabel: 'Date',
      dayLabel: 'Day',
      timeLabel: 'Time',
      countdownTitle: 'Counting Down to Forever',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      completedTitle: 'Happily Ever After Has Begun',
      completedMessage:
        'Thank you to everyone who celebrated our special day with us. Your love and blessings will stay in our hearts forever.',
    },
    venue: {
      sectionKicker: 'Location & Directions',
      sectionTitle: 'Wedding Venue',
      addressLabel: 'Address',
      directionsButton: 'Get Directions',
      mapCaption: 'Interactive venue map — click Get Directions for turn-by-turn navigation.',
    },
    story: {
      sectionKicker: 'Chapter by Chapter',
      sectionTitle: 'Our Love Story',
      galleryTitle: 'Captured Moments',
      galleryHint: 'Select any photograph to view full screen',
      closeLightbox: 'Close gallery viewer',
      prevPhoto: 'Previous photograph',
      nextPhoto: 'Next photograph',
    },
    wishes: {
      sectionKicker: 'Warm Blessings',
      sectionTitle: 'Guest Wishes',
      sectionSubtitle: 'Leave a heartfelt note or blessing for the bride and groom.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Enter your name',
      messageLabel: 'Your Wedding Wish',
      messagePlaceholder: 'Write your heartfelt wishes for their new chapter...',
      submitButton: 'Post Wish',
      submitting: 'Posting...',
      successNotice: 'Your warm wishes have been added to the guestbook.',
      emptyState: 'Be the first to share a blessing for the couple.',
      validationError: 'Please enter both your name and a wedding wish.',
      submitError: 'Could not send your wish right now. Please try again.',
    },
    share: {
      sectionKicker: 'Share the Joy',
      sectionTitle: 'Share Invitation & QR Code',
      shareButton: 'Share Invitation',
      copyButton: 'Copy Link',
      copiedConfirm: 'Invitation link copied!',
      qrTitle: 'Invitation QR Code',
      qrDescription: 'Scan to open on any phone or download as a printable card image.',
      downloadQrButton: 'Download QR (PNG)',
    },
    closing: {
      replayEnvelope: 'Replay Envelope',
      backToTop: 'Back to Top',
    },
    music: {
      play: 'Play music',
      pause: 'Pause music',
      mute: 'Mute',
      unmute: 'Unmute',
      volumeLabel: 'Volume',
    },
  },
  my: {
    envelope: {
      kicker: 'မင်္ဂလာဧည့်ခံပွဲ ဖိတ်ကြားလွှာ',
      subtitle: 'နှစ်ဖက်မိဘများနှင့်အတူ လေးမြတ်စွာ ဖိတ်ကြားအပ်ပါသည်',
      openButton: 'ဖိတ်စာဖွင့်ရန်',
    },
    nav: {
      home: 'ဖိတ်ကြားလွှာ',
      details: 'အစီအစဉ်',
      venue: 'နေရာ',
      story: 'ဓါတ်ပုံများ',
      closing: 'နိဂုံး',
      menuLabel: 'မီနူးဖွင့်ရန်',
      primaryAriaLabel: 'ပင်မလမ်းညွှန်',
      mobileAriaLabel: 'မိုဘိုင်းလမ်းညွှန်',
    },
    hero: {
      kicker: 'မင်္ဂလာဧည့်ခံပွဲသို့ ဖိတ်ကြားအပ်ပါသည်',
      and: 'နှင့်',
      scrollHint: 'အောက်သို့ ဆက်လက်ကြည့်ရှုရန်',
    },
    details: {
      sectionKicker: 'မင်္ဂလာဧည့်ခံပွဲ အခမ်းအနား',
      sectionTitle: 'မင်္ဂလာဧည့်ခံပွဲ အသေးစိတ်အချက်အလက်',
      brideParentsLabel: 'သတို့သမီး၏ မိဘများ',
      groomParentsLabel: 'သတို့သား၏ မိဘများ',
      dateLabel: 'မင်္ဂလာရက်မြတ်',
      dayLabel: 'နေ့ရက်',
      timeLabel: 'အချိန်',
      countdownTitle: 'မင်္ဂလာရက်မြတ်သို့ ရေတွက်ခြင်း',
      days: 'ရက်',
      hours: 'နာရီ',
      minutes: 'မိနစ်',
      seconds: 'စက္ကန့်',
      completedTitle: 'ပျော်ရွှင်ဖွယ် မင်္ဂလာနေ့ရက်ကို အောင်မြင်စွာ ကျင်းပပြီးစီးခဲ့ပါသည်',
      completedMessage:
        'ကြွရောက်ချီးမြှင့်ပေးခဲ့ကြသော ချစ်ခင်ရသူများအားလုံးကို အထူးပင် ကျေးဇူးတင်ရှိပါသည်။',
    },
    venue: {
      sectionKicker: 'တည်နေရာနှင့် လမ်းညွှန်',
      sectionTitle: 'မင်္ဂလာဧည့်ခံပွဲ ကျင်းပမည့်နေရာ',
      addressLabel: 'လိပ်စာ',
      directionsButton: 'မြေပုံလမ်းညွှန် ကြည့်ရန်',
      mapCaption: 'လမ်းညွှန်ကြည့်ရှုရန် "မြေပုံလမ်းညွှန် ကြည့်ရန်" ခလုတ်ကို နှိပ်ပါ။',
    },
    story: {
      sectionKicker: 'အချစ်ခရီးစဉ်',
      sectionTitle: 'ကျွန်ုပ်တို့၏ အမှတ်တရများ',
      galleryTitle: 'အမှတ်တရ ပုံရိပ်များ',
      galleryHint: 'ဓာတ်ပုံကို နှိပ်၍ အကြီးချဲ့ ကြည့်ရှုနိုင်ပါသည်',
      closeLightbox: 'ပြခန်းပိတ်ရန်',
      prevPhoto: 'ရှေ့ပုံ',
      nextPhoto: 'နောက်ပုံ',
    },
    wishes: {
      sectionKicker: 'မင်္ဂလာ ဆုမွန်ကောင်းများ',
      sectionTitle: 'ဧည့်သည်တော်များ၏ ဆုတောင်းစကား',
      sectionSubtitle: 'မင်္ဂလာဇနီးမောင်နှံအတွက် မင်္ဂလာဆုမွန်ကောင်းများ ရေးသားပေးနိုင်ပါသည်။',
      nameLabel: 'သင်၏ အမည်',
      namePlaceholder: 'အမည် ရိုက်ထည့်ပါ',
      messageLabel: 'ဆုမွန်ကောင်း စကား',
      messagePlaceholder: 'မင်္ဂလာဇနီးမောင်နှံအတွက် ဆုတောင်းမေတ္တာ စကားလေးများ ရေးသားပါ...',
      submitButton: 'ဆုတောင်းစကား ပေးပို့ရန်',
      submitting: 'ပေးပို့နေပါသည်...',
      successNotice: 'သင်၏ မင်္ဂလာဆုတောင်းစကားကို ထည့်သွင်းပြီးပါပြီ။',
      emptyState: 'ပထမဆုံး ဆုတောင်းမေတ္တာ ပို့သပေးသူ ဖြစ်လိုက်ပါ။',
      validationError: 'ကျေးဇူးပြု၍ အမည်နှင့် ဆုတောင်းစကား နှစ်မျိုးလုံး ဖြည့်စွက်ပါ။',
      submitError: 'ဆုတောင်းစာ ပေးပို့မှု မအောင်မြင်ပါ။ ထပ်မံကြိုးစားကြည့်ပါ။',
    },
    share: {
      sectionKicker: 'မင်္ဂလာသတင်း မျှဝေရန်',
      sectionTitle: 'ဖိတ်စာ မျှဝေရန် နှင့် QR Code',
      shareButton: 'ဖိတ်စာ မျှဝေရန်',
      copyButton: 'လင့်ခ် ကူးယူရန်',
      copiedConfirm: 'ဖိတ်စာလင့်ခ်ကို ကူးယူပြီးပါပြီ!',
      qrTitle: 'ဖိတ်စာ QR Code',
      qrDescription: 'ဖုန်းဖြင့် Scan ဖတ်၍ ဖွင့်နိုင်သလို ပုံအဖြစ်လည်း သိမ်းဆည်းနိုင်ပါသည်။',
      downloadQrButton: 'QR ပုံ သိမ်းဆည်းရန် (PNG)',
    },
    closing: {
      replayEnvelope: 'ဖိတ်စာအိတ် ပြန်ကြည့်ရန်',
      backToTop: 'အပေါ်သို့ ပြန်သွားရန်',
    },
    music: {
      play: 'တေးသံ ဖွင့်ရန်',
      pause: 'တေးသံ ရပ်ရန်',
      mute: 'အသံပိတ်ရန်',
      unmute: 'အသံဖွင့်ရန်',
      volumeLabel: 'အသံအတိုးအကျယ်',
    },
  },
};
