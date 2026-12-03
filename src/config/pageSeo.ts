/**
 * Unique titles/descriptions per route (Hunger–focused, no duplicate SERP copy).
 * Titles ~50–60 chars; descriptions ≤150 chars.
 */

import { BLOG_PAGE_SEO } from './pageSeoBlog';
import { FORUM_PAGE_SEO } from './forumSeo';
import { HOME_HERO_H1 } from './homeCopy';
import type { PageSeoEntry } from './pageSeoTypes';

export type { PageSeoEntry } from './pageSeoTypes';

export const CORE_PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Hunger Hacks 2026 | ESP, Loot, Aim & Radar',
    description:
      'Hunger Hacks: Lite ESP and Pro aim on PC. Compare tiers, read status after patches, and checkout on hungerhacks.org with full product pages.',
    h1: HOME_HERO_H1,
  },
  '/products/hunger-hacks/': {
    title: 'Buy Hunger Cheats | Lite, Pro & DMA',
    description:
      'Buy Hunger cheats: Lite ESP (mobs, chests, loot filters) and Pro aim. Compare tiers, read undetected status, then checkout.',
    h1: 'Buy Hunger Cheats: Compare Lite ESP vs Pro Aimbot',
  },
  '/products/hunger-hacks/lite/': {
    title: 'Hunger Lite | Zombie, Chest & Loot ESP',
    description:
      'Mob and zombie ESP, chest and armor crates, loot filters, extraction markers, and 2D radar. Awareness tier—check status first.',
    h1: 'Hunger Lite: Zombie ESP, Chest ESP & Loot Filters',
  },
  '/products/hunger-hacks/pro/': {
    title: 'Hunger Pro | Humanized Aim & Full ESP',
    description:
      'Lite plus humanized aimbot, prediction aim, triggerbot, and recoil profiles. Pair with undetected status after EAC patches.',
    h1: 'Hunger Pro: Humanized Aimbot, Prediction & Triggerbot',
  },
  '/products/hunger-hacks/hwid-spoofer/': {
    title: 'Hunger HWID Spoofer | EAC Hardware Ban',
    description:
      'When new Hunger accounts fail only on one PC, hardware may be flagged. Portal checklist for Windows 10 and 11. Not for account-only bans.',
    h1: 'Hunger HWID Spoofer for EAC Hardware Bans',
  },
  '/products/hunger-hacks/ugc/': {
    title: 'Hunger UGC | Ban Appeal Workspace',
    description:
      'Organize EAC or platform appeals with templates and case notes. UGC helps you file evidence. It does not guarantee a lift.',
    h1: 'Hunger UGC Ban Appeal Tool (EAC Recovery Help)',
  },
  '/products/hunger-hacks/unlock-all/': {
    title: 'Hunger Skin Preview | Local Loadouts',
    description:
      'Preview weapon skins and emotes on your screen only. Teammates still see real inventory. Cosmetic utility checkout, not combat tiers.',
    h1: 'Hunger Skin Changer: Local Loadout & Camo Preview',
  },
  '/products/hunger-hacks/cloud-dma/': {
    title: 'Hunger DMA vs External Loader | Cloud',
    description:
      'DMA card path with portal onboarding vs our external Lite/Pro loader. Second-PC radar setup—do not confuse with weak web-radar ads.',
    h1: 'Hunger DMA vs External: Cloud Card & Second-PC Radar',
  },
  '/products/hunger-hacks/utilities/': {
    title: 'Hunger Utilities | HWID, UGC, Skins',
    description:
      'Side-by-side HWID spoofer, UGC appeals, skin preview, and Cloud DMA. Pick the utility that matches your ban type or cosmetic goal.',
    h1: 'Hunger Cheat Utilities: HWID, UGC & Skin Changer',
  },
  '/blog/': {
    title: 'Hunger Hack Guides | Loader & EAC',
    description:
      'Setup walkthroughs, Lite vs Pro picks, patch-day checklists, and aim tuning for Hunger on PC. Written for buyers after checkout.',
    h1: 'Hunger Hack Guides: Loader Setup, ESP & Aimbot (2026)',
  },
  '/forum/': {
    title: 'Hunger Hacks Forum | Loader & ESP Help',
    description:
      'Buyer threads on delivery, Windows setup, patch status, HWID swaps and tickets. Q&A board—separate from long-form blog guides.',
    h1: 'Hunger Cheats Forum: ESP, Aimbot & Loader Tips',
  },
  '/reviews/': {
    title: 'Hunger Hacks Reviews | Lite & Pro Buyers',
    description:
      'Real ratings for Lite, Pro, HWID spoofer, UGC, and skin tools. See how buyers handle setup and downtime before you pay.',
    h1: 'Hunger Hacks Reviews: Lite, Pro & Utility Ratings',
  },
  '/faq/': {
    title: 'Hunger Cheats FAQ | Bans & Tiers',
    description:
      'EAC risk, loader order, Lite vs Pro, HWID tools, and what unlocks in the portal after checkout. Read this before you buy.',
    h1: 'Hunger Cheats FAQ: EAC Bans, Loader & Lite vs Pro',
  },
  '/terms/': {
    title: 'Hunger Hacks Terms of Sale',
    description:
      'License rules, refunds, personal-use limits, and ban-risk notes for purchases on hungerhacks.org. Read before you complete checkout.',
    h1: 'Terms of Sale — Hunger Cheat Licenses',
  },
  '/about/': {
    title: 'About Hunger Hacks | hungerhacks.org',
    description:
      'What hungerhacks.org sells, how we publish loader status after Hunger patches, and where to get help once your portal opens.',
    h1: 'About hungerhacks.org: Hunger Hacks & Live ESP Status',
  },
  '/brand/': {
    title: 'Hunger Hacks Brand Kit | Logos',
    description:
      'Download logos, canonical URLs, and citation rules for reviews and partners linking to hungerhacks.org pillar guides.',
    h1: 'Brand Kit — Link to hungerhacks.org',
  },
  '/support/': {
    title: 'Hunger Hack Support | Loader Help',
    description:
      'Open a ticket with order ID, Windows build, and EAC screenshots. Links to status, setup guides, and tier comparison pages.',
    h1: 'Hunger Hack Support: Loader & EAC Setup Help',
  },
  '/status/': {
    title: 'Hunger Cheat Status 2026 | Build Online',
    description:
      'Live Lite, Pro, and utility build status after Hunger and EAC patches. Online means we published a build—not ban immunity. Wait if red.',
    h1: 'Hunger Cheat Status: Is Your Tier Online Today?',
  },
  '/privacy/': {
    title: 'Privacy Policy | hungerhacks.org',
    description:
      'Cookies, analytics, support tickets, and checkout partner handling on hungerhacks.org. What we store and what we never ask for.',
    h1: 'Privacy Policy — Data on hungerhacks.org',
  },
  '/404/': {
    title: 'Page Not Found | Hunger Hacks',
    description:
      'That hungerhacks.org link is missing. Head home, check live status, or open support for loader and ESP help.',
    h1: 'Page Not Found: Back to Hunger Hacks',
  },
  '/go/hunger/': {
    title: 'Checkout Hunger Lite or Pro',
    description:
      'Continue to secure partner checkout for Hunger combat tiers. Payment unlocks the buyer portal, loader, and setup guide on PC.',
    h1: 'Checkout — Hunger Lite & Pro Access',
  },
  '/go/skin-changer/': {
    title: 'Checkout Hunger Skin Preview',
    description:
      'Pay for the Loadout preview utility. Local cosmetics only. Portal access starts after the partner confirms payment.',
    h1: 'Checkout — Hunger Loadout preview',
  },
  '/go/hwid-spoofer/': {
    title: 'Checkout Hunger HWID Spoofer',
    description:
      'Hardware-ban utility checkout. Use only when fresh accounts fail on one machine. Portal walkthrough ships after payment.',
    h1: 'Checkout — Hunger HWID Spoofer',
  },
  '/go/ugc/': {
    title: 'Checkout Hunger UGC Tool',
    description:
      'UGC appeal workspace checkout. Templates arrive in the portal; outcomes still depend on EAC and platform review.',
    h1: 'Checkout — Hunger UGC Tool',
  },
  '/go/cloud-dma/': {
    title: 'Checkout Hunger Cloud DMA',
    description:
      'Cloud DMA onboarding checkout, separate from Lite and Pro. The compatibility scan begins in the portal after payment.',
    h1: 'Checkout — Hunger Cloud DMA',
  },
};

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  ...CORE_PAGE_SEO,
  ...BLOG_PAGE_SEO,
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  const path = normalizeSeoPath(pathname);
  return PAGE_SEO[path] ?? FORUM_PAGE_SEO[path];
}

/** Primary on-page H1 aligned with route SEO (single source of truth). */
export function getPageH1(pathname: string, fallback: string): string {
  return getPageSeoEntry(pathname)?.h1 ?? fallback;
}