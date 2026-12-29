import { useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { SeoHead } from '../components/common/SeoHead';
import { ProductCard } from '../components/product/ProductCard';
import { CATEGORIES, COLLECTIONS, STORE_CONFIG } from '../data/storeConfig';
import { productRepository } from '../services/productRepository';
import type { ProductCategoryId, ProductCollectionId } from '../types/product';

type SortOption = 'featured' | 'newest' | 'best-seller' | 'name-asc';

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = (searchParams.get('category') ?? 'all') as ProductCategoryId | 'all';
  const activeCollection = (searchParams.get('collection') ?? 'all') as
    | ProductCollectionId
    | 'all';
  const activeSearch = searchParams.get('q') ?? '';
  const activeSort = (searchParams.get('sort') ?? 'featured') as SortOption;

  const filteredProducts = useMemo(
    () =>
      productRepository.getAll({
        categoryId: activeCategory,
        collectionId: activeCollection,
        search: activeSearch,
        sortBy: activeSort,
      }),
    [activeCategory, activeCollection, activeSearch, activeSort]
  );

  const updateParam = (key: string, value: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (!value || value === 'all' || (key === 'sort' && value === 'featured')) {
          next.delete(key);
        } else {
          next.set(key, value);
        }
        return next;
      },
      { replace: true }
    );
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const hasFilters =
    activeCategory !== 'all' ||
    activeCollection !== 'all' ||
    activeSearch.trim().length > 0 ||
    activeSort !== 'featured';

  const currentCategoryName =
    activeCategory === 'all'
      ? 'All Jewellery'
      : CATEGORIES.find((c) => c.id === activeCategory)?.name ?? 'Jewellery Catalogue';

  return (
    <>
      <SeoHead
        title={`${currentCategoryName} — ${STORE_CONFIG.brandTitleCase}`}
        description="Browse the complete Kanak Jewels catalogue of necklaces, pendant sets, delicate pendants, and floral designer bangles with instant WhatsApp ordering."
        canonicalPath="/shop"
      />

      <section className="border-b border-rule bg-beige py-4 sm:py-10 lg:py-12">
        <div className="kj-container">
          <h1 className="text-[1.6rem] font-bold leading-[1.08] text-obsidian sm:text-[length:var(--text-display)]">
            {currentCategoryName}
          </h1>
          <p className="mt-1 hidden max-w-2xl text-sm text-ink-muted sm:mt-2.5 sm:block sm:text-base">
            Tap any piece for full gallery details and zoom, or add directly to your bag.
          </p>

          {/* Search and Sort Bar (Single Compact Row on Mobile) */}
          <div className="mt-3 flex items-center gap-2 sm:mt-6 sm:gap-3">
            <div className="relative min-w-0 flex-1 sm:max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-champagne-deep sm:left-3.5 sm:h-4.5 sm:w-4.5"
                aria-hidden="true"
              />
              <input
                type="search"
                value={activeSearch}
                onChange={(e) => updateParam('q', e.target.value)}
                placeholder="Search jewellery..."
                aria-label="Search products in catalogue"
                className="h-10 w-full rounded-lg border border-rose-border bg-ivory pr-8 pl-9 text-base text-obsidian placeholder:text-ink-subtle focus-visible:outline-2 sm:h-11 sm:pr-9 sm:pl-10"
              />
              {activeSearch && (
                <button
                  type="button"
                  onClick={() => updateParam('q', '')}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-1.5 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted hover:text-rose-deep sm:right-2"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
              <label htmlFor="catalogue-sort" className="sr-only sm:not-sr-only sm:inline-flex sm:items-center sm:gap-1.5 sm:text-sm sm:font-bold sm:text-ink-muted">
                <SlidersHorizontal className="h-4 w-4 text-champagne-deep" aria-hidden="true" />
                <span>Sort</span>
              </label>
              <select
                id="catalogue-sort"
                aria-label="Sort products"
                value={activeSort}
                onChange={(e) => updateParam('sort', e.target.value)}
                className="h-10 max-w-34 rounded-lg border border-rose-border bg-ivory px-2.5 text-xs font-bold text-obsidian sm:h-11 sm:max-w-none sm:px-3.5 sm:text-sm"
              >
                <option value="featured">Curated</option>
                <option value="newest">Newest</option>
                <option value="best-seller">Best Sellers</option>
                <option value="name-asc">Name (A–Z)</option>
              </select>
            </div>
          </div>

          {/* Smooth Category & Collection Filter Pills */}
          <div className="mt-3 flex flex-col gap-2 sm:mt-5 sm:gap-3">
            <div
              className="no-scrollbar -mx-3.5 flex flex-nowrap items-center gap-1.5 overflow-x-auto px-3.5 pb-0.5 sm:mx-0 sm:flex-wrap sm:gap-2 sm:overflow-visible sm:px-0"
              role="group"
              aria-label="Filter by category"
            >
              <button
                type="button"
                onClick={() => updateParam('category', 'all')}
                aria-pressed={activeCategory === 'all'}
                className={`h-8.5 shrink-0 rounded-full border px-3.5 text-xs font-bold transition-all duration-150 sm:h-10 sm:px-5 sm:text-sm ${
                  activeCategory === 'all'
                    ? 'bg-giva-berry border-transparent text-white shadow-xs'
                    : 'border-rose-border bg-ivory text-obsidian hover:border-champagne-deep hover:text-champagne-deep'
                }`}
              >
                All Categories
              </button>
              {CATEGORIES.map((cat) => {
                const selected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => updateParam('category', cat.id)}
                    aria-pressed={selected}
                    className={`h-8.5 shrink-0 rounded-full border px-3.5 text-xs font-bold transition-all duration-150 sm:h-10 sm:px-5 sm:text-sm ${
                      selected
                        ? 'bg-giva-berry border-transparent text-white shadow-xs'
                        : 'border-rose-border bg-ivory text-obsidian hover:border-champagne-deep hover:text-champagne-deep'
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>

            <div
              className="no-scrollbar -mx-3.5 flex flex-nowrap items-center gap-1.5 overflow-x-auto px-3.5 pb-0.5 sm:mx-0 sm:flex-wrap sm:gap-2 sm:overflow-visible sm:px-0"
              role="group"
              aria-label="Filter by collection"
            >
              <span className="shrink-0 text-xs font-bold text-ink-muted sm:text-sm">Collection:</span>
              <button
                type="button"
                onClick={() => updateParam('collection', 'all')}
                aria-pressed={activeCollection === 'all'}
                className={`h-8 shrink-0 rounded-full border px-3 text-xs font-bold transition-colors duration-150 sm:h-9 sm:px-3.5 sm:text-sm ${
                  activeCollection === 'all'
                    ? 'border-champagne-deep bg-champagne-wash text-rose-deep'
                    : 'border-rule bg-ivory text-ink-muted hover:text-obsidian'
                }`}
              >
                All
              </button>
              {COLLECTIONS.map((col) => {
                const selected = activeCollection === col.id;
                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => updateParam('collection', col.id)}
                    aria-pressed={selected}
                    className={`h-8 shrink-0 rounded-full border px-3 text-xs font-bold transition-colors duration-150 sm:h-9 sm:px-3.5 sm:text-sm ${
                      selected
                        ? 'border-champagne-deep bg-champagne-wash text-rose-deep'
                        : 'border-rule bg-ivory text-ink-muted hover:text-obsidian'
                    }`}
                  >
                    {col.name}
                  </button>
                );
              })}

              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="ml-auto shrink-0 pl-2 text-xs font-bold text-champagne-deep underline underline-offset-4 hover:text-rose-deep sm:text-sm"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-4 sm:py-10 lg:py-14">
        <div className="kj-container">
          <p className="mb-3 text-xs font-bold text-ink-muted sm:mb-6 sm:text-sm" aria-live="polite">
            Showing {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          </p>

          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-rule bg-beige px-6 py-12 text-center sm:py-16">
              <h2 className="text-2xl font-bold text-obsidian sm:text-3xl">
                No pieces match your current selection
              </h2>
              <p className="mt-2 text-sm text-ink-muted sm:text-base">
                Clear your search or category filter to view all curated Kanak Jewels designs.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="bg-giva-berry mt-5 inline-flex h-11 items-center rounded-full px-7 text-sm font-bold text-white hover:opacity-95"
              >
                Show All Jewellery
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5 sm:gap-6 lg:grid-cols-3">
              {filteredProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} priority={idx < 4} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}