import { INITIAL_PRODUCTS } from '../data/products.seed';
import { STORE_CONFIG } from '../data/storeConfig';
import type {
  CreateProductInput,
  Product,
  ProductCategoryId,
  ProductCollectionId,
  UpdateProductInput,
} from '../types/product';

/**
 * Future Admin Panel Contract:
 * Every UI page and context reads/mutates products strictly through `productRepository`.
 * Replacing `LocalCatalogRepository` with a REST/GraphQL/Supabase adapter enables a full
 * authenticated Admin Panel without changing any storefront component.
 */
export interface ProductQueryFilter {
  categoryId?: ProductCategoryId | 'all';
  collectionId?: ProductCollectionId | 'all';
  search?: string;
  sortBy?: 'featured' | 'newest' | 'best-seller' | 'name-asc';
}

export interface ProductRepository {
  getAll(filter?: ProductQueryFilter): Product[];
  getBySlug(slug: string): Product | undefined;
  getById(id: string): Product | undefined;
  getRelated(product: Product, limit?: number): Product[];
  create(input: CreateProductInput): Product;
  update(id: string, patch: UpdateProductInput): Product | undefined;
  remove(id: string): boolean;
  resetSeed(): Product[];
}

function readStoredCatalog(): Product[] {
  if (typeof window === 'undefined') {
    return INITIAL_PRODUCTS;
  }
  try {
    const raw = window.localStorage.getItem(STORE_CONFIG.storageKeys.catalogOverride);
    if (!raw) return INITIAL_PRODUCTS;
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as Product[];
    }
    return INITIAL_PRODUCTS;
  } catch {
    return INITIAL_PRODUCTS;
  }
}

function persistCatalog(products: Product[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      STORE_CONFIG.storageKeys.catalogOverride,
      JSON.stringify(products)
    );
  } catch {
    // Ignore storage quota issues safely
  }
}

class LocalCatalogRepository implements ProductRepository {
  private load(): Product[] {
    return [...readStoredCatalog()].sort((a, b) => a.displayOrder - b.displayOrder);
  }

  getAll(filter?: ProductQueryFilter): Product[] {
    let list = this.load();

    if (filter?.categoryId && filter.categoryId !== 'all') {
      list = list.filter((p) => p.categoryId === filter.categoryId);
    }

    if (filter?.collectionId && filter.collectionId !== 'all') {
      list = list.filter((p) => p.collectionId === filter.collectionId);
    }

    if (filter?.search && filter.search.trim().length > 0) {
      const q = filter.search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.collectionLabel.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    switch (filter?.sortBy) {
      case 'newest':
        list.sort((a, b) => {
          if (a.isNewArrival !== b.isNewArrival) return a.isNewArrival ? -1 : 1;
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });
        break;
      case 'best-seller':
        list.sort((a, b) => {
          if (a.isBestSeller !== b.isBestSeller) return a.isBestSeller ? -1 : 1;
          return a.displayOrder - b.displayOrder;
        });
        break;
      case 'name-asc':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'featured':
      default:
        list.sort((a, b) => a.displayOrder - b.displayOrder);
        break;
    }

    return list;
  }

  getBySlug(slug: string): Product | undefined {
    return this.load().find((p) => p.slug === slug);
  }

  getById(id: string): Product | undefined {
    return this.load().find((p) => p.id === id);
  }

  getRelated(product: Product, limit = 3): Product[] {
    const others = this.load().filter((p) => p.id !== product.id);
    const scored = others.map((candidate) => {
      let score = 0;
      if (candidate.categoryId === product.categoryId) score += 3;
      if (candidate.collectionId === product.collectionId) score += 2;
      if (candidate.isBestSeller) score += 1;
      return { candidate, score };
    });
    scored.sort((a, b) => b.score - a.score || a.candidate.displayOrder - b.candidate.displayOrder);
    return scored.slice(0, limit).map((item) => item.candidate);
  }

  create(input: CreateProductInput): Product {
    const now = new Date().toISOString();
    const current = this.load();
    const created: Product = {
      ...input,
      id: `kj-${Date.now().toString(36)}`,
      createdAt: now,
      updatedAt: now,
    };
    persistCatalog([...current, created]);
    return created;
  }

  update(id: string, patch: UpdateProductInput): Product | undefined {
    const current = this.load();
    const idx = current.findIndex((p) => p.id === id);
    if (idx === -1) return undefined;
    const updated: Product = {
      ...current[idx],
      ...patch,
      id: current[idx].id,
      updatedAt: new Date().toISOString(),
    };
    const next = [...current];
    next[idx] = updated;
    persistCatalog(next);
    return updated;
  }

  remove(id: string): boolean {
    const current = this.load();
    const next = current.filter((p) => p.id !== id);
    if (next.length === current.length) return false;
    persistCatalog(next);
    return true;
  }

  resetSeed(): Product[] {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORE_CONFIG.storageKeys.catalogOverride);
    }
    return INITIAL_PRODUCTS;
  }
}

export const productRepository: ProductRepository = new LocalCatalogRepository();
