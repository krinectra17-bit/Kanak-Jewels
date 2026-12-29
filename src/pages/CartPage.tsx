import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/common/SeoHead';
import { WhatsAppCheckoutForm } from '../components/overlays/WhatsAppCheckoutForm';
import { useStore } from '../context/StoreContext';
import { STORE_CONFIG } from '../data/storeConfig';
import { formatCurrency } from '../utils/whatsapp';

export function CartPage() {
  const { cart, cartCount, updateQuantity, removeFromCart, clearCart } = useStore();

  return (
    <>
      <SeoHead
        title={`Shopping Bag & WhatsApp Checkout — ${STORE_CONFIG.brandTitleCase}`}
        description="Review your selected jewellery pieces, enter delivery details, and send your complete order directly to Kanak Jewels on WhatsApp."
        canonicalPath="/cart"
      />

      <section className="border-b border-rule bg-beige py-5 sm:py-10 lg:py-14">
        <div className="kj-container flex flex-wrap items-end justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="text-[1.6rem] font-bold leading-[1.08] text-obsidian sm:text-[length:var(--text-display)]">
              Shopping bag ({cartCount})
            </h1>
            <p className="mt-1.5 max-w-xl text-sm text-ink-muted sm:mt-2 sm:text-base">
              Review your shortlisted pieces and complete your delivery details to place your order on WhatsApp.
            </p>
          </div>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-bold text-champagne-deep underline underline-offset-4 hover:text-rose-deep sm:text-sm"
            >
              Clear bag
            </button>
          )}
        </div>
      </section>

      <section className="bg-ivory py-6 sm:py-12 lg:py-16">
        <div className="kj-container">
          {cart.length === 0 ? (
            <div className="rounded-2xl border border-rule bg-beige px-5 py-12 text-center sm:px-6 sm:py-16">
              <div className="mx-auto flex h-13 w-13 items-center justify-center rounded-full border border-rose-border bg-ivory sm:h-14 sm:w-14">
                <ShoppingBag className="h-5 w-5 text-champagne-deep sm:h-6 sm:w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-3.5 text-xl font-bold text-obsidian sm:mt-4 sm:text-3xl">
                Your shopping bag is empty
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted sm:mt-2 sm:text-base">
                Browse the Kanak Jewels collection and add your favourite pieces to order via WhatsApp.
              </p>
              <Link
                to="/shop"
                className="bg-giva-berry mt-5 inline-flex h-10.5 items-center rounded-full px-6 text-sm font-bold text-white hover:opacity-95 sm:mt-6 sm:h-11 sm:px-7"
              >
                Explore Catalogue
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <ul className="divide-y divide-rule-subtle border-y border-rule">
                  {cart.map(({ product, quantity }) => {
                    const img = product.images[0];
                    return (
                      <li key={product.id} className="flex gap-3.5 py-4 sm:gap-6 sm:py-5">
                        <Link
                          to={`/product/${product.slug}`}
                          className="h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-rule-subtle bg-surface-soft sm:h-32 sm:w-28"
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            className="h-full w-full object-cover"
                          />
                        </Link>

                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2 sm:gap-3">
                            <div className="min-w-0">
                              <p className="truncate text-[11px] font-bold uppercase text-ink-subtle sm:text-xs">
                                {product.categoryLabel}
                              </p>
                              <h2 className="mt-0.5 line-clamp-2 text-base font-bold leading-snug text-obsidian sm:text-xl">
                                <Link
                                  to={`/product/${product.slug}`}
                                  className="hover:text-champagne-deep"
                                >
                                  {product.name}
                                </Link>
                              </h2>
                              <p className="mt-1 text-xs font-bold text-champagne-deep sm:text-sm">
                                {product.price !== null
                                  ? formatCurrency(product.price * quantity, product.currency)
                                  : 'Price confirmed on WhatsApp'}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(product.id)}
                              aria-label={`Remove ${product.name}`}
                              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-muted hover:bg-beige hover:text-danger sm:h-10 sm:w-10"
                            >
                              <Trash2 className="h-4 w-4 sm:h-4.5 sm:w-4.5" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center gap-4 sm:mt-4">
                            <div className="inline-flex items-center rounded-full border border-rose-border bg-ivory">
                              <button
                                type="button"
                                onClick={() => updateQuantity(product.id, quantity - 1)}
                                aria-label={`Decrease quantity of ${product.name}`}
                                className="inline-flex h-9 w-9 items-center justify-center rounded-l-full text-obsidian hover:bg-beige sm:h-10 sm:w-10"
                              >
                                <Minus className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                              </button>
                              <span className="tabular-nums min-w-8 text-center text-sm font-bold text-obsidian sm:min-w-9">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(product.id, quantity + 1)}
                                aria-label={`Increase quantity of ${product.name}`}
                                className="inline-flex h-9 w-9 items-center justify-center rounded-r-full text-obsidian hover:bg-beige sm:h-10 sm:w-10"
                              >
                                <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="rounded-2xl border border-rule bg-beige/65 p-4 sm:p-8 lg:col-span-5">
                <WhatsAppCheckoutForm />
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}