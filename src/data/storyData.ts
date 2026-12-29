export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  dateNote?: string;
  aspect: string; // CSS aspect-ratio matching original dimensions
  rotation?: number;
  tapeStyle?: 'pink' | 'gold';
  objectPosition?: string;
}

export const RELATIONSHIP_DATES = {
  firstTalkIso: '2023-08-02T00:00:00+05:30',
  officialIso: '2023-09-02T00:00:00+05:30',
  firstTalkLabel: '2 August 2023',
  officialLabel: '2 September 2023',
};

// Hero portrait of Pari (1200x1600) — pink & magenta saree matching our palette
export const HERO_PORTRAIT: PhotoItem = {
  id: 'pari-hero',
  src: `${import.meta.env.BASE_URL}assets/photos/pari/pari-01.jpeg`,
  alt: 'Pari smiling over her shoulder in a pastel pink and magenta saree',
  caption: 'The smile that lights up my entire world',
  aspect: '3 / 4',
  objectPosition: '50% 60%',
};

// Timeline couple photos (2 unique photos)
export const TIMELINE_MILESTONES = [
  {
    id: 'first-talk',
    date: '2 August 2023',
    eyebrow: 'Chapter One',
    title: 'The Day We Started Talking',
    description:
      'What felt like an ordinary conversation quietly became the most extraordinary beginning of my life. Message by message, laugh by laugh, you started feeling less like someone I had just met and more like the person my heart had been waiting to know.',
    photo: {
      id: 'timeline-01',
      src: `${import.meta.env.BASE_URL}assets/photos/couple/couple-01.jpeg`,
      alt: 'Us smiling together on a bright sunny day',
      caption: 'Where every little conversation turned into my favorite part of the day.',
      dateNote: 'Aug 2023',
      aspect: '3 / 4',
      objectPosition: '50% 25%',
    } satisfies PhotoItem,
  },
  {
    id: 'became-us',
    date: '2 September 2023',
    eyebrow: 'Chapter Two',
    title: 'The Day We Became Us',
    description:
      'Our friendship gently bloomed into love, and that single date became one of the most special days I will ever hold close. Since 2 September 2023, you have been my safe place, my loudest cheerleader, my quiet calm, and the truest joy in every season.',
    photo: {
      id: 'timeline-02',
      src: `${import.meta.env.BASE_URL}assets/photos/couple/couple-05.jpeg`,
      alt: 'A warm close embrace together in traditional attire',
      caption: 'The day friendship found its forever home.',
      dateNote: 'Sep 2023',
      aspect: '3 / 4',
      objectPosition: '50% 28%',
    } satisfies PhotoItem,
  },
];

// Section 4: Pari's individual gallery (6 unique portraits — zero overlap with hero!)
export const PARI_GALLERY: PhotoItem[] = [
  {
    id: 'pari-07',
    src: `${import.meta.env.BASE_URL}assets/photos/pari/pari-07.jpeg`,
    alt: 'Pari in a soft pink floral dress surrounded by greenery',
    caption: 'Grace and warmth in every single step.',
    dateNote: 'Pure sunshine',
    aspect: '571 / 962',
    objectPosition: '50% 20%',
  },
  {
    id: 'pari-02',
    src: `${import.meta.env.BASE_URL}assets/photos/pari/pari-02.jpeg`,
    alt: 'Pari wearing a blue and white floral saree with a pink flower in her hair',
    caption: 'Softness that turns ordinary days into poetry.',
    dateNote: 'Timeless elegance',
    aspect: '899 / 1599',
    objectPosition: '50% 22%',
  },
  {
    id: 'pari-03',
    src: `${import.meta.env.BASE_URL}assets/photos/pari/pari-03.jpeg`,
    alt: 'Serene close-up portrait of Pari looking gently downward',
    caption: 'The gentle calm I always come home to.',
    dateNote: 'Quiet beauty',
    aspect: '1136 / 1280',
    objectPosition: '50% 20%',
  },
  {
    id: 'pari-04',
    src: `${import.meta.env.BASE_URL}assets/photos/pari/pari-04.jpeg`,
    alt: 'Pari smiling in a green field beneath a clear blue sky',
    caption: 'Brighter than the clearest afternoon sky.',
    dateNote: 'Golden day',
    aspect: '876 / 1600',
    objectPosition: '50% 25%',
  },
  {
    id: 'pari-05',
    src: `${import.meta.env.BASE_URL}assets/photos/pari/pari-05.jpeg`,
    alt: 'Pari in a crimson dress bathed in golden evening sunlight',
    caption: 'Quiet confidence, warm heart, endless charm.',
    dateNote: 'Evening glow',
    aspect: '720 / 1280',
    objectPosition: '50% 20%',
  },
  {
    id: 'pari-06',
    src: `${import.meta.env.BASE_URL}assets/photos/pari/pari-06.jpeg`,
    alt: 'Pari smiling warmly in a pink blouse and white patterned saree',
    caption: 'My favorite smile in the entire world.',
    dateNote: 'Forever my favorite',
    aspect: '3 / 4',
    objectPosition: '50% 20%',
  },
];

// Required heartfelt messages for Section 4
export const HEARTFELT_MESSAGES: string[] = [
  'You are my happiness.',
  'You are my strength when things get difficult.',
  'You are the courage that helps me keep going.',
  'You are my best friend and my perfect partner.',
  'Thank you for never leaving my side.',
  'Thank you for believing in me.',
  'Thank you for being YOU.',
];

// Section 5: Interactive Scrapbook (10 unique couple photos!)
export const SCRAPBOOK_PHOTOS: PhotoItem[] = [
  {
    id: 'couple-11',
    src: `${import.meta.env.BASE_URL}assets/photos/couple/couple-11.jpeg`,
    alt: 'A joyful dreamy embrace on a misty pathway',
    caption: 'A hug that feels like home.',
    dateNote: 'Favorite frame',
    aspect: '3 / 4',
    rotation: -3.2,
    tapeStyle: 'pink',
    objectPosition: '50% 35%',
  },
  {
    id: 'couple-09',
    src: `${import.meta.env.BASE_URL}assets/photos/couple/couple-09.jpeg`,
    alt: 'Smiling at each other under a flowering tree with a gentle breeze',
    caption: 'The way I still look at you.',
    dateNote: 'Wind & laughter',
    aspect: '3 / 4',
    rotation: 2.6,
    tapeStyle: 'gold',
    objectPosition: '50% 25%',
  },
  {
    id: 'couple-04',
    src: `${import.meta.env.BASE_URL}assets/photos/couple/couple-04.jpeg`,
    alt: 'Wide portrait together smiling in traditional cream and red attire',
    caption: 'Radiant together, always.',
    dateNote: 'Celebration day',
    aspect: '4 / 3',
    rotation: -1.4,
    tapeStyle: 'gold',
    objectPosition: '50% 28%',
  },
  {
    id: 'couple-06',
    src: `${import.meta.env.BASE_URL}assets/photos/couple/couple-06.jpeg`,
    alt: 'Standing side by side beneath a flowering gulmohar tree by green fields',
    caption: 'Every road feels like an adventure.',
    dateNote: 'This is going to be fun',
    aspect: '3 / 4',
    rotation: 3.1,
    tapeStyle: 'pink',
    objectPosition: '50% 28%',
  },
  {
    id: 'couple-02',
    src: `${import.meta.env.BASE_URL}assets/photos/couple/couple-02.jpeg`,
    alt: 'Full-length portrait together standing on a green lawn in festive wear',
    caption: 'My favorite team in the whole world.',
    dateNote: 'Side by side',
    aspect: '3 / 4',
    rotation: -2.4,
    tapeStyle: 'pink',
    objectPosition: '50% 20%',
  },
  {
    id: 'couple-13',
    src: `${import.meta.env.BASE_URL}assets/photos/couple/couple-13.jpeg`,
    alt: 'Pari resting her head warmly on his shoulder outdoors',
    caption: 'Peace is wherever you rest your head.',
    dateNote: 'Soft afternoon',
    aspect: '1053 / 1317',
    rotation: 2.1,
    tapeStyle: 'gold',
    objectPosition: '50% 28%',
  },
  {
    id: 'couple-03',
    src: `${import.meta.env.BASE_URL}assets/photos/couple/couple-03.jpeg`,
    alt: 'Playful outdoor selfie with Pari making a cute pout',
    caption: 'My favorite kind of silly.',
    dateNote: 'Unfiltered joy',
    aspect: '3 / 4',
    rotation: -3.5,
    tapeStyle: 'gold',
    objectPosition: '50% 25%',
  },
  {
    id: 'couple-07',
    src: `${import.meta.env.BASE_URL}assets/photos/couple/couple-07.jpeg`,
    alt: 'Close candid selfie surrounded by green foliage',
    caption: 'Little quiet moments I treasure most.',
    dateNote: 'Just us two',
    aspect: '971 / 1599',
    rotation: 1.9,
    tapeStyle: 'pink',
    objectPosition: '50% 25%',
  },
  {
    id: 'couple-10',
    src: `${import.meta.env.BASE_URL}assets/photos/couple/couple-10.jpeg`,
    alt: 'Smiling close together under a lush green canopy',
    caption: 'You, me, and the open sky.',
    dateNote: 'Under the leaves',
    aspect: '3 / 4',
    rotation: -2.0,
    tapeStyle: 'gold',
    objectPosition: '50% 25%',
  },
  {
    id: 'couple-12',
    src: `${import.meta.env.BASE_URL}assets/photos/couple/couple-12.jpeg`,
    alt: 'Sunny day selfie together smiling warmly outdoors',
    caption: 'Even the smallest day glows with you.',
    dateNote: 'Always smiling',
    aspect: '3 / 4',
    rotation: 2.8,
    tapeStyle: 'pink',
    objectPosition: '50% 25%',
  },
];

// Section 8: Our Future night-sky photo (1 unique couple photo — looking out at the horizon together!)
export const FUTURE_PHOTO: PhotoItem = {
  id: 'couple-08',
  src: `${import.meta.env.BASE_URL}assets/photos/couple/couple-08.jpeg`,
  alt: 'Standing together under a sweeping tree looking out toward golden light',
  caption: 'Hand in hand, looking toward all our tomorrows.',
  dateNote: 'Forever & always',
  aspect: '896 / 1196',
  objectPosition: '50% 55%',
};

// Section 6: Exact love letter content
export const LOVE_LETTER_PARAGRAPHS: string[] = [
  'Pari,',
  "I honestly don't know how to thank you enough for everything you have done for me.",
  "From the day we started talking to the day we became a part of each other's lives, you have given me so many reasons to smile.",
  'You have stood beside me when things were difficult. You have given me support when I needed it, courage when I felt weak, and happiness in ways you might not even realize.',
  'You are not just my girlfriend. You are my best friend, my biggest supporter, and the person I want to share all my little and big moments with.',
  'Thank you for understanding me, believing in me, supporting me, and loving me.',
  "I don't know what the future holds, but one thing I know is that I want you in it.",
  'I want to celebrate your birthdays, your achievements, your happiness, and even your ordinary days.',
  'I want to grow with you, laugh with you, overcome difficulties with you, and create countless memories together.',
  'My wish is simple: I want you to be mine throughout my life.',
  'Thank you for being a part of my world.',
  'Happy Birthday, my Pari. ❤️',
];

export const LOVE_LETTER_CLOSING = "Forever isn't long enough with you.";

export const CENTRAL_MESSAGE =
  "Thank you for being my strength, my happiness, my best friend, and my perfect partner. I don't just want to celebrate your birthday. I want to celebrate every moment that brought you into my life. I wish to have you beside me, today, tomorrow, and throughout my life.";

export const SECRET_NOTE = {
  title: 'You found my little secret...',
  message:
    "In a million quiet moments when you aren't looking, I still catch myself smiling just because you exist. You are my luckiest coincidence and my proudest choice. If I had to start from 2 August 2023 all over again, I would still find my way straight to you — every single time.",
  signoff: 'Always & hopelessly yours ❤️',
};
