import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES, COLLECTIONS, STORE_CONFIG } from '../../data/storeConfig';
import { useStore } from '../../context/StoreContext';
import { buildConciergeChatUrl } from '../../utils/whatsapp';

export function MobileNavDrawer() {
  const { isMobileMenuOpen, closeMobileMenu, wishlistCount, openCart, cartCount } = useStore();

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobileMenu();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobileMenuOpen, closeMobileMenu]);

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-400 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeMobileMenu}
            className="fixed inset-0 bg-obsidian/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-full w-full max-w-xs flex-col bg-ivory text-obsidian shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-rule bg-beige px-5 py-4">
              <span className="font-display text-lg font-semibold tracking-[0.14em] text-obsidian">
                {STORE_CONFIG.brandName}
              </span>
              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-obsidian transition-colors duration-150 hover:bg-champagne-wash"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile menu links" className="flex-1 overflow-y-auto px-5 py-6">
              <div className="space-y-1 border-b border-rule pb-5">
                <Link
                  to="/"
                  onClick={closeMobileMenu}
                  className="block rounded-lg px-3 py-2.5 text-lg font-bold text-obsidian transition-colors hover:bg-beige hover:text-champagne-deep"
                >
                  Home
                </Link>
                <Link
                  to="/shop"
                  onClick={closeMobileMenu}
                  className="block rounded-lg px-3 py-2.5 text-lg font-bold text-obsidian transition-colors hover:bg-beige hover:text-champagne-deep"
                >
                  All Jewellery
                </Link>
                <Link
                  to="/wishlist"
                  onClick={closeMobileMenu}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-lg font-bold text-obsidian transition-colors hover:bg-beige hover:text-champagne-deep"
                >
                  <span>Saved Wishlist</span>
                  <span className="tabular-nums rounded-full bg-champagne-wash px-2 py-0.5 text-xs font-bold text-rose-deep">
                    {wishlistCount}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    closeMobileMenu();
                    openCart();
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-lg font-bold text-obsidian transition-colors hover:bg-beige hover:text-champagne-deep"
                >
                  <span>Shopping Bag</span>
                  <span className="tabular-nums rounded-full bg-champagne-deep px-2 py-0.5 text-xs font-bold text-white">
                    {cartCount}
                  </span>
                </button>
              </div>

              <div className="mt-5 space-y-1 border-b border-rule pb-5">
                <p className="px-3 pb-1 text-xs font-bold uppercase tracking-[0.12em] text-champagne-deep">
                  Categories
                </p>
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/shop?category=${cat.id}`}
                    onClick={closeMobileMenu}
                    className="block rounded-lg px-3 py-2 text-[15px] font-medium text-obsidian transition-colors hover:bg-beige hover:text-champagne-deep"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>

              <div className="mt-5 space-y-1">
                <p className="px-3 pb-1 text-xs font-bold uppercase tracking-[0.12em] text-champagne-deep">
                  Collections
                </p>
                {COLLECTIONS.map((col) => (
                  <Link
                    key={col.id}
                    to={`/shop?collection=${col.id}`}
                    onClick={closeMobileMenu}
                    className="block rounded-lg px-3 py-2 text-[15px] font-medium text-obsidian transition-colors hover:bg-beige hover:text-champagne-deep"
                  >
                    {col.name}
                  </Link>
                ))}
              </div>
            </nav>

            <div className="border-t border-rule bg-beige p-5">
              <a
                href={buildConciergeChatUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-[15px] font-bold text-whatsapp-ink transition-colors duration-150 hover:bg-whatsapp-hover"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Concierge</span>
              </a>
              <p className="mt-2 text-center text-sm font-medium text-ink-muted">
                {STORE_CONFIG.whatsappNumberE164}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}