/**
 * ============================================================================
 * CUSTOMIZE YOUR ROMANTIC BIRTHDAY EXPERIENCE HERE
 * ============================================================================
 * Replace any text, names, photo paths, video URLs, or music URL below
 * to personalize every scene for your loved one.
 */

export interface MemoryPhoto {
  id: string;
  chapter: string;
  location: string;
  title: string;
  caption: string;
  /** Replace with your own photo path (e.g. "/photos/our-trip.jpg") */
  image: string;
  alt: string;
}

export const BIRTHDAY_CONFIG = {
  /**
   * 1. NAMES & TITLES
   */
  recipientName: 'My Love',
  senderName: 'Forever Yours ❤️',

  /**
   * 2. BACKGROUND MUSIC ASSET
   * Paste a path or URL to your favorite romantic MP3/OGG track
   * (for example: "/music/romantic-piano.mp3").
   * Leave empty ("") to use the built-in romantic instrumental nocturne.
   */
  customMusicUrl: '',

  /**
   * 3. STEP 5 — REAL CAKE VIDEO URL
   * Drop your actual cake video in `public/videos/cake.mp4` and set "/videos/cake.mp4"
   * here, or paste a direct MP4/WebM URL. You can also load a video file right on screen.
   */
  cakeVideoUrl: '',

  /**
   * 4. STEP 7 — GRAND CELEBRATION BACKGROUND VIDEO URL
   * Drop your romantic celebration video in `public/videos/celebration.mp4` and set
   * "/videos/celebration.mp4" here, or paste a direct MP4/WebM URL.
   * If left empty or if the video cannot load, a romantic animated night fallback displays.
   */
  finalCelebrationVideoUrl: '',

  /**
   * 5. PHOTOGRAPHY ASSETS (REPLACEABLE)
   */
  images: {
    openingCouple: '/src/assets/images/night_opening_couple_1797166442134.jpg',
    surpriseCouple: '/src/assets/images/hero_romantic_couple_1797166055511.jpg',
    cakeWhole: '/src/assets/images/cake_whole_bakery_1797166928197.jpg',
    cakeSlice: '/src/assets/images/cake_slice_served_1797166928441.jpg',
    giftClosed: '/src/assets/images/luxury_gift_closed_1797166929313.jpg',
    singleDiamondRing: '/src/assets/images/diamond_ring_velvet_1797166057881.jpg',
    endingCouple: '/src/assets/images/night_ending_couple_1797166442842.jpg',
  },

  /**
   * 6. STEP 3 — ORIGINAL LOVE LETTER
   * You can also edit this letter live inside the website ("Edit Letter").
   */
  letter: {
    greeting: 'My Dearest Love,',
    body: `Happy Birthday to the one who turns every quiet night into magic and every ordinary moment into my favorite memory.

From the way your smile softens the hardest days to the warmth I feel whenever your hand finds mine, loving you has been the greatest adventure of my life. Tonight, under these stars, I wish you endless laughter, gentle mornings, and every dream your heart holds dear.

No matter where life carries us, know that you are cherished more deeply than words on any page could ever hold.`,
    signature: 'Forever & Always Yours ❤️',
  },

  /**
   * 7. STEP 4 — MEMORIES GALLERY (ALL ORIGINAL PHOTOS PRESERVED)
   */
  memories: [
    {
      id: 'sunset',
      chapter: 'Memory I',
      location: 'Golden Coastline',
      title: 'Walking Hand in Hand at Sunset',
      caption:
        'Every step beside you feels effortless and timeless—like the sky itself paused just to glow for your smile.',
      image: '/src/assets/images/memory_sunset_walk_1797166058122.jpg',
      alt: 'Couple walking hand in hand along the coastline at golden sunset',
    },
    {
      id: 'candlelight',
      chapter: 'Memory II',
      location: 'Candlelit Evening',
      title: 'A Toast Beneath Velvet & Roses',
      caption:
        'Across a table of red roses and soft candlelight, your laughter remains my favorite sound in the world.',
      image: '/src/assets/images/memory_candlelit_dinner_1797166058326.jpg',
      alt: 'Couple smiling warmly across a candlelit dinner table adorned with roses',
    },
    {
      id: 'blossoms',
      chapter: 'Memory III',
      location: 'Sunlit Garden',
      title: 'Wrapped in Warmth & Blossoms',
      caption:
        'In your arms, every season feels like spring—full of quiet comfort, tenderness, and unhurried joy.',
      image: '/src/assets/images/memory_autumn_embrace_1797166058660.jpg',
      alt: 'Couple sharing a warm embrace surrounded by sunlit blossoms',
    },
    {
      id: 'starlight',
      chapter: 'Memory IV',
      location: 'Under Fairy Lights',
      title: 'Slow Dancing Into Twilight',
      caption:
        'Even when the music softens, my heart keeps dancing to the rhythm of every memory still waiting for us.',
      image: '/src/assets/images/memory_starlight_dance_1797166058583.jpg',
      alt: 'Couple slow dancing on a terrace illuminated by glowing string lights',
    },
  ] as MemoryPhoto[],

  /**
   * 8. STEP 6, STEP 7 & STEP 8 MESSAGES
   */
  ringMessage: 'A little symbol of love, a lifetime of togetherness. ❤️',
  finalMessage: 'You Are My Favourite Forever! ❤️',
  finalSubtitle:
    'Thank you for being my light, my calm, and every favorite memory. Here is to today, to our laughter, and to a lifetime together.',
  goodNight: {
    headline: 'Good Night, My Love ❤️🌙',
    body: 'May your night be as beautiful as your smile. Close your eyes with a happy heart and remember that you are always special. Sweet dreams, my favourite person. ❤️✨',
    closing: 'Sweet Dreams & Lots of Love! 💋',
  },
};
