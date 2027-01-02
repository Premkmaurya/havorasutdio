/**
 * Featured Furniture Data & Catalogue Service
 * ---------------------------------------------------------------------------
 * Connects to a real product API when `VITE_PRODUCTS_API_URL` is configured.
 * When no backend endpoint is connected, returns clearly marked development
 * placeholder records so the editorial showcase can be reviewed honestly
 * without hardcoded fake retail prices.
 */

const WISHLIST_STORAGE_KEY = 'havorastudio_wishlist_v1';
const CART_STORAGE_KEY = 'havorastudio_cart_v1';

/**
 * @typedef {Object} MaterialOption
 * @property {string} id
 * @property {string} name
 * @property {string} finish
 * @property {string} swatch - CSS hex colour swatch
 */

/**
 * @typedef {Object} FurnitureProduct
 * @property {string} id
 * @property {string} slug
 * @property {string} index
 * @property {string} name
 * @property {string} category
 * @property {string|null} badge - Optional label ('Featured' | 'New Arrival' | 'Limited Edition')
 * @property {'standard'|'quote'} purchaseMode
 * @property {number|null} price - Verified numeric price from backend API, or null when unverified/quote
 * @property {string} currency
 * @property {string} priceNote - Honest label when numeric price is unavailable
 * @property {boolean} inStock
 * @property {string} availabilityLabel
 * @property {string} leadTime
 * @property {string} dimensions
 * @property {string} description
 * @property {MaterialOption[]} materials
 * @property {string} primaryImage
 * @property {string} primaryAlt
 * @property {string|null} secondaryImage
 * @property {string|null} secondaryAlt
 * @property {'hero'|'portrait'|'wide'|'editorial'} layoutSlot
 * @property {boolean} isPlaceholder - True when using development placeholder data
 * @property {string} href
 */

/** @type {FurnitureProduct[]} */
export const DEV_FEATURED_FURNITURE = [
  {
    id: 'ff-lounge-chair',
    slug: 'sculptural-lounge-chair',
    index: '01',
    name: 'Sculptural Lounge Chair',
    category: 'Seating',
    badge: 'Featured',
    purchaseMode: 'standard',
    price: null,
    currency: 'INR',
    priceNote: 'Price on request',
    inStock: true,
    availabilityLabel: 'Placeholder · Ready to order',
    leadTime: '3–4 weeks upon confirmation',
    dimensions: 'W 84 × D 82 × H 72 cm · Seat H 39 cm',
    description:
      'Low-slung lounge silhouette pairing curved tactile bouclé upholstery with a recessed solid smoked walnut plinth. Temporary placeholder piece representing the seating collection.',
    materials: [
      { id: 'boucle-ivory', name: 'Ivory Bouclé', finish: 'Woven Wool Blend', swatch: '#EAE4DA' },
      { id: 'boucle-ash', name: 'Warm Stone', finish: 'Textured Linen', swatch: '#C9C0B5' },
      { id: 'walnut-smoked', name: 'Smoked Walnut', finish: 'Oiled Timber Plinth', swatch: '#3C2D24' },
    ],
    primaryImage: '/images/furniture-lounge-chair.jpg',
    primaryAlt: 'Sculptural ivory bouclé lounge chair with dark smoked walnut plinth legs on a warm travertine floor',
    secondaryImage: '/images/furniture-lounge-chair-detail.jpg',
    secondaryAlt: 'Close-up profile of the sculptural lounge chair highlighting woven bouclé upholstery and walnut joinery',
    layoutSlot: 'hero',
    isPlaceholder: true,
    href: '#furniture/sculptural-lounge-chair',
  },
  {
    id: 'ff-contemporary-sofa',
    slug: 'contemporary-sofa',
    index: '02',
    name: 'Contemporary Sofa',
    category: 'Sofas',
    badge: 'New Arrival',
    purchaseMode: 'quote',
    price: null,
    currency: 'INR',
    priceNote: 'Bespoke quotation',
    inStock: true,
    availabilityLabel: 'Made to order',
    leadTime: '6–8 weeks crafted to size',
    dimensions: 'W 240 × D 98 × H 68 cm · Modular options',
    description:
      'Architectural low-profile sofa with deep tailored linen cushions anchored over a recessed blackened oak base. Temporary placeholder representing modular living room seating.',
    materials: [
      { id: 'linen-oatmeal', name: 'Oatmeal Linen', finish: 'Heavyweight Natural Weave', swatch: '#DDD5C9' },
      { id: 'linen-rose', name: 'Muted Clay', finish: 'Dusty Rose-Taupe Accent', swatch: '#B98B88' },
      { id: 'oak-blackened', name: 'Blackened Oak', finish: 'Matte Brushed Base', swatch: '#1F1D1B' },
    ],
    primaryImage: '/images/furniture-sofa.jpg',
    primaryAlt: 'Low-profile contemporary oatmeal linen sofa on a recessed blackened oak base against limewash plaster walls',
    secondaryImage: '/images/furniture-sofa-detail.jpg',
    secondaryAlt: 'Tailored corner seam and deep linen cushion fold detail on the contemporary sofa',
    layoutSlot: 'portrait',
    isPlaceholder: true,
    href: '#furniture/contemporary-sofa',
  },
  {
    id: 'ff-coffee-table',
    slug: 'minimalist-coffee-table',
    index: '03',
    name: 'Minimalist Coffee Table',
    category: 'Tables',
    badge: null,
    purchaseMode: 'standard',
    price: null,
    currency: 'INR',
    priceNote: 'Price on request',
    inStock: true,
    availabilityLabel: 'Placeholder · Ready to order',
    leadTime: '2–4 weeks upon confirmation',
    dimensions: 'L 140 × W 72 × H 32 cm',
    description:
      'Honed Roman travertine top with softly bullnosed edges resting on twin cylindrical solid walnut pedestals. Temporary placeholder piece representing occasional tables.',
    materials: [
      { id: 'travertine-honed', name: 'Honed Travertine', finish: 'Unfilled Natural Vein', swatch: '#DED6C8' },
      { id: 'walnut-natural', name: 'Smoked Walnut', finish: 'Turned Cylindrical Base', swatch: '#4B3A2E' },
    ],
    primaryImage: '/images/furniture-coffee-table.jpg',
    primaryAlt: 'Wide honed travertine minimalist coffee table resting on twin smoked walnut cylindrical pedestals',
    secondaryImage: '/images/furniture-coffee-table-detail.jpg',
    secondaryAlt: 'Overhead detail of porous honed travertine stone surface meeting the smoked walnut pedestal joinery',
    layoutSlot: 'wide',
    isPlaceholder: true,
    href: '#furniture/minimalist-coffee-table',
  },
  {
    id: 'ff-accent-chair',
    slug: 'designer-accent-chair',
    index: '04',
    name: 'Designer Accent Chair',
    category: 'Accent Seating',
    badge: 'Limited Edition',
    purchaseMode: 'quote',
    price: null,
    currency: 'INR',
    priceNote: 'Limited run · Quote',
    inStock: true,
    availabilityLabel: 'Limited placeholder run',
    leadTime: '4–6 weeks · Numbered finish',
    dimensions: 'W 68 × D 74 × H 76 cm · Seat H 41 cm',
    description:
      'Sculpted solid oiled walnut frame with curved arms suspending a matte dusty-taupe nubuck sling seat. Temporary placeholder piece representing studio accent seating.',
    materials: [
      { id: 'walnut-oiled', name: 'Oiled Walnut', finish: 'Hand-shaped Mortise Joinery', swatch: '#6A4D38' },
      { id: 'nubuck-taupe', name: 'Dusty Taupe', finish: 'Matte Suede / Nubuck', swatch: '#AE8B86' },
      { id: 'leather-charcoal', name: 'Charcoal Hide', finish: 'Full-grain Matte', swatch: '#222120' },
    ],
    primaryImage: '/images/furniture-accent-chair.jpg',
    primaryAlt: 'Designer accent chair with sculpted oiled walnut frame and muted dusty-rose-taupe suede sling seat',
    secondaryImage: '/images/furniture-accent-chair-detail.jpg',
    secondaryAlt: 'Rear three-quarter craft detail showing oiled walnut mortise joinery and tension strap',
    layoutSlot: 'editorial',
    isPlaceholder: true,
    href: '#furniture/designer-accent-chair',
  },
];

/**
 * Formats verified backend price values cleanly. Never fabricates a price.
 * @param {FurnitureProduct} product
 * @returns {string}
 */
export function formatProductPrice(product) {
  if (typeof product.price === 'number' && Number.isFinite(product.price)) {
    try {
      return new Intl.NumberFormat(product.currency === 'INR' ? 'en-IN' : 'en-US', {
        style: 'currency',
        currency: product.currency || 'INR',
        maximumFractionDigits: 0,
      }).format(product.price);
    } catch {
      return `${product.currency || ''} ${product.price}`.trim();
    }
  }
  return product.priceNote || 'Price on request';
}

/**
 * Fetches featured furniture products from the configured backend API,
 * falling back explicitly to clearly marked development placeholder data.
 * @param {{ signal?: AbortSignal }} [options]
 * @returns {Promise<{ products: FurnitureProduct[], source: 'api'|'development' }>}
 */
export async function fetchFeaturedFurniture(options = {}) {
  const apiUrl = import.meta.env?.VITE_PRODUCTS_API_URL;

  if (apiUrl) {
    const res = await fetch(`${apiUrl.replace(/\/$/, '')}/featured`, {
      signal: options.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      throw new Error(`Unable to load featured furniture (${res.status}).`);
    }
    const payload = await res.json();
    const list = Array.isArray(payload) ? payload : payload?.products;
    if (!Array.isArray(list)) {
      throw new Error('Unexpected product catalogue format.');
    }
    return { products: list.slice(0, 4), source: 'api' };
  }

  // Simulated short async boundary so loading & skeleton transitions are verified cleanly
  await new Promise((resolve) => setTimeout(resolve, 180));
  if (options.signal?.aborted) {
    throw new DOMException('Request aborted', 'AbortError');
  }
  return { products: DEV_FEATURED_FURNITURE, source: 'development' };
}

export function loadWishlistIds() {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveWishlistIds(ids) {
  try {
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota or private browsing failures
  }
}

export function loadCartItems() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCartItems(items) {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private browsing failures
  }
}
