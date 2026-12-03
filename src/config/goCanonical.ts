import type { CheckoutProduct } from './checkout';
import { productPath } from '../utils/path';

/** Commerce canonicals for noindex /go/* gateways (product pages hold the indexed offer). */
export const GO_CANONICAL_BY_PRODUCT: Record<CheckoutProduct, string> = {
  hunger: '/products/hunger-hacks/',
  skinChanger: productPath('unlock-all'),
  hwidSpoofer: productPath('hwid-spoofer'),
  ugc: productPath('ugc'),
  cloudDma: productPath('cloud-dma'),
};