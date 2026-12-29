import type { CategoryMeta, CollectionMeta } from '../types/product';

export const STORE_CONFIG = {
  brandName: 'KANAK JEWELS',
  brandTitleCase: 'Kanak Jewels',
  tagline: 'Curated Fine Jewellery & Personal Concierge Ordering',
  whatsappNumberE164: '+91 8000163516',
  whatsappDigits: '918000163516',
  announcement:
    'Personal concierge styling and direct ordering via WhatsApp on +91 8000163516',
  storageKeys: {
    cart: 'kanak_jewels_cart_v1',
    wishlist: 'kanak_jewels_wishlist_v1',
    customer: 'kanak_jewels_customer_v1',
    catalogOverride: 'kanak_jewels_catalog_override_v1',
  },
} as const;

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'necklace-sets',
    name: 'Necklace Sets',
    subtitle: 'Statement corded necklaces paired with matching earrings',
    image: '/images/products/royal-multicolour-necklace-set-detail-1.webp',
    imageAlt: 'Royal Multicolour Necklace Set coral-toned corded pendant and matching earrings',
    imageWidth: 318,
    imageHeight: 645,
  },
  {
    id: 'pendant-sets',
    name: 'Pendant Sets',
    subtitle: 'Coordinated gemstone pendants and matching drop earrings',
    image: '/images/products/ruby-drop-pendant-earrings-main.webp',
    imageAlt: 'Ruby Drop Pendant and Earrings set displayed on deep teal velvet',
    imageWidth: 1024,
    imageHeight: 1024,
  },
  {
    id: 'pendants',
    name: 'Pendants',
    subtitle: 'Sculpted butterfly, infinity, and enamel charm chains',
    image: '/images/products/butterfly-pendant-necklace-detail-1.webp',
    imageAlt: 'Butterfly Pendant Necklace circular halo medallion close-up',
    imageWidth: 900,
    imageHeight: 900,
  },
  {
    id: 'bangles',
    name: 'Bangles',
    subtitle: 'Openwork floral filigree bangles in luminous finishes',
    image: '/images/products/silver-floral-designer-bangles-main.webp',
    imageAlt: 'Silver Floral Designer Bangles arranged diagonally in studio lighting',
    imageWidth: 1024,
    imageHeight: 1024,
  },
];

export const COLLECTIONS: CollectionMeta[] = [
  {
    id: 'heritage',
    name: 'Heritage & Statement',
    summary:
      'Ornate silhouettes defined by vibrant stone accents, braided textile cords, and festive craftsmanship.',
    heroImage: '/images/products/ruby-drop-pendant-earrings-detail-1.webp',
    heroImageAlt: 'Ruby Drop crescent pendant with crimson teardrop stone detail',
    imageWidth: 900,
    imageHeight: 900,
  },
  {
    id: 'modern-silver',
    name: 'Modern & Everyday',
    summary:
      'Lightweight pendants and openwork floral bangles proportioned for daily wear and thoughtful gifting.',
    heroImage: '/images/products/silver-floral-designer-bangles-detail-1.webp',
    heroImageAlt: 'Silver Floral Designer Bangles intricate filigree blossom detail',
    imageWidth: 900,
    imageHeight: 900,
  },
];
