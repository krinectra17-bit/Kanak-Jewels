import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { formatCurrency } from '../../utils/whatsapp';
import { WhatsAppCheckoutForm } from './WhatsAppCheckoutForm';

export function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    cart,
    cartCount,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCartOpen, closeCart]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-400 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag and WhatsApp Checkout"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="fixed inset-0 bg-obsidian/45 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col bg-ivory text-obsidian shadow-(--shadow-drawer)"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-rule bg-beige px-4 py-3 sm:px-6 sm:py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-4.5 w-4.5 text-champagne-deep sm:h-5 sm:w-5" aria-hidden="true" />
                <h2 className="text-lg font-bold text-obsidian sm:text-2xl">
                  Your Selection ({cartCount})
                </h2>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                {cart.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="rounded-full px-2.5 py-1 text-xs font-bold text-ink-muted transition-colors hover:bg-champagne-wash hover:text-rose-deep sm:px-3 sm:py-1.5"
                  >
                    Clear all
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeCart}
                  aria-label="Close shopping bag"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-obsidian transition-colors hover:bg-champagne-wash sm:h-11 sm:w-11"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:px-6 sm:py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-rule bg-beige">
                    <ShoppingBag className="h-7 w-7 text-champagne-deep" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-obsidian">
                    Your bag is currently empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-ink-muted">
                    Add necklaces, pendants, or floral bangles to build your personal WhatsApp order shortlist.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeCart}
                    className="bg-giva-berry mt-6 inline-flex h-11 items-center justify-center rounded-full px-7 text-sm font-bold text-white transition-opacity hover:opacity-95"
                  >
                    Browse Catalogue
                  </Link>
                </div>
              ) : (
                <div className="space-y-5 sm:space-y-6">
                  <ul className="divide-y divide-rule-subtle border-b border-rule pb-3 sm:pb-4">
                    {cart.map(({ product, quantity }) => {
                      const img = product.images[0];
                      return (
                        <li key={product.id} className="flex gap-3 py-3 first:pt-0 sm:gap-4 sm:py-4">
                          <Link
                            to={`/product/${product.slug}`}
                            onClick={closeCart}
                            className="h-20 w-18 shrink-0 overflow-hidden rounded-xl border border-rule-subtle bg-surface-soft sm:h-24 sm:w-20"
                          >
                            <img
                              src={img.src}
                              alt={img.alt}
                              className="h-full w-full object-cover"
                            />
                          </Link>

                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="text-[11px] font-bold uppercase tracking-[0.04em] text-ink-subtle sm:text-xs">
                                  {product.categoryLabel}
                                </p>
                                <Link
                                  to={`/product/${product.slug}`}
                                  onClick={closeCart}
                                  className="mt-0.5 block truncate text-sm font-bold text-obsidian hover:text-champagne-deep sm:text-base"
                                >
                                  {product.name}
                                </Link>
                                <p className="mt-0.5 text-xs font-bold text-champagne-deep">
                                  {product.price !== null
                                    ? formatCurrency(product.price * quantity, product.currency)
                                    : 'Price confirmed on WhatsApp'}
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={() => removeFromCart(product.id)}
                                aria-label={`Remove ${product.name}`}
                                className="inline-flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-beige hover:text-danger sm:h-9 sm:w-9"
                              >
                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>

                            <div className="mt-2.5 flex items-center gap-3 sm:mt-3">
                              <div className="inline-flex items-center rounded-full border border-rose-border bg-ivory">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(product.id, quantity - 1)}
                                  aria-label={`Decrease quantity of ${product.name}`}
                                  className="inline-flex h-9 w-9 items-center justify-center rounded-l-full text-obsidian hover:bg-beige"
                                >
                                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                                <span
                                  aria-label="Quantity"
                                  className="tabular-nums min-w-8 text-center text-sm font-bold text-obsidian"
                                >
                                  {quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(product.id, quantity + 1)}
                                  aria-label={`Increase quantity of ${product.name}`}
                                  className="inline-flex h-9 w-9 items-center justify-center rounded-r-full text-obsidian hover:bg-beige"
                                >
                                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <WhatsAppCheckoutForm />
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}