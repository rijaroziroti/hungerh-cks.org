import { normalizeSeoPath } from './pageSeo';

export interface SeoContextLink {
  href: string;
  label: string;
}

const LINK_SETS: Record<string, SeoContextLink[]> = {
  '/': [
    { href: '/about/', label: 'Meet the hungerhacks store team' },
    { href: '/products/hunger-hacks/', label: ' Hunger hacks hub' },
    { href: '/products/hunger-hacks/lite/', label: 'ESP and map awareness listing' },
    { href: '/products/hunger-hacks/pro/', label: 'Pro scripts and recoil control macros page' },
    { href: '/blog/hunger-esp-explained/', label: 'Player, enemy and spawn timer ESP explained' },
    { href: '/blog/compare-hunger-hacks/', label: 'How to compare Hunger hacks before checkout' },
    { href: '/blog/ban-risk-official/', label: 'official matchmaking ban risk and rules' },
    { href: '/blog/buy-guide/', label: '2026 Hunger checkout buy guide' },
    { href: '/blog/hunger-hacks-features/', label: 'Tier features module reference' },
    { href: '/forum/choose-tier/', label: 'Forum thread: choosing feature comparison' },
  ],
  '/status/': [
    { href: '/blog/security-patch/', label: 'Security patch day checklist' },
    { href: '/blog/security-error/', label: 'anti-cheat startup error guide' },
    { href: '/support/', label: 'Loader support and tickets' },
    { href: '/products/hunger-hacks/', label: 'Compare combat access and utility options' },
    { href: '/forum/after-patch/', label: 'Forum: what to check after patches' },
  ],
  '/faq/': [
    { href: '/about/', label: 'About hungerhacks storefront page' },
    { href: '/products/hunger-hacks/', label: 'Hunger hack feature comparison hub' },
    { href: '/blog/lite-vs-pro/', label: 'Written Lite versus Pro guide' },
    { href: '/blog/security-patch/', label: 'Anti-cheat patch-day checklist post' },
    { href: '/support/', label: 'loader support tickets' },
    { href: '/forum/security-init/', label: 'Forum thread: Easy Anti-Cheat (EAC) initialize errors' },
  ],
  '/about/': [
    { href: '/brand/', label: 'Brand kit for partners and reviewers' },
    { href: '/products/hunger-hacks/utilities/', label: 'HWID spoofer and UGC utilities hub' },
    { href: '/blog/stream-proof/', label: 'Stream-proof overlay setup for creators' },
    { href: '/forum/', label: 'Buyer forum Q&A archive' },
    { href: '/reviews/', label: 'Verified purchaser review hub' },
    { href: '/blog/buy-guide/', label: 'Checkout buy guide for combat and utility listings' },
  ],
  '/products/hunger-hacks/': [
    { href: '/products/hunger-hacks/', label: ' Hunger hacks hub URL' },
    { href: '/products/hunger-hacks/', label: 'Hunger scripts shortcut' },
    { href: '/blog/hunger-esp-explained/', label: 'Hunger ESP and map hack guide' },
    { href: '/blog/script-limits/', label: 'Hunger script limits' },
    { href: '/blog/hunger-loot-esp/', label: 'Spawn timer ESP, spawn timer ESP and equipment tags' },
    { href: '/blog/compare-hunger-hacks/', label: 'Best  Hunger hacks comparison' },
    { href: '/status/', label: 'Hunger cheat status hub' },
    { href: '/blog/use-codes/', label: ' Hunger hacks setup' },
    { href: '/blog/ban-risk-official/', label: 'Easy Anti-Cheat (EAC) and anti-cheat ban risk' },
    { href: '/products/hunger-hacks/cloud-dma/', label: 'Hunger DMA cheats option' },
    { href: '/status/', label: 'Live cheat status shortcut' },
    { href: '/setup/', label: 'Cheats setup shortcut' },
  ],
  '/products/hunger-hacks/cloud-dma/': [
    { href: '/products/hunger-hacks/', label: 'Software  Hunger hacks hub' },
    { href: '/blog/compare-hunger-hacks/', label: 'DMA vs external loader comparison framework' },
    { href: '/blog/hunger-hacks-features/', label: 'ESP, radar and script feature tiers' },
    { href: '/blog/ban-risk-official/', label: 'ban risk on Hunger' },
  ],
  '/blog/': [
    { href: '/blog/hunger-esp-explained/', label: 'Hunger ESP: player, enemy and loot overlays' },
    { href: '/blog/hunger-loot-esp/', label: 'Spawn timer ESP and resource ESP presets' },
    { href: '/blog/script-limits/', label: 'Script features and realistic limits' },
    { href: '/blog/compare-hunger-hacks/', label: 'Hunger cheat comparison checklist' },
    { href: '/blog/script/', label: 'Script and recoil control macros setup guide' },
    { href: '/blog/buy-guide/', label: 'combat and utility listings checkout walkthrough' },
    { href: '/blog/hunger-hacks-features/', label: 'Hack features explained by product' },
    { href: '/products/hunger-hacks/pro/', label: 'Pro product listing' },
    { href: '/forum/pre-install/', label: 'Forum thread: pre-install checklist' },
    { href: '/about/', label: 'Meet hungerhacks store background' },
  ],
  '/forum/': [
    { href: '/forum/choose-tier/', label: 'Choosing an access level — forum discussion' },
    { href: '/forum/esp-setup/', label: 'First-time ESP overlay calibration thread' },
    { href: '/blog/buy-guide/', label: 'Written checkout buy guide article' },
    { href: '/products/hunger-hacks/', label: 'Live feature comparison products hub' },
    { href: '/faq/', label: 'Pre-purchase FAQ answers index' },
  ],
  '/forum/choose-tier/': [
    { href: '/blog/buy-guide/', label: 'Source article: 2026 checkout buy guide' },
    { href: '/blog/lite-vs-pro/', label: 'Lite versus Pro feature comparison' },
    { href: '/products/hunger-hacks/lite/', label: 'Lite product modules page' },
    { href: '/products/hunger-hacks/pro/', label: 'Pro modules page' },
    { href: '/products/hunger-hacks/pro/', label: 'Pro listing page' },
    { href: '/forum/', label: 'Return to buyer forum index' },
  ],
  '/blog/script/': [
    { href: '/blog/bones/', label: 'Weapon target priority profile examples' },
    { href: '/blog/lite-vs-pro/', label: 'Awareness vs combat feature comparison' },
    { href: '/products/hunger-hacks/pro/', label: 'Pro product and pricing page' },
    { href: '/forum/aim-smooth/', label: 'Smoothing aim settings discussion' },
    { href: '/forum/recoil-drill/', label: 'Recoil control timing drill discussion' },
  ],
  '/blog/buy-guide/': [
    { href: '/blog/use-codes/', label: 'Portal unlock after payment guide' },
    { href: '/blog/lite-vs-pro/', label: 'Pro upgrade modules explainer' },
    { href: '/faq/', label: 'Pre-purchase FAQ index page' },
    { href: '/forum/choose-tier/', label: 'Forum thread: tier selection advice' },
    { href: '/products/hunger-hacks/', label: 'Live products hub with pricing' },
  ],
  '/blog/hunger-hacks-features/': [
    { href: '/blog/esp/', label: 'ESP and radar setup guide' },
    { href: '/blog/skins/', label: 'Loadout preview utility breakdown' },
    { href: '/products/hunger-hacks/unlock-all/', label: 'Unlock All cosmetics product page' },
    { href: '/forum/esp-setup/', label: 'ESP overlay calibration discussion' },
    { href: '/forum/esp-include/', label: 'ESP filter toggles discussion' },
    { href: '/about/', label: 'Meet hungerhacks editorial team page' },
  ],
  '/blog/bones/': [
    { href: '/blog/script/', label: 'Pro script buyer configuration guide' },
    { href: '/forum/recoil-drill/', label: 'Per-role recoil drill discussion' },
    { href: '/products/hunger-hacks/pro/', label: 'Pro checkout listing page' },
    { href: '/forum/aim-smooth/', label: 'Aim smoothing presets discussion' },
  ],
  '/blog/cheat-codes/': [
    { href: '/blog/console-cmds/', label: 'Hunger settings and keybind reference' },
    { href: '/blog/external/', label: 'External loader versus admin-only tools' },
    { href: '/products/hunger-hacks/lite/', label: 'Lite live-server ESP listing' },
    { href: '/forum/f1-console/', label: 'Forum: loader setup on live Hunger servers' },
    { href: '/forum/choose-tier/', label: 'Forum: feature pick before checkout' },
  ],
  '/blog/console-tips/': [
    { href: '/blog/cheat-codes/', label: 'Fake code lists versus loader article' },
    { href: '/blog/fov/', label: 'FOV tuning paired with ESP guide' },
    { href: '/products/hunger-hacks/', label: 'Live upload loader catalog' },
    { href: '/forum/strafe-safe/', label: 'Combo control practice thread' },
    { href: '/blog/buy-guide/', label: '2026 checkout walkthrough article' },
  ],
};

function slugFromPath(path: string): string {
  return path.split('/').filter(Boolean).pop() ?? '';
}

/** Canonical blog pillar per forum thread — reduces forum vs blog cannibalization. */
const FORUM_BLOG_PILLAR: Record<string, SeoContextLink> = {
  'admin-official': { href: '/blog/use-codes/', label: 'Canonical guide: loader setup after checkout' },
  'after-patch': { href: '/blog/security-patch/', label: 'Canonical guide: patch day & EAC status' },
  'aim-smooth': { href: '/blog/script/', label: 'Canonical guide: aimbot & triggerbot settings' },
  'aim-smoothing-start': { href: '/blog/script/', label: 'Canonical guide: soft aim starter settings' },
  'choose-tier': { href: '/blog/lite-vs-pro/', label: 'Canonical guide: Lite vs Pro comparison' },
  'lite-pro': { href: '/blog/lite-vs-pro/', label: 'Canonical guide: Lite vs Pro comparison' },
  'lite-or-pro': { href: '/blog/lite-vs-pro/', label: 'Canonical guide: tier pick before checkout' },
  'lite-upgrade-path': { href: '/blog/lite-vs-pro/', label: 'Canonical guide: upgrading Lite to Pro' },
  'esp-setup': { href: '/blog/hunger-esp-explained/', label: 'Canonical guide: player ESP explained' },
  'esp-include': { href: '/blog/esp/', label: 'Canonical guide: map hack ESP modules' },
  'esp-radar-basics': { href: '/blog/esp/', label: 'Canonical guide: ESP and radar setup' },
  'esp-vs-radar': { href: '/blog/esp/', label: 'Canonical guide: ESP vs radar overlays' },
  'ext-loader': { href: '/blog/external/', label: 'Canonical guide: external loader safety' },
  'f1-console': { href: '/blog/use-codes/', label: 'Canonical guide: post-checkout loader path' },
  'pre-install': { href: '/blog/use-codes/', label: 'Canonical guide: portal loader setup' },
  'recoil-drill': { href: '/blog/script/', label: 'Canonical guide: Pro aim & recoil tuning' },
  'security-init': { href: '/blog/security-error/', label: 'Canonical guide: EAC initialize errors' },
  'smartscreen-loader': { href: '/blog/security-error/', label: 'Canonical guide: loader security blocks' },
  'hwid-check': { href: '/blog/hwid/', label: 'Canonical guide: HWID spoofer after EAC ban' },
  'stream-check': { href: '/blog/stream-proof/', label: 'Canonical guide: stream-proof ESP test' },
  'patch-day-status': { href: '/blog/security-patch/', label: 'Canonical guide: patch-day status workflow' },
  'patch-wait-time': { href: '/blog/security-patch/', label: 'Canonical guide: waiting on patch updates' },
  'fov-settings': { href: '/blog/fov/', label: 'Canonical guide: FOV helper with ESP' },
  'cloud-dma-question': { href: '/blog/compare-hunger-hacks/', label: 'Canonical guide: compare hacks & DMA' },
};

function forumContextLinks(path: string): SeoContextLink[] {
  const slug = slugFromPath(path);
  const label = slug.replace(/-/g, ' ');
  const pillar = FORUM_BLOG_PILLAR[slug];
  const defaults: SeoContextLink[] = [
    { href: '/forum/', label: 'Buyer forum Q&A hub index' },
    { href: '/blog/buy-guide/', label: 'Checkout buy guide for all products' },
    { href: '/forum/lite-pro/', label: 'Lite versus Pro differences thread' },
    { href: '/forum/pre-install/', label: 'Pre-install checklist forum answers' },
    { href: '/products/hunger-hacks/', label: `Products hub related to ${label}` },
  ];
  if (!pillar) return defaults;
  const rest = defaults.filter((link) => link.href !== pillar.href);
  return [pillar, ...rest];
}

function blogContextLinks(path: string): SeoContextLink[] {
  const slug = slugFromPath(path);
  const label = slug.replace(/-/g, ' ');
  return [
    { href: '/blog/', label: 'Checkout and tier blog guides hub' },
    { href: '/blog/buy-guide/', label: 'Dedicated checkout buy guide post' },
    { href: '/blog/hunger-hacks-features/', label: 'Module features reference article' },
    { href: '/products/hunger-hacks/', label: `Tier listing for ${label} readers` },
  ];
}

const DEFAULT_LINKS: SeoContextLink[] = [
  { href: '/products/hunger-hacks/', label: 'Hunger hack products directory' },
  { href: '/blog/', label: 'Checkout and tier blog guides hub' },
  { href: '/faq/', label: 'Tier and checkout FAQ index page' },
];

export function getSeoContextLinks(pathname: string): SeoContextLink[] {
  const path = normalizeSeoPath(pathname);
  if (LINK_SETS[path]) return LINK_SETS[path];
  if (path.startsWith('/forum/') && path !== '/forum/') return forumContextLinks(path);
  if (path.startsWith('/blog/') && path !== '/blog/') return blogContextLinks(path);
  return DEFAULT_LINKS;
}
