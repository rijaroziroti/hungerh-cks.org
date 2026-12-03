import type { Translations } from './types';
import { PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import { PRODUCT_BASE } from '../config/site';

const productBase = PRODUCT_BASE;

export const en: Translations = {
  site: {
    name: 'Hunger Hacks',
    domain: 'hungerhacks.org',
    title: 'Hunger Cheats 2026 | ESP, Radar & Aim PC',
    description:
      'Buy Hunger ESP, wallhack, and Pro aim tools on Windows. Compare Lite and Pro, read status after patches, then run the loader once before you queue.',
    discord: PRIMARY_CHECKOUT_PATH,
  },
  nav: [
    { href: `${productBase}`, label: 'Products' },
    { href: '/blog/', label: 'Blog' },
    { href: '/reviews/', label: 'Reviews' },
    { href: '/forum/', label: 'Forum' },
    { href: '/faq/', label: 'FAQ' },
    { href: '/support/', label: 'Support' },
  ],
  hero: {
    status: 'Loader build is live',
    statusPill: 'Hunger cheats · Check live status',
    statusPillHref: '/status/',
    eyebrow: '',
    title: 'Hunger Hacks for PC: ESP, Wallhack & Aim Help',
    subtitle:
      'Explore Hunger cheats for Windows PC, featuring player ESP, radar, and optional soft aim. Choose between Lite and Pro, explore available features, check compatibility and update status after every game patch, and find the setup information you need before getting started.',
    ctaPrimary: 'Get access',
    ctaPrimaryHref: PRIMARY_CHECKOUT_PATH,
    ctaDiscord: 'Shop products',
    modesLabel: 'Hunger game modes',
    modes: ['live matches', 'public servers', 'objective playlists', 'Hunger practice range'],
    metrics: [
      { label: 'Stream-safe', strong: 'Yes' },
      { label: 'Patch speed', strong: '<24h' },
      { label: 'Access', strong: 'Features · utilities' },
      { label: 'Live support', strong: '24/7' },
    ],
  },
  features: {
    eyebrow: 'Features',
    title: 'What you buy in one hunger hacks package',
    subtitle:
      'Zombie and mob ESP, chest and loot filters, humanized aim, 2D radar, and streamproof menu—tiered checkout, portal delivery, patch-ready builds.',
    footerLinks: [
      { href: '/products/hunger-hacks/pro/', label: 'See Pro feature list', primary: true },
      { href: '/blog/hunger-loot-esp/', label: 'Loot ESP guide' },
      { href: '/products/hunger-hacks/', label: 'Jump to products' },
    ],
    items: [
      {
        title: 'Soft aim & combat assist',
        subtitle: 'Help in fights without obvious snaps.',
        desc: 'Smoothing, FOV caps, bone priority, and recoil profiles you tune yourself. Keep it tame on public servers.',
        bullets: [
          'Script with smoothing and FOV circle limits',
          'movement assist that pulls the crosshair without hard snaps',
          'Target priority: head, chest or nearest bone',
          'Player profiles for rifleman, medic, and marksman role profiles',
          'Humanized delay sliders and visibility checks',
        ],
        tags: ['Hunger soft aim', 'aim assist', 'recoil control', 'combat assist', 'pro tier'],
        bento: 'sm:col-span-2 lg:col-span-8 lg:col-start-1 lg:row-start-1',
      },
      {
        title: 'Player ESP',
        subtitle: 'See them before they swing.',
        desc: 'Player ESP that stays readable in hot drops, POI fights, and endgame circles.',
        bullets: [
          'Boxes, skeletons, names and distance',
          'Mob, zombie, infected and bot ESP',
          'Health and distance readouts with team filters',
        ],
        tags: ['Hunger esp', 'zombie esp', 'mob esp', 'player esp', 'pve esp'],
        bento: 'sm:col-span-2 lg:col-span-4 lg:col-start-9 lg:row-start-1',
      },
      {
        title: 'Raid loot & extraction ESP',
        subtitle: 'Chests, filters, exfil.',
        desc: 'Chest, armor crate, and ammo pings with loot-rarity filters, plus extraction and quest markers for raid nights.',
        bullets: [
          'Chest, armor crate and ammo crate ESP',
          'Loot rarity filter and trap highlights',
          'Extraction and quest markers on rotate',
        ],
        tags: ['chest esp', 'extraction esp', 'loot filter esp', 'quest esp', 'raid esp'],
        bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-2',
      },
      {
        title: 'Recoil control macros / Timing precision',
        subtitle: 'Keep the beam on target.',
        desc: 'Recoil help with per-role profiles. Start low and bump up after Hunger practice range tests.',
        bullets: ['Per-role recoil profiles', 'Smoothing you can dial back', 'Saved presets in the portal'],
        tags: ['recoil control macros', 'recoil hunger', 'm4 spray', 'aim profiles', 'pro tier'],
        bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-2',
      },
      {
        title: 'Utility Suite',
        subtitle: 'Stuff on top of ESP.',
        desc: '2D radar, local skin preview, optional triggerbot, and stream-safe toggles.',
        bullets: [
          '2D radar for nearby players',
          'Loadout preview: Preview skins locally on your client',
          'Trigger Bot: Fire when the crosshair lands on a target',
          'Stream Proof: Hide overlays from OBS capture',
        ],
        tags: ['Hunger radar', '2d radar Hunger', 'radar Hunger', 'skin changer', 'trigger bot'],
        bento: 'sm:col-span-2 lg:col-span-8 lg:row-span-2 lg:col-start-1 lg:row-start-3',
      },
      {
        title: 'Queue presets & auto-play helpers',
        subtitle: 'Load a profile, queue, play.',
        desc: 'Save ESP and aim profiles per playlist so you are not rebuilding sliders every night.',
        bullets: [
          'Per-mode distance and FOV defaults',
          'Conservative public server starter preset',
          'Cloud backup in the buyer portal',
          'Quick reset after patch days',
        ],
        tags: ['public-server preset', 'objective playlists', 'public servers', 'portal config', 'hunger presets'],
        bento: 'sm:col-span-2 lg:col-span-4 lg:row-span-2 lg:col-start-9 lg:row-start-3',
      },
      {
        title: 'Streamproof menu',
        subtitle: 'OBS-safe capture.',
        desc: 'Streamproof menu toggles keep ESP on your display while OBS or Game Bar records a clean Hunger feed.',
        bullets: ['OBS-safe hunger overlays', 'Per-module streamproof menu', 'Test capture before you go live'],
        tags: ['obs safe hunger', 'streamproof menu', 'stream proof', 'capture hide'],
        bento: 'sm:col-span-2 lg:col-span-4 lg:col-start-1 lg:row-start-5',
      },
      {
        title: 'FOV Hack',
        subtitle: 'A small bump helps.',
        desc: 'Widen your field of view for better awareness in close quarters and open-field fights.',
        bullets: ['Adjustable FOV range', 'Quick reset to default FOV', 'Pairs with Player ESP and radar'],
        tags: ['fov hack', 'field of view', 'awareness'],
        bento: 'sm:col-span-2 lg:col-span-4 lg:col-start-5 lg:row-start-5',
      },
      {
        title: 'Cloud Config & Updates',
        subtitle: 'Same config on every PC.',
        desc: 'Same presets on every PC. Portal updates follow season patches, client updates, and anti-cheat patch days.',
        bullets: ['Cloud backup for slider profiles', 'Loader push within hours of patches', 'status channel for build notes'],
        tags: ['cloud sync', 'auto update', 'presets'],
        bento: 'sm:col-span-2 lg:col-span-4 lg:col-start-9 lg:row-start-5',
      },
    ],
  },
  whyUs: {
    eyebrow: 'Why us',
    title: 'Why people keep buying from hungerhacks.org',
    subtitle:
      'Dead loaders and cranked sliders get accounts flagged. We post status when patches drop, ship sane defaults, and answer tickets with real steps.',
    usLabel: 'Hunger Hacks',
    otherLabel: 'Typical provider',
    rows: [
      {
        title: 'Patch-day loader updates',
        desc: 'We push builds within hours of Hunger patches. Glance at status before you queue.',
      },
      {
        title: 'Humanized aim & delays',
        desc: 'Smoothing and FOV caps with defaults that look human, not instant snaps that draw reports.',
      },
      {
        title: 'Real live support',
        desc: 'Ticket us for loader setup, configs, or HWID resets. Real staff, not copy-paste FAQ replies.',
      },
      {
        title: 'External loader + stream proof',
        desc: 'External loader with OBS-safe modes. No injecting DLLs into the Hunger process like some older shops still push.',
      },
      {
        title: 'Cloud preset sync',
        desc: 'Weapon, ESP, and per-queue profiles sync in the portal. Same sliders on any PC without starting over.',
      },
      {
        title: 'HWID reset & license moves',
        desc: 'HWID clears and machine moves go through support. A lot of sellers lock one PC or charge per swap.',
      },
    ],
    metrics: [
      {
        value: '<24h',
        title: 'Patch turnaround',
        desc: 'Average time to ship a loader build after major Hunger or anti-cheat changes.',
      },
      {
        value: '24/7',
        title: 'live support',
        desc: 'Open a ticket for setup, configs and account issues.',
      },
      {
        value: '300+',
        title: 'Active users',
        desc: 'Hunger PC players running ESP, aim assist and utilities from hungerhacks.org.',
      },
    ],
  },
  setup: {
    eyebrow: 'Setup guide',
    titleLead: 'From checkout to your first public server session in just',
    titleHighlight: 'three simple steps',
    intro:
      'Checkout, open the portal, grab the loader, load a preset, and jump in. Support is there if something blocks you.',
    ctaPrimary: 'Get access',
    ctaSecondary: 'Pre-purchase FAQ',
    ctaPrimaryHref: PRIMARY_CHECKOUT_PATH,
    ctaSecondaryHref: '/faq/',
    steps: [
      {
        step: 'Step 1',
        title: 'Unlock portal & download loader',
        desc: 'Complete checkout, open your portal dashboard, and pull the latest patch loader build for Windows.',
      },
      {
        step: 'Step 2',
        title: 'Launch & configure modules',
        desc: 'Run the external loader, import player and ESP presets, and tune aim assist plus overlay sliders.',
      },
      {
        step: 'Step 3',
        title: 'Verify status & play Hunger',
        desc: 'Check the live status banner, launch Hunger, and play with cloud-backed profiles saved in the portal.',
      },
    ],
  },
  compatibility: {
    eyebrow: 'Platform support',
    title: 'Runs on your rig.',
    subtitle: 'Check the live status banner before launching Hunger after updates.',
    items: ['Windows 10 & 11', 'Hunger', 'Easy Anti-Cheat (EAC) ready', 'Patch-ready status', 'Auto updater', 'Instant delivery', 'live support', 'HWID spoofer', 'External cheat loader'],
  },
  cheats: {
    eyebrow: 'Combat access',
    title: 'Buy Hunger Cheats: Lite ESP, Pro Aimbot, Prices',
    subtitle: 'Lite is info on screen. Pro adds aim and recoil help. Glance at status before you queue.',
    viewAll: 'Shop all products',
    explore: 'Get access',
    items: [
      {
        badge: 'Available',
        tier: 'Lite',
        name: 'Lite',
        title: 'Hunger Lite — ESP & Radar for PC',
        desc: 'Player, mob and zombie ESP, chest markers, loot filters, radar, and FOV—awareness without moving your crosshair.',
        features: ['Mob & zombie ESP', 'Chest & loot filter ESP', 'Radar overlay', 'Streamproof menu'],
        more: 18,
        href: `${productBase}lite/`,
        variant: 'essential',
      },
      {
        badge: 'Popular',
        tier: 'Pro',
        name: 'Pro',
        title: 'Hunger Pro — ESP, Scripts & Combat Tools',
        desc: 'Lite stack plus humanized aimbot, prediction aim, triggerbot, and recoil profiles for pubs, raids, and PvE pushes.',
        features: ['Humanized aim & prediction', 'Triggerbot tuning', 'Recoil & no-spread profiles', 'All Lite ESP modules'],
        more: 28,
        href: `${productBase}pro/`,
        variant: 'popular',
      },
    ],
  },
  products: {
    eyebrow: 'Products',
    title: 'All Hunger Hack Products & Utilities',
    subtitle:
      'Combat tiers plus HWID spoofer, UGC, loadout preview, and Cloud DMA. Each page lists what you get before checkout.',
    viewAll: 'Shop all products',
    get: 'Get access',
    explore: 'Get access',
    items: [
      {
        badge: 'Available',
        category: 'System utility',
        title: 'Hunger HWID Spoofer — Reset Hardware After Easy Anti-Cheat (EAC) Ban',
        subtitle: 'HWID spoofer for PC after a anti-cheat hardware flag',
        desc: 'This HWID spoofer rotates disk serials, MAC addresses and GPU IDs after anti-cheat flags your machine—portal setup included before you relaunch through the Hunger.',
        features: [
          'Spoofer & cleanup tools',
          'Serial profile rotation',
          'Compatibility scan',
          'Post-spoof verification',
          'Portal step-by-step guide',
        ],
        more: 8,
        href: `${productBase}hwid-spoofer/`,
      },
      {
        badge: 'Available',
        category: 'Account recovery',
        title: 'Hunger UGC — Hunger Account Recovery',
        subtitle: 'Appeals for banned Hunger accounts',
        desc: 'Buy Hunger UGC recovery tools for platform holds, anti-cheat bans, and platform or anti-cheat restrictions—custom appeal workflows, case docs and status tracking.',
        features: [
          'Custom appeal workflows',
          'Dispute automation',
          'Case documentation',
          'Status tracking dashboard',
          'Support case review help',
        ],
        more: 5,
        href: `${productBase}ugc/`,
      },
      {
        badge: 'Available',
        category: 'Cosmetic',
        title: 'Camouflage & Unlock All — Local Loadout preview',
        subtitle: 'Camouflage previews and Loadout preview on PC',
        desc: 'Unlock All with Loadout preview previews cosmetic skins, emotes and rare variants locally—client-side cosmetics without in-game store purchases.',
        features: [
          'Cosmetic skin swap',
          'Clothing & item customizer',
          'Rare skin preview',
          'Loadout favorites export',
          'Pro bundle compatibility',
        ],
        more: 6,
        href: `${productBase}unlock-all/`,
      },
      {
        badge: 'Available',
        category: 'DMA hardware',
        title: 'Cloud DMA — Remote DMA Access for PC',
        subtitle: 'Cloud-hosted DMA box with portal onboarding',
        desc: 'Remote DMA onboarding with a compatibility scan and portal setup. Sold apart from Lite, Pro, and the other utilities on this site.',
        features: [
          'Cloud DMA provisioning',
          'Portal onboarding checklist',
          'Hardware compatibility scan',
          'Latency & status dashboard',
          'setup help support',
        ],
        more: 4,
        href: `${productBase}cloud-dma/`,
      },
    ],
  },
  blog: {
    eyebrow: 'Blog',
    title: 'Hunger Hack Buy Guides',
    subtitle: 'Tier picks, ESP tuning, loader setup, and what to do on patch day. Written for buyers, not search bots.',
    latestTitle: 'Guides for buyers',
    latestSubtitle: 'Pick a tier, pay safely, and launch the loader without guessing what each module does.',
    filterAll: 'All articles',
    sortLabel: 'Sort by',
    sortNewest: 'Newest first',
    sortOldest: 'Oldest first',
    sortShortRead: 'Shortest read',
    sortLongRead: 'Longest read',
    emptyFilter: 'No articles match this filter.',
    viewAll: 'Browse buy guides',
    read: 'Read & buy',
    items: [
      {
        tag: 'Guides',
        title: 'Hunger console codes vs live-match loaders',
        slug: 'cheat-codes',
        image: '/images/blog/cheat-codes.png',
        desc: 'Debug codes only work when you host the lobby. Learn what actually runs on live live matches and public servers, and when an external loader makes sense.',
        date: 'Aug 20, 2026',
        readTime: '10 min read',
      },
      {
        tag: 'Guides',
        title: 'From practice commands to live Hunger ESP & script',
        slug: 'console-tips',
        image: '/images/blog/console-tips.png',
        desc: 'Moving from practice lobbies to public servers? Compare Lite ESP with Pro script options before you buy for live Hunger queues.',
        date: 'Aug 19, 2026',
        readTime: '6 min read',
      },
      {
        tag: 'Setup',
        title: 'How to get Hunger hacks working after checkout',
        slug: 'use-codes',
        image: '/images/blog/use-codes.png',
        desc: 'Bought Hunger hacks? Portal login, loader download, conservative presets and first-launch checks so your ESP and script run on live live matches matches.',
        date: 'Aug 18, 2026',
        readTime: '7 min read',
      },
      {
        tag: 'Features',
        title: 'Hunger cheats list: Lite vs Pro features, prices and status',
        slug: 'hunger-hacks-features',
        image: '/images/blog/features.png',
        desc: 'Hunger cheats list for 2026: Lite and Pro modules, pricing, live status workflow, and links to ban risk and setup guides on PC.',
        date: 'Nov 21, 2026',
        readTime: '9 min read',
      },
      {
        tag: 'Guides',
        title: 'Private loader vs debug commands on live Hunger servers',
        slug: 'console-cmds',
        image: '/images/blog/console-cmds.png',
        desc: 'Private match admin tools do not work on servers you do not own. Why buyers choose a private loader with ESP and script—tiers, checkout and portal access.',
        date: 'Aug 17, 2026',
        readTime: '8 min read',
      },
      {
        tag: 'Guides',
        title: 'Hunger Lite vs Pro: which tier fits your queues',
        slug: 'lite-vs-pro',
        image: '/images/blog/lite-vs-pro.png',
        desc: 'Lite is ESP and radar. Pro adds script, movement assist, and recoil control macros. Side-by-side list before you checkout for invasion or public servers.',
        date: 'Aug 16, 2026',
        readTime: '5 min read',
      },
      {
        tag: 'Setup',
        title: 'Hunger Pro scripts and recoil control macros explained',
        slug: 'script',
        image: '/images/blog/aimbot.png',
        desc: 'What movement assist, target priority, and timing profiles do on Pro, and how to tune them without obvious snap aim on live servers.',
        date: 'Aug 15, 2026',
        readTime: '6 min read',
      },
      {
        tag: 'Setup',
        title: 'Hunger Lite ESP and radar setup after purchase',
        slug: 'esp',
        image: '/images/blog/esp.png',
        desc: 'Portal download, first preset, and a Hunger practice range test before public servers. When Lite is enough and when Pro scripts are worth the upgrade.',
        date: 'Aug 15, 2026',
        readTime: '5 min read',
      },
      {
        tag: 'Setup',
        title: 'Hunger FOV widen with ESP on Lite and Pro',
        slug: 'fov',
        image: '/images/blog/fov.png',
        desc: 'FOV widening ships on Lite and stays on Pro. How much to push the slider before public server fights start to look unnatural.',
        date: 'Aug 14, 2026',
        readTime: '5 min read',
      },
      {
        tag: 'Guides',
        title: 'Buy Hunger Loadout preview / Unlock All utility',
        slug: 'skins',
        image: '/images/blog/skins.png',
        desc: 'Buy Hunger Loadout preview standalone or bundled with Pro. Preview cosmetic skins and emotes locally—see what you get and where to check out.',
        date: 'Aug 14, 2026',
        readTime: '6 min read',
      },
      {
        tag: 'Guides',
        title: 'Security patch day checklist before checkout',
        slug: 'security-patch',
        image: '/images/blog/security-patch.png',
        desc: 'Hunger or anti-cheat patch just dropped? Check live status, pick the right tier and buy safely—patch-day checklist for checkout and first launch.',
        date: 'Aug 13, 2026',
        readTime: '5 min read',
      },
      {
        tag: 'Guides',
        title: 'Buy Hunger HWID Spoofer after a ban',
        slug: 'hwid',
        image: '/images/blog/hwid.png',
        desc: 'Hardware flagged after a anti-cheat ban? Buy Hunger HWID Spoofer, compare it to a new account, and see when UGC appeal help fits. Checkout at hungerhacks.org.',
        date: 'Aug 13, 2026',
        readTime: '7 min read',
      },
      {
        tag: 'Guides',
        title: 'Checkout buy guide: features, pricing, and access (2026)',
        slug: 'buy-guide',
        image: '/images/blog/buy-guide.png',
        desc: 'Step-by-step buy guide: choose your access level, pay at secure checkout and unlock your portal. The 2026 walkthrough from feature pick to first launch.',
        date: 'Aug 12, 2026',
        readTime: '5 min read',
      },
      {
        tag: 'Setup',
        title: 'Pro script bone priority and role profiles',
        slug: 'bones',
        image: '/images/blog/bones.png',
        desc: 'Head vs chest priority and per-loadout timing on Pro. Examples for aggressive and conservative public server profiles.',
        date: 'Aug 12, 2026',
        readTime: '6 min read',
      },
      {
        tag: 'Guides',
        title: 'Security errors vs buying UGC recovery / HWID help',
        slug: 'security-error',
        image: '/images/blog/external.png',
        desc: 'anti-cheat failed to initialize is usually not a ban. Quick checks first, then when to buy UGC appeal workflows or HWID Spoofer. Then get access to Hunger hacks.',
        date: 'Aug 11, 2026',
        readTime: '6 min read',
      },
      {
        tag: 'Guides',
        title: 'Buy external Hunger hacks: safer loader delivery',
        slug: 'external',
        image: '/images/blog/external.png',
        desc: 'Why buyers choose external Hunger hacks: private loader, portal updates and cloud configs. Compare products and get access instead of risky free downloads.',
        date: 'Aug 11, 2026',
        readTime: '7 min read',
      },
      {
        tag: 'Setup',
        title: 'Buy stream-proof Hunger hacks for creators',
        slug: 'stream-proof',
        image: '/images/blog/stream-proof.png',
        desc: 'Test OBS and Discord capture before you go live. Stream-proof modes on Lite and Pro for creators who still need overlays on their own screen.',
        date: 'Aug 10, 2026',
        readTime: '5 min read',
      },
    ],
  },
  toolkit: {
    eyebrow: 'Software',
    title: 'Organized, easy to configure',
    subtitle: 'Every module is grouped for quick tuning mid-session without tabbing through chaos.',
    items: [
      { num: '01', label: 'Combat', title: 'Aim assist that adapts to your weapon', desc: 'Script, movement assist, Target priority and smoothing in one combat tab.' },
      { num: '02', label: 'Vision', title: 'ESP that stays readable', desc: 'Filter by distance, team color, player type, and loot tiers.' },
      { num: '03', label: 'Radar', title: 'Awareness on a compact overlay', desc: 'Minimap-style radar with rotations, objectives and missing-call hints.' },
      { num: '04', label: 'Roles', title: 'Per-player timing profiles', desc: 'Save rifleman, medic, marksman, and machine gunner kits profiles and swap with hotkeys.' },
      { num: '05', label: 'Movement', title: 'FOV and objective awareness', desc: 'FOV widening plus spawn timer callouts so you rotate before ticket bleed without tabbing to the map.' },
      { num: '06', label: 'Profiles', title: 'Configs for every server type', desc: 'Separate objective playlists, public servers and Hunger practice range presets with cloud backup.' },
    ],
  },
  workflow: {
    eyebrow: 'How it works',
    badge: '4 easy steps',
    titleBefore: 'From status check to',
    titleHighlight: 'saved profile.',
    subtitle: 'Buy, download, save a profile, play. No mystery steps in between.',
    ctaLabel: 'Get access',
    ctaHref: PRIMARY_CHECKOUT_PATH,
    ctaSecondary: 'Pre-purchase FAQ',
    ctaSecondaryHref: '/faq/',
    items: [
      {
        num: '01',
        phase: 'Before purchase',
        title: 'Check anti-cheat status',
        desc: 'Read the live banner on hungerhacks.org before you buy or launch.',
      },
      {
        num: '02',
        phase: 'Checkout',
        title: 'Choose your access plan',
        desc: 'Pick the access level that matches how you play.',
      },
      {
        num: '03',
        phase: 'Loader',
        title: 'Launch & configure',
        desc: 'Download from the portal, enable modules, and tune smoothing on a test server.',
      },
      {
        num: '04',
        phase: 'In-game',
        title: 'Save your profile',
        desc: 'When settings feel right, Save public server and rush cap presets to the cloud.',
      },
    ],
  },
  fieldNotes: {
    eyebrow: 'Field notes',
    title: 'Built for how Hunger plays.',
    items: [
      { num: '01', title: 'Patch-day ready', desc: 'Patch notes hit Support and the portal before the official blog—check before you queue for a session.' },
      { num: '02', title: 'Conservative defaults', desc: 'Start with safe smoothing and ESP ranges, then tune up—not the other way around.' },
      { num: '03', title: 'Real live support', desc: 'Stuck on the loader or player configs? support staff walk you through it—not copy-paste FAQs.' },
    ],
  },
  support: {
    eyebrow: 'Support',
    title: 'Hunger Hacks support',
    subtitle: 'Loader, HWID, checkout and account help.',
    channels: [
      {
        icon: 'navFaq',
        title: 'FAQ',
        desc: 'Compatibility, ban risk and setup answers.',
        linkLabel: 'View FAQ',
        href: '/faq/',
      },
      {
        icon: 'navProducts',
        title: 'Products',
        desc: 'Compare utilities, features, and checkout paths before you buy.',
        linkLabel: 'View products',
        href: '/products/hunger-hacks/',
      },
      {
        icon: 'messageCircle',
        title: 'Forum',
        desc: 'Buyer-style threads on ESP tuning, loaders, and patch-day status.',
        linkLabel: 'Browse forum',
        href: '/forum/',
      },
      {
        icon: 'navBlog',
        title: 'Guides',
        desc: 'Setup walkthroughs, Lite vs Pro comparisons, and patch-day checklists.',
        linkLabel: 'Browse guides',
        href: '/blog/',
      },
    ],
    buyingGuide: {
      howBuyingTitle: 'How buying works',
      steps: [
        {
          num: '01',
          icon: 'target',
          title: 'Pick your plan',
          desc: 'Open a product on the hub, check live status and feature lists, and choose Lite, Pro, or a utility that fits how you play Hunger.',
        },
        {
          num: '02',
          icon: 'faqAfterBuy',
          title: 'Pay',
          desc: 'Enter your email on our partner checkout and pay with the method you prefer. Use the same email you want tied to portal access.',
        },
        {
          num: '03',
          icon: 'shieldCheck',
          title: 'Get your portal access',
          desc: 'After payment confirms, your buyer portal unlocks the loader, setup guide, and configs. Bookmark the order confirmation link.',
        },
      ],
      chooseTitle: 'How to choose a Hunger hack',
      chooseParagraphs: [
        'Compare tiers on the <a href="/products/hunger-hacks/">products hub</a> and open Lite or Pro for screenshots, system requirements, and module lists. Utilities—HWID Spoofer, UGC, Loadout preview, Cloud DMA—have their own checkout paths when you need hardware, appeals, or cosmetics only.',
        'Check <a href="/status/">live status</a> and key availability before you buy. The status page and homepage banner show when builds were last verified—especially important after Hunger or anti-cheat patches.',
        'This support page covers loader delivery and tickets; <a href="/terms/">Terms of Sale</a> explain refunds and license rules. Read the <a href="/blog/buy-guide/">buying guide</a> if your preferred plan shows offline while a new build is in progress.',
      ],
    },
    trustSection: {
      title: 'Why our buyers stay',
      cards: [
        {
          icon: 'instantDelivery',
          kicker: 'Instant portal',
          title: 'Worldwide delivery',
          desc: 'Digital checkout unlocks the buyer portal in every region. No physical shipment—grab the loader when payment clears.',
        },
        {
          icon: 'shield',
          kicker: 'Status-checked builds',
          title: 'Secure & reliable',
          desc: 'We post loader status after Hunger and EAC patches. Run modules only when the banner shows online on your tier.',
        },
        {
          icon: 'clock',
          kicker: '< 24h on patch days',
          title: '24/7 ticket help',
          desc: 'Real staff for loader, HWID, and checkout tickets. Include order ID, Windows build, and screenshots when you write in.',
        },
      ],
    },
    checkoutCallout: {
      body:
        'Lite and Pro share checkout with zombie ESP, chest markers, humanized aim, and 2D radar. HWID Spoofer, UGC, Skin Changer and Cloud DMA each use separate checkout.',
      note: 'Lite & Pro share the same checkout · Spoofer, UGC, Skin Changer and Cloud DMA are separate',
    },
    ticketPlaybook: {
      eyebrow: 'Ticket playbook',
      title: 'What to check before a ticket',
      subtitle:
        'Staff use this same list. Hit status, loader, utilities, checkout, and tier questions first so your ticket stays short.',
      tabs: [
        {
          id: 'before-ticket',
          num: '01',
          label: 'Before you open a ticket',
          steps: [
            'Check the live <a href="/status/">status banner</a> on the homepage and in the status channel—especially after a Hunger update or anti-cheat patch. If status is offline, wait for the new build instead of forcing an old loader.',
            'Download the loader only from your buyer portal (linked in your order email). Do not run files from DMs, YouTube links, or forum attachments.',
            'Have your checkout order ID, Windows version (10 or 11), Hunger build, product tier, and a screenshot of the exact error ready. Redact unrelated personal info from screenshots when possible.',
          ],
        },
        {
          id: 'loader',
          num: '02',
          label: 'Loader and in-game issues',
          steps: [
            'Start the loader before Hunger, use the setup guide for your tier, and test on a private or low-pop server with conservative ESP ranges and script smoothing.',
            'If anti-cheat shows “failed to initialize,” read the <a href="/blog/security-error/">security errors guide</a> on the blog first—many cases are driver or overlay conflicts, not a ban. Include whether the issue started right after a patch.',
            'For script or ESP tuning, say which loadout and server type (objective playlists, public servers) you use. Staff can suggest portal presets; they cannot guarantee ban immunity.',
          ],
        },
        {
          id: 'utilities',
          num: '03',
          label: 'HWID Spoofer and utilities',
          steps: [
            'For HWID Spoofer: say if you already created a restore point and whether identifiers changed after reboot.',
            'For UGC recovery: include ban or restriction type, platform notice text, and what you already submitted.',
            'For Loadout preview or Cloud DMA: specify standalone vs bundled with combat access and your portal onboarding step.',
          ],
        },
        {
          id: 'checkout',
          num: '04',
          label: 'Checkout and portal access',
          steps: [
            'Use the payment email that matches checkout—portal keys are tied to that address.',
            'If login fails, say whether you completed payment, which product slug you bought, and any SmartScreen or antivirus blockers.',
            'For wrong tier purchased, say whether you bought Lite or Pro before asking for a swap. See the <a href="/products/hunger-hacks/">products hub</a> first.',
          ],
        },
        {
          id: 'pre-purchase',
          num: '05',
          label: 'Buying help (pre-purchase)',
          steps: [
            'Read <a href="/blog/lite-vs-pro/">Lite vs Pro</a>, the <a href="/faq/">FAQ</a>, and <a href="/reviews/">reviews</a>—most tier questions are answered there.',
            'State your goal: ESP-only Lite, script assists on Pro, or a utility-only path (spoofer, UGC, or Loadout preview).',
            'Ask about ban risk and patch-day status only after checking <a href="/status/">live status</a>—staff cannot promise permanent undetected access.',
          ],
        },
        {
          id: 'expect',
          num: '06',
          label: 'What to expect from support',
          steps: [
            'Replies cover loader steps, portal access, and HWID or UGC workflows—not in-game coaching or guaranteed unbans.',
            'Patch days may delay answers while builds are validated—status updates post to the site and portal first.',
            'Keep one thread per order ID; duplicate tickets slow matchmaking for everyone.',
          ],
        },
      ],
    },
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Hunger hacks FAQ: checkout, tiers, and ban risk',
    subtitle: 'Tiers, loader delivery, Windows reqs, and what can get you banned. Short answers, no fluff.',
    items: [
      {
        num: '01',
        q: 'Where do I check if Hunger hacks are online?',
        a: 'The live status banner is on hungerhacks.org and in the status channel. Always check after a season patch, patch or anti-cheat update.',
      },
      {
        num: '02',
        q: 'What happens after I buy?',
        a: 'Your portal unlocks the loader, setup guide and config library via our secure checkout. Follow the guide before launching Hunger.',
      },
      {
        num: '03',
        q: 'Can I get banned using third-party Hunger hacks?',
        a: 'Yes—any modification carries risk. Easy Anti-Cheat (EAC), server-side checks and matchmaking enforcement keep evolving detection and reports. Read current status and accept the risk before use.',
      },
      {
        num: '04',
        q: 'Which platforms are supported?',
        a: 'Windows 10 or 11, 64-bit only. Consoles, macOS, and Linux are not supported.',
      },
      {
        num: '05',
        q: 'Can I move my license to a new PC?',
        a: 'Yes—use the HWID reset in your portal or open a Support ticket. Limits depend on your access plan.',
      },
      {
        num: '06',
        q: 'Where are products and utilities listed?',
        a: 'Hack tiers, HWID Spoofer, UGC and Loadout preview live at hungerhacks.org/products/hunger-hacks with feature lists and checkout via our partner.',
      },
    ],
  },
  footer: {
    tagline:
      'Buy Hunger cheats — ESP, aim assist & utilities for PC. Secure checkout at hungerhacks.org',
    exploreTitle: 'Explore Hunger cheats pages',
    exploreLinksLeft: [
      { href: '/products/hunger-hacks/', label: 'Open products hub for all tiers' },
      { href: '/products/hunger-hacks/hwid-spoofer/', label: 'Hunger HWID Spoofer page' },
      { href: '/products/hunger-hacks/unlock-all/', label: 'Skin Changer cosmetics page' },
      { href: '/products/hunger-hacks/utilities/', label: 'Compare Spoofer, UGC, Skin & Cloud DMA' },
      { href: '/blog/lite-vs-pro/', label: 'Compare Lite vs Pro tiers' },
      { href: '/blog/hunger-loot-esp/', label: 'Loot & spawn timer ESP guide' },
      { href: '/blog/', label: 'Full blog guides archive' },
      { href: '/reviews/', label: 'Verified buyer reviews' },
      { href: '/about/', label: 'About Hunger Hacks store' },
    ],
    exploreLinksRight: [
      { href: '/products/hunger-hacks/pro/', label: 'Buy Hunger Pro cheats' },
      { href: '/products/hunger-hacks/ugc/', label: 'UGC Steam recovery tools' },
      { href: '/products/hunger-hacks/cloud-dma/', label: 'Cloud DMA loader layer' },
      { href: '/blog/buy-guide/', label: 'How to buy Hunger cheats' },
      { href: '/blog/security-patch/', label: 'Hunger patch-day checklist' },
      { href: '/blog/ban-risk-official/', label: 'Are Hunger cheats safe?' },
      { href: '/faq/', label: 'Buying FAQ before checkout' },
      { href: '/forum/', label: 'Buyer forum Q&A threads' },
      { href: '/support/', label: 'Support delivery & tickets' },
    ],
    checkoutCta: 'Go to secure checkout',
    shop: 'Shop',
    shopLinks: [
      { href: '/#features', label: 'What you can buy', scrollTarget: 'features' },
      { href: '/products/hunger-hacks/', label: 'Buy Hunger cheats' },
      { href: '/products/hunger-hacks/', label: 'Shop all products' },
      { href: '/reviews/', label: 'Buyer reviews' },
      { href: '/blog/buy-guide/', label: 'Buy guides & tier tips' },
      { href: '/faq/', label: 'Pre-purchase FAQ' },
    ],
    support: 'Support',
    supportLinks: [
      { href: '/products/hunger-hacks/', label: 'Hunger products hub' },
      { href: '/products/hunger-hacks/pro/', label: 'Pro tier feature list' },
      { href: '/products/hunger-hacks/utilities/', label: 'Utilities compare hub' },
      { href: '/products/hunger-hacks/hwid-spoofer/', label: 'HWID Spoofer product' },
      { href: '/blog/buy-guide/', label: 'How to buy Hunger cheats' },
      { href: '/blog/', label: 'Blog archive' },
      { href: '/reviews/', label: 'Buyer feedback' },
      { href: '/forum/', label: 'Buyer Q&A forum' },
      { href: '/faq/', label: 'Pre-purchase FAQ' },
      { href: '/status/', label: 'Status verification & editorial' },
      { href: '/support/', label: 'Ticket help & delivery' },
    ],
    legal: 'Legal',
    legalLinks: [
      { href: '/about/', label: 'About' },
      { href: '/privacy/', label: 'Privacy Policy' },
      { href: '/terms/', label: 'Terms & Conditions' },
    ],
  },
  legalPages: {
    about: {
      title: 'About Our Cheats Store',
      description:
        'Meet the team behind hungerhacks.org: Hunger Lite and Pro on PC, plus utilities, with honest guides and support after checkout.',
      sections: [
        {
          heading: 'Who we are',
          paragraphs: [
            'Hunger Hacks (hungerhacks.org) is a buyer-focused storefront for Hunger tools on PC. We publish feature comparisons, setup guides, and honest risk notes so you know what you are buying before checkout.',
            'We are not affiliated with the the Hunger developers or publishers. Product names on this site describe software categories (ESP, script, utilities), not official game features.',
          ],
        },
        {
          heading: 'What we sell',
          paragraphs: [
            'Lite covers player ESP, spawn timer callouts, radar, and FOV widening. Pro adds script, movement assist, target priority, and recoil control macros on top of every Lite module. Utilities (HWID Spoofer, UGC, Loadout preview, Cloud DMA) checkout separately. Each product page lists modules, screenshots, and Windows 10/11 requirements.',
            'Utilities sold separately: HWID Spoofer for hardware-flag recovery, UGC tools for structured ban and account appeals, and Loadout preview / Unlock All for local cosmetic preview. The utilities comparison page explains which tool fits a ban versus a cosmetic goal.',
            'Every listing links to secure checkout through our payment partner. After purchase, your buyer portal provides the loader, setup guide, and config library for the tier you bought.',
          ],
        },
        {
          heading: 'How buying works',
          paragraphs: [
            'Use Get access on the homepage or product page to open checkout. You will complete payment on our partner checkout, then receive portal access for downloads. Keep your order confirmation email—support tickets ask for that order ID.',
            'Not sure which feature set to pick? Start with the feature comparison guide on the blog, the features guide for every module, or the pre-purchase FAQ. Buyer reviews on /reviews/ describe real setups on live live matches matches (ESP tuning, stream-proof overlays, spoofer workflows).',
            'We do not sell loader files through unsolicited DMs or random download links. Only use files from your portal after checkout.',
          ],
        },
        {
          heading: 'How we update after Hunger patches',
          paragraphs: [
            'season patch days and anti-cheat updates can disable modules until a new build ships. We post status on the homepage banner and in status channel when builds are online, testing, or offline.',
            'When the banner shows offline, do not launch modules. Wait for the updated loader and read the patch-day checklist on the blog before you queue again.',
            'Blog posts cover post-patch workflows: checking status, downloading the latest loader, loading conservative presets, and when HWID Spoofer or UGC help applies after a ban.',
          ],
        },
        {
          heading: 'Proof and self-serve answers',
          paragraphs: [
            'The FAQ answers feature differences, ban risk, Windows/Hunger requirements, and what happens after checkout. The forum hosts buyer-style Q&A on ESP setup, aim smoothing, and utility choice—search there before opening a ticket.',
            'Product pages include gameplay screenshots updated for current seasons. Reviews are labeled by product (Pro, HWID Spoofer, UGC, Loadout preview) so you can read feedback relevant to your purchase.',
          ],
        },
        {
          heading: 'Support',
          paragraphs: [
            'Loader errors, HWID Spoofer setup, and checkout questions go through Support tickets (linked on the Support page). Include your order ID, Windows build, Hunger session type, and a screenshot of any error text.',
            'We aim to respond to loader and checkout tickets within one business day (Monday–Friday, UTC+5). On Hunger patch days, read /status/ before you open a ticket—most “not working” reports are offline builds until we publish an update.',
            'For billing or refund policy questions, read the Terms of Sale first—then open a ticket if your case matches the supported refund criteria (fault on our side on a supported setup with the status banner online).',
          ],
        },
        {
          heading: 'Checkout partner & independence',
          paragraphs: [
            'Payments and card processing run on our checkout partner’s domain—you leave hungerhacks.org during purchase. We never store full card numbers on this marketing site; portal access and loader delivery happen after the partner confirms payment.',
            'Hunger Hacks is not affiliated with the Hunger developers, or anti-cheat vendors. Product names describe third-party software categories, not official in-game features.',
          ],
        },
      ],
    },
    brand: {
      title: 'Brand kit & link to us',
      description:
        'Official hungerhacks.org name, logo files, preferred anchor text, and citation URLs for reviews, affiliates, and partners.',
      sections: [
        {
          heading: 'Site identity',
          paragraphs: [
            'Brand name: Hunger Hacks (storefront on hungerhacks.org). Canonical URL: https://hungerhacks.org/ — always use HTTPS and the hunger host (no www).',
            'One-line description: Hunger PC cheats with Lite ESP/radar and Pro script modules, live status after patches, and setup guides before checkout.',
            'Primary pillar guides to cite: /blog/compare-hunger-hacks/ (comparison), /blog/use-codes/ (loader setup), /blog/ban-risk-official/ (EAC risk), /faq/ (pre-purchase answers).',
          ],
        },
        {
          heading: 'Preferred anchor text',
          paragraphs: [
            'Use natural anchors: “Hunger Hacks”, “hungerhacks.org”, “Hunger Lite and Pro guides”, or the exact article title you are referencing. Avoid misleading anchors such as “official Hunger” or “undetected forever”.',
            'When linking to a product, point to /products/hunger-hacks/ or the specific tier page (Lite, Pro, utilities) rather than checkout gateways under /go/.',
          ],
        },
        {
          heading: 'Logo assets',
          paragraphs: [
            'SVG mark: /logo.svg · PNG icons: /favicon-192.png, /apple-touch-icon.png. Hotlinking is allowed; do not modify colors or stretch aspect ratio.',
            'For dark backgrounds, use the default logo. Attribute as “Hunger Hacks (hungerhacks.org)” when the logo appears in a review, comparison table, or partner page.',
          ],
        },
        {
          heading: 'Feeds & discovery',
          paragraphs: [
            'RSS: /rss.xml · Sitemap: /sitemap-index.xml · Humans: /humans.txt · LLM policy: /llms.txt.',
            'Discord community (buyer support): link only when your audience expects Discord; set PUBLIC_DISCORD_URL or PUBLIC_ORG_SAME_AS if you need a custom profile list in schema.',
          ],
        },
        {
          heading: 'Backlinks & third-party reviews (E-E-A-T)',
          paragraphs: [
            'We welcome honest comparison posts, YouTube setup walkthroughs, and forum write-ups that link to our pillar guides—not checkout gateways under /go/.',
            'Preferred citations: https://hungerhacks.org/blog/hunger-hacks-features/ (module list), /blog/compare-hunger-hacks/ (tier comparison), /status/ (build banner), and /brand/ for logo usage.',
            'Send your draft URL to support@hungerhacks.org if you want a quote added to /reviews/. We do not buy PBN links, reciprocal link wheels, or paid keyword stuffing.',
          ],
        },
        {
          heading: 'Partnership contact',
          paragraphs: [
            'Review copies, comparison listings, and affiliate requests: email support@hungerhacks.org with your site URL, audience, and planned anchor text. We do not pay for paid link schemes or PBN placements.',
            'If you publish a hands-on review, mention /reviews/ so buyers can find your write-up when we syndicate quotes.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy — Data, Cookies & Checkout',
      description:
        'Privacy policy for hungerhacks.org: how we handle cookies, analytics, Support tickets, checkout partners, data retention and your rights as a shopper.',
      sections: [
        {
          heading: 'Scope',
          paragraphs: [
            'This privacy policy covers hungerhacks.org—the marketing site, guides, and product pages. It does not govern third-party checkout, payment processing, or your buyer portal; those services have their own policies when you leave our domain.',
            'Last updated: October 2026. We may revise this page when our analytics or support tools change; material updates will be reflected in the date above.',
          ],
        },
        {
          heading: 'Information we collect',
          paragraphs: [
            'When Google Analytics is enabled, we may receive aggregated metrics such as pages viewed, referral source, device category, browser, and approximate geography. We use this to see which buy guides and product pages help shoppers—not to build individual advertising profiles on this site.',
            'If you open a live support ticket, we see what you send there: Support username, message text, attachments you choose to upload, and any order ID or email you provide for billing lookup.',
            'We do not ask for your Hunger account password on hungerhacks.org. We do not store payment card numbers, CVV codes, or full billing addresses on this domain.',
          ],
        },
        {
          heading: 'Information we do not sell',
          paragraphs: [
            'We do not sell your personal information to data brokers. Secure checkout links on our partner site may use their own tracking when you complete a purchase on their domain—that processing is governed by the checkout provider’s policy, not this page.',
          ],
        },
        {
          heading: 'How we use data',
          paragraphs: [
            'Analytics inform content updates: which FAQ topics need expansion, which product pages get the most pre-purchase traffic, and whether mobile readers can load guides quickly.',
            'Support data is used only to troubleshoot loader issues, utility setup, or order access. Staff may reference your ticket history if you follow up on the same order ID.',
          ],
        },
        {
          heading: 'Cookies and local storage',
          paragraphs: [
            'Analytics cookies (when enabled) measure traffic volume. You can block or delete cookies in your browser; the site remains readable without them.',
            'We store theme preference (light or dark) in local storage so your choice persists between visits. That value stays on your device unless you clear site data.',
            'We do not use advertising cookies on hungerhacks.org for retargeting across unrelated websites.',
          ],
        },
        {
          heading: 'Checkout and delivery partners',
          paragraphs: [
            'Clicking Get access opens our secure partner checkout in the same browser tab to pay and receive portal credentials. Name, email, payment method, and fraud-prevention signals are handled by that provider.',
            'We may receive confirmation that a purchase completed (for example order ID and product tier) through support workflows you initiate—we do not host the payment form itself.',
          ],
        },
        {
          heading: 'Security',
          paragraphs: [
            'hungerhacks.org is served over HTTPS. Do not send payment details or portal passwords through Support tickets; use the official checkout and portal only.',
          ],
        },
        {
          heading: 'Data retention',
          paragraphs: [
            'Analytics retention follows the configuration in Google Analytics when the service is active. Support ticket content is kept as long as needed to resolve the issue and for reasonable follow-up on the same order.',
            'You may ask us to delete support messages that are no longer needed after a case is closed, subject to legal or fraud-prevention holds.',
          ],
        },
        {
          heading: 'Your choices and rights',
          paragraphs: [
            'You can opt out of analytics cookies via browser settings or extensions. For portal or billing data held by the checkout provider, contact that provider using the links in your order email.',
            'For privacy questions about hungerhacks.org or Support tickets, open a ticket from the Support page. For purchase disputes, see the Terms of Sale.',
          ],
        },
        {
          heading: 'Children',
          paragraphs: [
            'hungerhacks.org is not directed at children under 13, and we do not knowingly collect personal information from children. Hunger is rated for mature audiences; purchasers must comply with Hunger account and local age rules.',
          ],
        },
      ],
    },
    terms: {
      title: 'Hunger Hacks Terms of Sale',
      description:
        'Rules for purchasing Hunger hack licenses on hungerhacks.org—delivery, personal use, refunds, ban risk and acceptable product use.',
      sections: [
        {
          heading: 'Agreement',
          paragraphs: [
            'Last updated: September 2026. By using hungerhacks.org or completing checkout for any product listed here, you agree to these Terms & Conditions and our Privacy Policy.',
          ],
        },
        {
          heading: 'What you purchase',
          paragraphs: [
            'We sell access to Hunger combat packages and utility tools (HWID Spoofer, UGC, Loadout preview / Unlock All) delivered through a portal and loader for the Hunger on Windows.',
            'Feature lists on each product page describe what is included at the time of purchase. Modules can change when Hunger or anti-cheat updates.',
          ],
        },
        {
          heading: 'Checkout and delivery',
          paragraphs: [
            'Payment and license delivery run on external checkout pages. hungerhacks.org does not process or store payment card numbers.',
            'After purchase, use the portal linked from your order flow to download the current loader and setup guide before launching Hunger.',
          ],
        },
        {
          heading: 'License use',
          paragraphs: [
            'Licenses are for your personal use only. Do not share loader files, portal logins, or license keys. HWID and device limits depend on your access plan and are enforced in the portal.',
          ],
        },
        {
          heading: 'Refunds and purchases',
          paragraphs: [
            'All sales are final once checkout completes. We do not refund change-of-mind purchases, account bans, anti-cheat or account restrictions, or issues caused by ignoring setup guides or running modules while the status banner shows offline.',
            'If the product does not work as described on a supported setup—Hunger on Windows 10/11, current loader from the portal, and the live status banner showing online when you started—open a ticket on our Support. Include your order ID, Windows version, Hunger build, and screenshots or exact error text from the loader.',
            'We may, at our discretion, offer a fix, replacement access, or partial/full refund when we confirm a fault on our side. We are not obligated to approve every request.',
          ],
        },
        {
          heading: 'Availability and risk',
          paragraphs: [
            'Third-party tools for Hunger can conflict with game updates and anti-cheat patches. Matchmaking enforcement may take action against accounts. You use this software at your own risk, including possible bans.',
            'Check the homepage status banner before every session. Do not join servers while modules are offline or misaligned after a patch.',
          ],
        },
        {
          heading: 'Changes',
          paragraphs: [
            'We may update these terms. The “Last updated” date at the top will change when we do. Continued use of the site after changes means you accept the revised terms.',
          ],
        },
        {
          heading: 'Support',
          paragraphs: [
            'For terms, billing, or loader questions, join our Support and open a ticket via the Support page. See also our Privacy Policy for how we handle site data.',
          ],
        },
      ],
    },
    support: {
      title: 'Hunger Hacks live support',
      description:
        'Get live support for Hunger loader errors, HWID Spoofer setup and checkout questions at hungerhacks.org.',
      sections: [
        {
          heading: 'Before you open a ticket',
          paragraphs: [
            'Check the live status banner on the homepage and in the status channel—especially after a Hunger update or Security patch. If status is offline, wait for the new build instead of forcing an old loader.',
            'Download the loader only from your buyer portal (linked in your order email). Do not run files from DMs, YouTube links, or forum attachments.',
            'Have your checkout order ID, Windows version (10 or 11), Hunger build, and a screenshot of the exact error ready. Redact unrelated personal info from screenshots when possible.',
          ],
        },
        {
          heading: 'Loader and in-game issues',
          paragraphs: [
            'Start the loader before Hunger, use the setup guide tier for your purchase, and test on a private or low-pop server with conservative ESP ranges and aim smoothing.',
            'If Easy Anti-Cheat (EAC) shows “failed to initialize,” read the Security errors guide on the blog first—many cases are driver or overlay conflicts, not a ban. Include whether the issue started right after a patch.',
            'For script or ESP tuning, say which loadout and server type (live matches, objective playlists and public servers) you use. Staff can suggest portal presets; they cannot guarantee ban immunity.',
          ],
        },
        {
          heading: 'HWID Spoofer and utilities',
          paragraphs: [
            'HWID tickets: note whether you are on a fresh Hunger account, if anti-cheat flagged hardware, and whether you ran the compatibility scan from the spoofer guide. Follow cleanup steps before relaunching Hunger.',
            'UGC tickets: describe ban type (Hunger account, Easy Anti-Cheat (EAC), public server restrictions) and what appeal steps you already tried. UGC tools organize cases—they do not automatically remove bans.',
            'Loadout preview tickets: confirm you purchased the utility or Pro that includes it, and whether the issue is preview-only (client-side) versus a loader error.',
          ],
        },
        {
          heading: 'Checkout and portal access',
          paragraphs: [
            'If payment succeeded but portal access is missing, wait a few minutes and check spam for the order email. Open a ticket with the order ID and the email used at checkout—do not share card numbers in Support.',
            'Wrong tier purchased? Ask in a ticket before rebuying; staff may advise upgrade paths through the portal when available.',
            'Refund requests must match the criteria in our Terms of Sale (fault on our side on a supported setup with status online). Change-of-mind or ban-related refunds are not offered.',
          ],
        },
        {
          heading: 'Buying help (pre-purchase)',
          paragraphs: [
            'Compare combat access and utility options on the products hub, read feature comparison and the features guide, or search the FAQ for tier and ban-risk questions. Reviews on /reviews/ are grouped by product for ESP, Pro, spoofer, and UGC feedback.',
            'Utility shoppers: use the utilities comparison table for HWID Spoofer vs UGC vs Loadout preview, then open the product page for screenshots and requirements before Get access.',
          ],
        },
        {
          heading: 'What to expect from support',
          paragraphs: [
            'Tickets are answered in Support when staff are online—peak times follow EU and US evenings. One ticket per issue keeps threads clear; bump only after 24 hours with new logs if nothing changed.',
            'We do not provide ban guarantees, server unbans, or instructions to evade Hunger rules. We help with loader delivery, setup, and product behavior described on hungerhacks.org.',
          ],
        },
      ],
    },
  },
  ui: {
    skipLink: 'Skip to main content',
    browseCheats: 'Get access',
    browseCheatsMobile: 'Get access',
    homeAria: 'Hunger Hacks home',
    checkoutAria: 'Get access to Hunger Hacks',
    discordAria: 'Join Hunger Hacks community',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    themeLight: 'Switch to light mode',
    themeDark: 'Switch to dark mode',
  },
};
