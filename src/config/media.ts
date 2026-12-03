/** Canonical Hunger hero & blog imagery (Supabase seo-media-library / hunger). */
export const HUNGER_HERO_IMAGES = [
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/hunger/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1796293235591-6z8ygn-h1.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/hunger/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1796293105264-6cw0f9-hunger-img-1.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/hunger/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1796293116018-zavkqj-hungerimg2.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/hunger/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1796293149426-xdd739-hunger-img3.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/hunger/cca2201a-cc10-4e8d-8111-5846274d9396/1796195033975-x3hde0-hunger-dma-cheat-full-showcase-esp-insta-search-aimbot-zorvex-1-12-screenshot.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/hunger/cca2201a-cc10-4e8d-8111-5846274d9396/1796194972245-kb897a-hunger-dma-cheat-full-showcase-esp-insta-search-aimbot-zorvex-1-20-screenshot.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/hunger/cca2201a-cc10-4e8d-8111-5846274d9396/1796194950321-2f6nij-hunger-dma-cheat-full-showcase-esp-insta-search-aimbot-zorvex-1-34-screenshot.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/hunger/986c4da2-dda6-40d4-9002-5802ae47beb5/1793624321193-b73dv5-zadeyo-hunger-3-aimbot.webp',
] as const;

/** Local hero asset (optional blog/OG pool). */
export const HUNGER_HERO_LOCAL_GAMEPLAY = '/images/hero/hunger-gameplay-shot.png';

/** @deprecated Use HUNGER_HERO_IMAGES — kept for productGallery import name. */
export const HUNGER_HERO_IMAGES_LEGACY = HUNGER_HERO_IMAGES;

/** Pool for blog fallbacks — Supabase only (local paths need prebuilt -{width}.webp). */
export const HUNGER_MEDIA_URLS: readonly string[] = [...HUNGER_HERO_IMAGES];

/** Blog cards & article heroes — stable Hunger screenshot per slug from your Supabase library. */
export function resolveBlogPostImage(slug: string): string {
  return hungerBlogImageForSlug(slug);
}

export interface HeroCarouselSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Homepage hero carousel — Hunger gameplay & cheat overlay screenshots. */
export const HERO_CAROUSEL_SLIDES: HeroCarouselSlide[] = [
  {
    src: HUNGER_HERO_IMAGES[0]!,
    alt: 'Hunger hacks showcase on PC with ESP overlay on live gameplay',
    caption: 'Hunger on PC',
    captionDesc: 'Lite ESP and radar for public servers. Check status before you queue.',
  },
  {
    src: HUNGER_HERO_IMAGES[1]!,
    alt: 'Hunger gameplay screenshot with tactical HUD and overlay',
    caption: 'Live match view',
    captionDesc: 'Player boxes and distance tags tuned for busy lobbies.',
  },
  {
    src: HUNGER_HERO_IMAGES[2]!,
    alt: 'Hunger open map fight with readable cheat overlay',
    caption: 'Map awareness',
    captionDesc: 'See pushes and rotates before you commit to a fight.',
  },
  {
    src: HUNGER_HERO_IMAGES[3]!,
    alt: 'Hunger mid-game engagement with ESP markers',
    caption: 'Mid-match ESP',
    captionDesc: 'Colors stay readable when the screen gets crowded.',
  },
  {
    src: HUNGER_HERO_IMAGES[4]!,
    alt: 'Hunger player ESP boxes and names on gameplay screenshot',
    caption: 'Player ESP',
    captionDesc: 'Boxes, loot filters, and 2D radar on Lite.',
  },
  {
    src: HUNGER_HERO_IMAGES[5]!,
    alt: 'Hunger wallhack overlay with radar and loot ESP',
    caption: 'Radar and loot',
    captionDesc: 'Minimap dots plus supply pings for rotate timing.',
  },
  {
    src: HUNGER_HERO_IMAGES[6]!,
    alt: 'Hunger cheat overlay full showcase with ESP and search tools',
    caption: 'Full overlay stack',
    captionDesc: 'ESP, radar, and utility toggles from one loader.',
  },
  {
    src: HUNGER_HERO_IMAGES[7]!,
    alt: 'Hunger Pro aimbot and ESP active during infantry fight',
    caption: 'Pro aim assist',
    captionDesc: 'Soft aim, smoothing, and ESP together on Pro.',
  },
];

/** LCP preload + default OG/social preview (first hero slide). */
export const PRIMARY_HERO_IMAGE = HUNGER_HERO_IMAGES[0]!;

/** ESP-heavy shot for pages that want cheat-overlay art in OG cards. */
export const OG_ESP_HERO_IMAGE = HUNGER_HERO_IMAGES[4]!;

/** Stable cover per blog slug (cycles Supabase library). */
export function hungerBlogImageForSlug(slug: string): string {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  const index = hash % HUNGER_MEDIA_URLS.length;
  return HUNGER_MEDIA_URLS[index]!;
}

/** @deprecated Use hungerBlogImageForSlug */
export function hungerCoverForSlug(slug: string): string {
  return hungerBlogImageForSlug(slug);
}