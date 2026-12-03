import type { BlogBlock } from './types';

/**
 * Reader-first blurbs after each post’s opening paragraph.
 */
export const humanSeoSectionsBySlug: Record<string, BlogBlock[]> = {
  'cheat-codes': [
    { type: 'h2', text: 'What people actually mean by “cheat codes”' },
    {
      type: 'p',
      text: 'Search mixes up Hunger practice range tricks, old promo codes, and paid PC tools. Console strings do not carry into live matchmaking. For real servers you need the portal loader and a tier with ESP. Check [products](/products/hunger-hacks/) and [status](/status/) first.',
    },
  ],
  'console-tips': [
    { type: 'h2', text: 'Practice lobbies vs real matchmaking' },
    {
      type: 'p',
      text: 'Hunger practice range helps your aim. It does not teach third parties or ticket timing reads. When pub players start feeling blind, they usually pick Lite. When they lose every 1v2, they look at Pro. Try a quiet pub match before you throw time on public servers.',
    },
  ],
  'use-codes': [
    { type: 'h2', text: 'After checkout, do this once' },
    {
      type: 'p',
      text: 'Log into the portal, grab the newest loader, load the boring conservative preset, test in Hunger practice range, then peek at the green [status banner](/status/). Turn off RGB apps and extra capture tools for the first launch. Add one module back at a time if EAC acts up.',
    },
  ],
  'console-cmds': [
    { type: 'h2', text: 'Debug commands are not public server wallhacks' },
    {
      type: 'p',
      text: 'Host tools only work when you control the lobby. They will not show enemy hungers in public invasion. For live PC play, plan on Lite or Pro and updates from your portal after each patch.',
    },
  ],
  'lite-vs-pro': [
    { type: 'h2', text: 'A quick tier pick' },
    {
      type: 'p',
      text: 'Get Lite if you die to teams you never heard. Get Pro if your aim is fine but you lose trades you should win. Plenty of duos stay on Lite to keep things simple. You can upgrade later without buying ESP twice.',
    },
  ],
  script: [
    { type: 'h2', text: 'Aim settings that do not scream bot' },
    {
      type: 'p',
      text: 'Small FOV, high smoothing, chest bone first. Maxed sliders show up fast on M4 bursts. Save a public server preset and only tighten after a few custom or training layers.',
    },
    {
      type: 'p',
      text: 'Triggerbot is optional. It shoots when your crosshair touches a hitbox. Most folks leave it off at first. If you use it, add delay and test in Hunger practice range before public server endgames.',
    },
  ],
  esp: [
    { type: 'h2', text: 'Map hack, box ESP, and health bars' },
    {
      type: 'p',
      text: 'Map hack here means Lite player ESP plus 2D radar. Boxes and skeletons cover angles; health bars tell you when to push. Weapon tags tie to the loot ESP guide.',
    },
    { type: 'h2', text: 'ESP that does not drown your screen' },
    {
      type: 'p',
      text: 'Run distance, health, and one loot filter you care about. Skip painting every supply crate. Match your overlay to what you actually call out to your duo.',
    },
    {
      type: 'p',
      text: 'Lots of people google “radar hack” and mean the 2D top-down map on Lite. Drop the radar next to your minimap, cap range around 200m, and tweak from there.',
    },
  ],
  fov: [
    { type: 'h2', text: 'A little extra FOV goes a long way' },
    {
      type: 'p',
      text: 'A small bump helps on Hunger maps cliffs. Go too wide and your stream VOD looks wrong. Set it once in Hunger practice range and stop fiddling.',
    },
  ],
  skins: [
    { type: 'h2', text: 'Skins without buying combat tiers' },
    {
      type: 'p',
      text: 'Loadout preview is preview on your screen only. Hunger still sees your real inventory. Good for browsing before you spend metals. Separate checkout from Lite and Pro.',
    },
  ],
  'security-patch': [
    { type: 'h2', text: 'Hunger client, EAC, and undetected ads' },
    {
      type: 'p',
      text: 'Patch searches spike for Hunger anticheat updates and undetected hunger hacks. We only post status. If a build is yellow, wait. Undetected is marketing, not a warranty.',
    },
    { type: 'h2', text: 'Patch day routine' },
    {
      type: 'p',
      text: 'Hunger or EAC update? Assume yesterday’s build is dead. Hit [status](/status/), wait for green, download fresh, Hunger practice range test, pub game, then public servers. Skipping that is how support tickets start.',
    },
  ],
  hwid: [
    { type: 'h2', text: 'Hardware ban vs account ban' },
    {
      type: 'p',
      text: 'New account works on laptop but not desktop? That smells like hardware flag. Follow the spoofer checklist step by step. Pair with [UGC](/products/hunger-hacks/ugc/) if you are appealing too.',
    },
  ],
  'buy-guide': [
    { type: 'h2', text: 'Buy without sketchy links' },
    {
      type: 'p',
      text: 'One site, [reviews](/reviews/) if you want, Lite vs Pro on the [hub](/products/hunger-hacks/), pay through checkout, download only from the portal. Real shops post status when patches drop.',
    },
  ],
  bones: [
    { type: 'h2', text: 'Head vs chest on your mains' },
    {
      type: 'p',
      text: 'Head shots for HAT tags; chest for M4 sprays. Pro lets you save per role. Do that instead of one global rage preset.',
    },
  ],
  'security-error': [
    { type: 'h2', text: 'EAC errors are not always bans' },
    {
      type: 'p',
      text: '“Failed to initialize” is often a busted install or antivirus blocking stuff. Fix EAC and Hunger first. Save HWID tools for when every login fails on the same PC.',
    },
  ],
  external: [
    { type: 'h2', text: 'Why we use an external loader' },
    {
      type: 'p',
      text: 'External means overlays without injecting into the game exe. Updates hit your portal. Internal DLL stuff tends to break faster on patch day. Know which model you are buying.',
    },
  ],
  'stream-proof': [
    { type: 'h2', text: 'Test before you stream' },
    {
      type: 'p',
      text: 'Record 30 seconds in OBS, watch it back, fix capture if boxes show. Stream-proof helps but you still check. Dual PC setups behave different from single PC.',
    },
  ],
  'hunger-esp-explained': [
    { type: 'h2', text: 'Player ESP in plain words' },
    {
      type: 'p',
      text: 'Boxes show angles. Distance stops you chasing ghosts. Health tells you when to push. Start dim on pubs; neon skeletons are for clips, not long sessions.',
    },
  ],
  'hunger-loot-esp': [
    { type: 'h2', text: 'Weapon ESP and ammo crate reads' },
    {
      type: 'p',
      text: 'Weapon ESP filters ground guns and attachments. ammo crate ESP previews a box before you pop it in the open. Same Lite filters as objective and supply crate tags.',
    },
    { type: 'h2', text: 'Loot filters that help' },
    {
      type: 'p',
      text: 'Keep meds, rifles you run, and the attachments you care about. Mute the rest. Ticket timers matter more than loot spam in late game.',
    },
  ],
  'hunger-modes-guide': [
    { type: 'h2', text: 'Different modes, different presets' },
    {
      type: 'p',
      text: 'Pubs want wider info because flanking hungers show up often. Public servers want a lighter overlay. Copy your invasion preset for limited events and trim the junk.',
    },
  ],
  'ban-risk-official': [
    { type: 'h2', text: 'Straight talk on bans' },
    {
      type: 'p',
      text: 'EAC, reports, and manual review all happen. Nobody can promise safety. Low settings, fresh builds, and staying off when status is red is the boring stuff that actually helps.',
    },
  ],
  'compare-hunger-hacks': [
    { type: 'h2', text: 'Best cheats 2026 and real prices' },
    {
      type: 'p',
      text: 'Best hunger cheats 2026 means modules you can verify on our hub, not a random YouTube tier list. Hack price shows on product cards before checkout.',
    },
    { type: 'h2', text: 'How to compare shops' },
    {
      type: 'p',
      text: 'Look at module lists, how they handle patches, and whether support answers tickets. A random “full unlock” Discord link is not the same as Lite with a real portal.',
    },
    {
      type: 'p',
      text: 'Cloud DMA is a different path from Lite/Pro. Most public server players start with combat tiers and check status like a habit.',
    },
    { type: 'h2', text: 'Feature names that overlap in SERPs' },
    {
      type: 'p',
      text: 'Before you pay for Pro because you only wanted boxes on screen, read the [aimbot vs ESP vs wallhack FAQ](/faq/)—it maps search jargon to Lite and Pro modules.',
    },
  ],
  'script-limits': [
    { type: 'h2', text: 'Do not crank everything' },
    {
      type: 'p',
      text: 'Huge FOV and zero smoothing look wrong on killcams. Write down your hotkeys so you do not toggle the wrong thing mid fight. Hunger practice range beats guessing.',
    },
  ],
  'hunger-hacks-features': [
    { type: 'h2', text: 'Cheat list at a glance' },
    {
      type: 'p',
      text: 'Lite for seeing, Pro for fighting, utilities for bans or skins, DMA if you already know you need hardware help. Read setup and ban posts before you pay.',
    },
    { type: 'h2', text: 'What each module is for in a real match' },
    {
      type: 'p',
      text: 'Lite is mostly seeing: players, ticket timers, radar, mob and chest callouts. Pro adds fight help: humanized aim, recoil help, triggerbot if you enable it. HWID, UGC, and skins are separate checkouts. A spoofer does not undo a normal account ban.',
    },
    { type: 'h2', text: 'Aimbot vs ESP vs wallhack' },
    {
      type: 'p',
      text: 'Those terms get thrown together in search results. Our [FAQ on aimbot, ESP, and wallhack](/faq/) spells out what Lite shows on screen versus what Pro can move or click for you.',
    },
  ],
};

export function injectHumanSeoSections(slug: string, body: BlogBlock[]): BlogBlock[] {
  const extra = humanSeoSectionsBySlug[slug];
  if (!extra?.length) return body;
  const firstP = body.findIndex((b) => b.type === 'p');
  const at = firstP >= 0 ? firstP + 1 : 0;
  return [...body.slice(0, at), ...extra, ...body.slice(at)];
}