/**
 * Partner checkout URLs (Zadeyo / RIJA).
 * All visible Get access / Buy CTAs resolve through src/config/checkout.ts — do not hardcode elsewhere.
 */

function partnerUrl(toPath, campaign) {
  const base = `https://zadeyo.com/go/RIJA?to=${encodeURIComponent(toPath)}&sf=zadeyo`;
  const u = new URL(base);
  u.searchParams.set('utm_source', 'hungerhacks.org');
  u.searchParams.set('utm_medium', 'referral');
  u.searchParams.set('utm_campaign', campaign);
  return u.toString();
}

/** Lite, Pro, hub, header, blog combat CTAs, and generic “Get access” buttons */
export const HUNGER_CHECKOUT_URL = partnerUrl('/products/hunger', 'hunger_combat');

/** HWID Spoofer product buttons only */
export const HWID_SPOOFER_CHECKOUT_URL = partnerUrl('/products/hwid-spoofer', 'hwid_spoofer');

/** UGC product buttons only */
export const UGC_CHECKOUT_URL = partnerUrl('/products/ugc', 'ugc');

/** Cloud DMA product buttons only */
export const CLOUD_DMA_CHECKOUT_URL = partnerUrl('/products/cloud-dma', 'cloud_dma');

/** Camouflage / Unlock All (skin changer) product buttons only */
export const SKIN_CHANGER_CHECKOUT_URL = partnerUrl('/products/skin-changer', 'skin_changer');

/** Checkout destinations keyed by internal product id. */
export const CHECKOUT_URLS = {
  hunger: HUNGER_CHECKOUT_URL,
  skinChanger: SKIN_CHANGER_CHECKOUT_URL,
  hwidSpoofer: HWID_SPOOFER_CHECKOUT_URL,
  ugc: UGC_CHECKOUT_URL,
  cloudDma: CLOUD_DMA_CHECKOUT_URL,
};