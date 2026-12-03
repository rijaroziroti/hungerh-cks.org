import type { PageSeoEntry } from './pageSeoTypes';

/** Hand-written forum thread SEO. Titles ≤60 chars; descriptions ≤150 chars. */
export const FORUM_THREAD_SEO: Record<string, PageSeoEntry> = {
  '/forum/admin-official/': {
    title: 'Hunger Hacks on Live Servers | Forum',
    description:
      'Matchmaking needs the external loader, not console codes. Test ESP in the practice range when hungerhacks.org status is green.',
    h1: 'Do Hunger Hacks Work on Live Servers After Loader Setup?',
  },
  '/forum/after-patch/': {
    title: 'What to Check After Hunger Patch | Forum',
    description:
      'Post-patch routine: status banner, fresh loader, practice-range alignment check, then a quiet public server before you grind.',
    h1: 'Hunger Patch Day ESP & Loader Checklist',
  },
  '/forum/aim-smooth/': {
    title: 'Hunger Aimbot Smoothing Guide | Forum',
    description:
      'How smoothing and FOV circles change Pro aim assist. Keep aim readable on live servers instead of snapping every fight.',
    h1: 'How Does Aimbot Smoothing Change Hunger Pro Aim Assist?',
  },
  '/forum/aim-smoothing-start/': {
    title: 'Starter Hunger Aimbot Smoothing | Forum',
    description:
      'Try high smoothing, tight FOV, and one rifle in the practice range before you copy settings to a full public match.',
    h1: 'Hunger Aimbot Smoothing for Soft Aim',
  },
  '/forum/hunger-account-security/': {
    title: 'Keep Your Hunger Account Secure | Forum',
    description:
      'Skip leaked loaders and shared portal passwords. Basic account hygiene for Hunger players using third-party tools on PC.',
    h1: 'How Do You Keep Your Hunger Account Secure?',
  },
  '/forum/hunger-minimal-overlay/': {
    title: 'Minimal Hunger ESP Quick Play | Forum',
    description:
      'Player ESP only, radar off for short ranked sessions. Lighter overlay when you still trust footstep audio in fast queues.',
    h1: 'Minimal Hunger ESP: Radar Off, Audio Up',
  },
  '/forum/hunger-radar-tip/': {
    title: 'Hunger Radar Settings for Pubs | Forum',
    description:
      'Smaller minimap dots and slower refresh on busy public servers. Pair 2D radar with audio instead of maxing ESP noise.',
    h1: 'Hunger Radar Hack: 2D Minimap ESP Settings',
  },
  '/forum/hunger-tool-features-discussion/': {
    title: 'Compare Hunger Hack Features | Forum',
    description:
      'What buyers compare first: module list, update cadence, support replies, and loader compatibility after Hunger patches.',
    h1: 'Compare Hunger Hacks: ESP, Aimbot & Loader',
  },
  '/forum/hunger-update-tool-compatibility/': {
    title: 'Hunger Patch Breaks Hacks? | Forum',
    description:
      'Game and EAC updates can yellow status for hours. Wait for portal notes and a green banner before you queue with ESP.',
    h1: 'Do Hunger Game Updates Break ESP & Aimbot Hacks?',
  },
  '/forum/audio-vs-esp/': {
    title: 'Hunger ESP vs Game Audio | Forum',
    description:
      'Turning game audio down for radar-only play usually backfires. Most players keep sound up and trim ESP instead.',
    h1: 'Hunger ESP Without Audio: Bad Idea?',
  },
  '/forum/backup-before-update/': {
    title: 'Back Up Hunger Presets Before Updates | Forum',
    description:
      'Export portal JSON before Windows or Hunger patches wipe custom ESP and aim profiles. Takes two minutes, saves rework.',
    h1: 'Back Up Hunger Hack Presets Before Windows Updates',
  },
  '/forum/beginner-mistakes/': {
    title: 'Biggest Hunger Beginner Mistakes | Forum',
    description:
      'New players stack every ESP toggle before they know routes. Community advice on learning the game before you add overlays.',
    h1: 'What Are the Biggest Hunger Beginner Mistakes?',
  },
  '/forum/best-hunger-maps-for-beginners/': {
    title: 'Best Hunger Maps for New Players | Forum',
    description:
      'Which Hunger maps teach spacing and rotations first? Map picks from players who bought ESP after learning basics.',
    h1: 'Best Hunger Maps for Beginners?',
  },
  '/forum/budget-weapons/': {
    title: 'Budget Hunger Loadouts on Pubs | Forum',
    description:
      'Cheap kits that still win fights on public servers. Loadout talk for players pairing ESP awareness with smart economy.',
    h1: 'What\'s Your Favorite Budget Loadout in Hunger?',
  },
  '/forum/camo-local-only/': {
    title: 'Hunger Loadout Preview Visible? | Forum',
    description:
      'Loadout preview skins are client-side only. Teammates still see your real inventory. Know limits before you clip cosmetics.',
    h1: 'Do Friends See Your Hunger Loadout preview Preview?',
  },
  '/forum/cave-night-colors/': {
    title: 'Hunger ESP Colors Dark Maps | Forum',
    description:
      'Soft cyan boxes and amber loot pings for low-light maps. Readable ESP without blowing out contrast on night fights.',
    h1: 'Hunger ESP Color Palette for Dark Maps',
  },
  '/forum/cave-preset/': {
    title: 'Objective vs Pub Hunger ESP Presets',
    description:
      'Save separate presets for objective playlists and public servers. Tighter boxes in short modes, wider radar for long games.',
    h1: 'Separate Hunger ESP Presets for Objective vs Public Queues?',
  },
  '/forum/chargeback-warning/': {
    title: 'Hunger Portal Locked After Chargeback | Forum',
    description:
      'A payment dispute can lock the buyer portal. Email support with order proof before your bank files a chargeback.',
    h1: 'Hunger Portal Locked After Chargeback',
  },
  '/forum/choose-tier/': {
    title: 'Pick Hunger Lite or Pro Tier | Forum',
    description:
      'ESP-only Lite or Pro with aim tools? Match modules to the queues you play, then compare features on hungerhacks.org.',
    h1: 'How Do I Choose the Right Hunger Hack Access Level?',
  },
  '/forum/cloud-dma-question/': {
    title: 'Hunger Cloud DMA vs Loader | Forum',
    description:
      'Cloud DMA is a hardware onboarding path. It does not replace Lite ESP or Pro aim. Read both product pages before checkout.',
    h1: 'Hunger Cloud DMA vs Lite/Pro Loader',
  },
  '/forum/discord-ticket-speed/': {
    title: 'Faster Hunger Support Tickets | Forum',
    description:
      'Send order email, Windows build, and exact loader errors. That trio gets faster replies from hungerhacks.org support.',
    h1: 'What Gets Hunger Loader Support Tickets Answered Faster?',
  },
  '/forum/dual-monitor-overlay/': {
    title: 'Hunger ESP Offset Dual Monitors | Forum',
    description:
      'Misaligned boxes after Windows scaling or wrong GPU output? Dual-monitor fixes from players running external overlays.',
    h1: 'Fix Hunger ESP Offset on Dual Monitors',
  },
  '/forum/duo-comms-overlay/': {
    title: 'Hunger Callouts vs Radar Colors | Forum',
    description:
      'Match north and south callouts to radar color keys so duo comms line up with your minimap ESP layout.',
    h1: 'Do Your Hunger Callouts Match Your Overlay?',
  },
  '/forum/esp-include/': {
    title: 'Hunger Player ESP Modules | Forum',
    description:
      'Boxes, spawn callouts, radar, and distance labels on Lite. What combat checkout unlocks before your first live queue.',
    h1: 'Hunger Player ESP: Boxes, Radar & Loot Modules',
  },
  '/forum/esp-radar-basics/': {
    title: 'Hunger ESP and Radar Basics | Forum',
    description:
      'On-screen wallhack vs 2D radar, general EAC risk, and what first-time buyers read before installing the loader.',
    h1: 'What Should Players Know About Hunger ESP and Radar?',
  },
  '/forum/esp-setup/': {
    title: 'First Hunger ESP Overlay Setup | Forum',
    description:
      'Enable ESP, test in the practice range, tune colors and distance one slider at a time. Starter layout before live queues.',
    h1: 'First-Time Hunger ESP & Wallhack Setup',
  },
  '/forum/esp-vs-radar/': {
    title: 'Hunger ESP vs Radar Overlay | Forum',
    description:
      'World boxes vs minimap dots in objective playlists. What each shows, risks with third-party tools, and daily preferences.',
    h1: 'Hunger Wallhack vs Radar: What Players Use',
  },
  '/forum/ext-loader/': {
    title: 'Hunger External Loader Explained | Forum',
    description:
      'External loader runs outside Hunger with overlay ESP and aim tools. Portal updates vs risky internal injectors.',
    h1: 'What Does an External Hunger Loader Mean?',
  },
  '/forum/f1-console/': {
    title: 'Install Hunger Loader After Checkout | Forum',
    description:
      'Download from the portal, run once as admin, sanity-check ESP in practice range, then join a live queue when status is green.',
    h1: 'How Do I Install the Hunger Loader After Checkout?',
  },
  '/forum/favorite-map/': {
    title: 'Favorite Hunger Map or Queue | Forum',
    description:
      'Live matches vs public vs Training: which playlists you main and how that shifts ESP presets before you buy a tier.',
    h1: 'Which Hunger Map or Queue Do You Enjoy Most?',
  },
  '/forum/fov-settings/': {
    title: 'Hunger FOV Hack on Public Servers | Forum',
    description:
      'Widen FOV without wrecking aim feel. Public server players share comfortable values paired with player ESP on PC.',
    h1: 'Hunger FOV Hack Settings for Public Servers',
  },
  '/forum/fps-drop-long-session/': {
    title: 'Hunger FPS Dip Long Sessions | Forum',
    description:
      'Three-hour sessions stutter? Restart loader and game, kill verbose logging, and lower textures while overlays stay on.',
    h1: 'Hunger FPS Dips After Long Cheat Sessions',
  },
  '/forum/fps-drops-patch/': {
    title: 'Hunger FPS Drops After Patch | Forum',
    description:
      'Stutter after Hunger updates with overlays on? Driver, in-game settings, and ESP load tips from Windows 10 and 11 users.',
    h1: 'Hunger FPS Drops After the Latest Patch?',
  },
  '/forum/hwid-check/': {
    title: 'Hunger HWID Ban Next Steps | Forum',
    description:
      'EAC hardware flag on one PC? Compare HWID spoofer vs a clean account before you spoof or start a UGC appeal.',
    h1: 'Hunger HWID Ban: Spoofer vs New Account',
  },
  '/forum/keybind-clash/': {
    title: 'Hunger Loader Menu Keybind Clash | Forum',
    description:
      'Remap the loader menu off crouch or lean keys so movement binds stay untouched during live server fights.',
    h1: 'Hunger Loader Menu Stole My Crouch Bind',
  },
  '/forum/lite-or-pro/': {
    title: 'Hunger Lite or Pro for Aim Assist | Forum',
    description:
      'Need wallhack only? Lite. Want aimbot and recoil? Pro. Quick tier split before checkout on hungerhacks.org.',
    h1: 'Hunger Lite or Pro for Aimbot on Public Servers?',
  },
  '/forum/lite-pro/': {
    title: 'Hunger Lite vs Pro Modules | Forum',
    description:
      'Lite is ESP and radar. Pro adds aimbot and recoil macros. Module comparison thread before you pay for combat access.',
    h1: 'Hunger Lite vs Pro: ESP vs Aimbot Modules',
  },
  '/forum/lite-upgrade-path/': {
    title: 'Upgrade Hunger Lite to Pro | Forum',
    description:
      'Mid-season Lite to Pro upgrade usually keeps configs, but retune new aim tabs after the portal switches your license.',
    h1: 'Upgrading Hunger Lite to Pro Mid-Season',
  },
  '/forum/mac-parallels-no/': {
    title: 'Hunger Hacks on Mac Parallels? | Forum',
    description:
      'Hunger ESP wants native Windows 10 or 11. Parallels VMs often fail EAC. Why buyers build a small Win box instead.',
    h1: 'Anyone Run Hunger Hacks on Mac via Parallels?',
  },
  '/forum/mission-loot-filters/': {
    title: 'Hunger Loot ESP Filters | Forum',
    description:
      'Filter supply and weapon pings instead of nuking all loot ESP. Keep player boxes, hide junk markers on public servers.',
    h1: 'Which Hunger Loot ESP Filters Do You Keep On?',
  },
  '/forum/objective-radar-timing/': {
    title: 'Hunger Radar Timing on Objectives | Forum',
    description:
      'Use radar distance ticks before you third-party objective fights. Countdown plus dots for safer rotation timing.',
    h1: 'Timing Hunger Rotations With Radar Distance',
  },
  '/forum/overlay-too-busy/': {
    title: 'Hunger ESP HUD Too Crowded | Forum',
    description:
      'Trim draw distance, team colors, and loot filters when the screen feels packed in busy public server lobbies.',
    h1: 'Crowded Hunger ESP Overlay: What to Turn Off',
  },
  '/forum/patch-day-status/': {
    title: 'Hunger Patch Day Status Flips | Forum',
    description:
      'Banner flickers green on patch day? Wait for the stable build note before you load ESP and queue public servers.',
    h1: 'Hunger Patch Day: Loader Status Kept Flipping',
  },
  '/forum/patch-wait-time/': {
    title: 'How Long to Wait After Hunger Patch | Forum',
    description:
      'Yellow status after big patches? Back up configs, skip pubs, and wait for a clear green note in the portal.',
    h1: 'How Long Do You Wait After a Big Hunger Patch?',
  },
  '/forum/pre-install/': {
    title: 'Before Installing Hunger Hacks | Forum',
    description:
      'Read the status banner, Windows notes, and setup guides before you install ESP or aim tools from the buyer portal.',
    h1: 'What to Review Before Installing Hunger Hacks?',
  },
  '/forum/recoil-drill/': {
    title: 'Test Hunger Recoil Profiles | Forum',
    description:
      'Practice recoil and aim profiles per role in the practice range before public servers. One weapon and one role at a time.',
    h1: 'Best Way to Test Hunger Recoil Control Profiles?',
  },
  '/forum/second-monitor-map/': {
    title: 'Hunger Map on Second Monitor | Forum',
    description:
      'Wiki or map on a tablet beside the game, ESP on the main display. Workflow tips, not a substitute for map knowledge.',
    h1: 'Hunger Map on Second Monitor With ESP',
  },
  '/forum/security-init/': {
    title: 'Hunger EAC Failed to Initialize | Forum',
    description:
      'EAC startup errors after patches: verify game files, repair Easy Anti-Cheat, reboot. Not always an instant hardware ban.',
    h1: 'Hunger EAC Failed to Initialize: First Steps',
  },
  '/forum/share-presets/': {
    title: 'Share Hunger ESP Presets Safely | Forum',
    description:
      'Export portal JSON configs, never passwords. Share Lite or Pro presets only with friends who own their own license.',
    h1: 'Share Hunger Hack Configs Safely',
  },
  '/forum/shared-family-pc/': {
    title: 'Family PC Separate Windows User | Forum',
    description:
      'Dedicated Windows user for Hunger loader and portal login on shared PCs. Keeps configs and downloads isolated.',
    h1: 'Family PC: Separate Windows User for Hunger',
  },
  '/forum/skin-info/': {
    title: 'Hunger Loadout Preview Limits | Forum',
    description:
      'Local skin previews only. Teammates see real kits. Read cosmetic limits before Unlock All or Loadout preview checkout.',
    h1: 'What Should I Know Before Buying Hunger Loadout preview?',
  },
  '/forum/smartscreen-loader/': {
    title: 'SmartScreen Blocked Hunger Loader | Forum',
    description:
      'First download flagged? Verify the portal file hash, allow once in SmartScreen, and ticket if the build still fails.',
    h1: 'SmartScreen Blocked the Hunger Loader on Download',
  },
  '/forum/spawn-overlay-timing/': {
    title: 'When to Enable Hunger Radar After Spawn',
    description:
      'Toggle full ESP after spawn, not on the deploy screen, to cut loading-screen clutter before live matches.',
    h1: 'When to Enable Hunger Radar ESP After Spawn?',
  },
  '/forum/strafe-safe/': {
    title: 'Practice Hunger Strafe With Aimbot | Forum',
    description:
      'Practice-range strafe drills with conservative Pro smoothing before you paste profiles into public servers.',
    h1: 'Practice Hunger Strafe Patterns Safely With Pro',
  },
  '/forum/strafe-server/': {
    title: 'Learn Hunger Strafe on Private Server | Forum',
    description:
      'Use practice range or a private lobby to drill recoil before live Hunger matchmaking. Same loadout each session.',
    h1: 'Learn Hunger Strafe Control on a Private Server',
  },
  '/forum/stream-check/': {
    title: 'Stream-Proof Hunger ESP in OBS | Forum',
    description:
      'Record OBS or Game Bar tests so ESP stays off VODs. Stream-proof checklist for Lite and Pro before you go live.',
    h1: 'How Do I Test Stream-Proof Hunger ESP in OBS?',
  },
  '/forum/thermal-map-colors/': {
    title: 'Busy Hunger Fights ESP Colors | Forum',
    description:
      'Thin outlines beat thick boxes when lobbies get crowded. Distance text near crosshair helps in endgame fights.',
    h1: 'Hunger ESP Colors When Lobbies Get Crowded',
  },
  '/forum/ugc-timeline/': {
    title: 'Hunger UGC Appeal Timelines | Forum',
    description:
      'UGC organizes ban paperwork over weeks, not hours. Realistic expectations for EAC or platform appeal review.',
    h1: 'How Long Does Hunger UGC Ban Appeal Paperwork Take?',
  },
  '/forum/vpn-portal-login/': {
    title: 'VPN Blocking Hunger Portal | Forum',
    description:
      'Pause VPN for portal CDN pulls or split-tunnel loader files. Corporate VPN users share what actually worked.',
    h1: 'VPN On When Opening the Hunger Buyer Portal?',
  },
  '/forum/wifi-vs-ethernet/': {
    title: 'Hunger Loader on Wi‑Fi Lag | Forum',
    description:
      'Portal downloads on Wi‑Fi can be fine while in-game jitter hurts overlays. Ethernet to the router fixed it for some.',
    h1: 'Hunger Loader Laggy on Wi‑Fi but Fine on Ethernet',
  },
  '/forum/wrong-tier-refund/': {
    title: 'Wrong Hunger Hack Tier Purchase | Forum',
    description:
      'Bought Pro but needed Lite? Open a support ticket with order ID. Chargebacks can lock the portal entirely.',
    h1: 'Wrong Tier: Bought Hunger Pro, Needed Lite',
  },
};