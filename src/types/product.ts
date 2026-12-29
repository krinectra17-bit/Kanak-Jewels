export type ProductCategoryId =
  | 'necklace-sets'
  | 'pendant-sets'
  | 'pendants'
  | 'bangles';

export type ProductCollectionId = 'heritage' | 'modern-silver';

export interface ProductImage {
  id: string;
  src: string;
  fallbackSrc?: string;
  alt: string;
  width: number;
  height: number;
  label: string;
}

export interface ProductDetailSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  categoryId: ProductCategoryId;
  categoryLabel: string;
  collectionId: ProductCollectionId;
  collectionLabel: string;
  /**
   * Optional unit price. Leave `null` for concierge pricing ("Enquire on WhatsApp").
   * When configured via a future Admin Panel, Cart & WhatsApp summaries automatically compute totals.
   */
  price: number | null;
  currency: string;
  shortDescription: string;
  description: string;
  images: ProductImage[];
  details: ProductDetailSpec[];
  tags: string[];
  isNewArrival: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  inStock: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export type CreateProductInput = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateProductInput = Partial<Omit<Product, 'id' | 'createdAt'>>;

export interface CategoryMeta {
  id: ProductCategoryId;
  name: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

export interface CollectionMeta {
  id: ProductCollectionId;
  name: string;
  summary: string;
  heroImage: string;
  heroImageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
  addedAt: string;
}

export interface OrderCustomerDetails {
  name: string;
  phone: string;
  address: string;
  notes?: string;
}
