import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, ShoppingBag, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/storeConfig';
import { useStore } from '../../context/StoreContext';
import { productRepository } from '../../services/productRepository';

export function SearchModal() {
  const { isSearchOpen, closeSearch, addToCart } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSearchOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    return productRepository.getAll({ search: query });
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-400 flex items-start justify-center p-0 sm:p-4 sm:pt-16"
          role="dialog"
          aria-modal="true"
          aria-label="Search Jewellery Catalogue"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeSearch}
            className="fixed inset-0 bg-obsidian/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-b-2xl border-b border-rose-border bg-ivory text-obsidian shadow-2xl sm:max-h-[82dvh] sm:rounded-2xl sm:border"
          >
            <div className="flex items-center gap-2.5 border-b border-rule px-3.5 py-2.5 sm:gap-3 sm:px-5 sm:py-3">
              <div className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-lg bg-champagne-bright/65 sm:h-9 sm:w-9">
                <Search className="h-4 w-4 text-obsidian sm:h-4.5 sm:w-4.5" aria-hidden="true" />
              </div>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Search necklaces, bangles, ruby...'
                aria-label="Search jewellery pieces"
                className="h-10 w-full bg-transparent text-base text-obsidian placeholder:text-ink-subtle focus:outline-none sm:h-11"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="rounded-full px-2.5 py-1 text-xs font-bold text-ink-muted hover:bg-beige hover:text-rose-deep sm:px-3"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="inline-flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-full text-obsidian hover:bg-beige sm:h-10 sm:w-10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Category Quick Shortcuts */}
            <div className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto border-b border-rule bg-beige px-3.5 py-2.5 sm:flex-wrap sm:gap-2 sm:overflow-visible sm:px-5 sm:py-3">
              <span className="shrink-0 text-xs font-bold text-ink-muted">Categories:</span>
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/shop?category=${cat.id}`}
                  onClick={closeSearch}
                  className="shrink-0 rounded-full border border-rose-border bg-ivory px-3 py-1 text-xs font-bold text-rose-deep transition-colors hover:border-champagne-deep hover:bg-champagne-deep hover:text-white"
                >
                  {cat.name}
                </Link>
              ))}
            </div>

            {/* Results */}
            <div className="flex-1 overflow-y-auto p-3.5 sm:p-5">
              {results.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-lg font-bold text-obsidian sm:text-xl">No matching jewellery found</p>
                  <p className="mt-1 text-sm text-ink-muted">
                    Try searching for necklace, bangle, butterfly, ruby, infinity, or cherry.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-rule-subtle">
                  {results.map((product) => {
                    const img = product.images[0];
                    return (
                      <li
                        key={product.id}
                        className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0 sm:gap-4 sm:py-3"
                      >
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={closeSearch}
                          className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4"
                        >
                          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-rule-subtle bg-surface-soft sm:h-16 sm:w-16">
                            <img
                              src={img.src}
                              alt={img.alt}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold uppercase tracking-[0.04em] text-ink-subtle sm:text-xs">
                              {product.categoryLabel}
                            </p>
                            <p className="truncate text-sm font-bold text-obsidian sm:text-base">
                              {product.name}
                            </p>
                            <p className="truncate text-xs font-bold text-champagne-deep">
                              Enquire on WhatsApp
                            </p>
                          </div>
                        </Link>
                        <button
                          type="button"
                          onClick={() => addToCart(product.id, 1)}
                          aria-label={`Add ${product.name} to bag`}
                          className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full border border-rose-border bg-ivory px-3 text-xs font-bold text-champagne-deep transition-colors hover:border-champagne-deep hover:bg-champagne-deep hover:text-white sm:h-10 sm:gap-1.5 sm:px-3.5"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="border-t border-rule bg-beige px-4 py-2.5 text-right sm:px-5 sm:py-3">
              <Link
                to={query ? `/shop?q=${encodeURIComponent(query)}` : '/shop'}
                onClick={closeSearch}
                className="text-xs font-bold text-champagne-deep underline decoration-champagne/50 underline-offset-4 hover:text-rose-deep sm:text-sm"
              >
                View all matching pieces in Catalogue
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}