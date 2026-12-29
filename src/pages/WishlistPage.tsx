import { Heart, MessageCircle, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/common/SeoHead';
import { useStore } from '../context/StoreContext';
import { STORE_CONFIG } from '../data/storeConfig';
import { buildProductEnquiryUrl } from '../utils/whatsapp';

export function WishlistPage() {
  const { wishlistProducts, toggleWishlist, addToCart } = useStore();

  return (
    <>
      <SeoHead
        title={`Saved Wishlist — ${STORE_CONFIG.brandTitleCase}`}
        description="Review your saved jewellery selections from Kanak Jewels, move pieces to your shopping bag, or enquire on WhatsApp."
        canonicalPath="/wishlist"
      />

      <section className="border-b border-rule bg-beige py-5 sm:py-10 lg:py-14">
        <div className="kj-container">
          <h1 className="text-[1.6rem] font-bold leading-[1.08] text-obsidian sm:text-[length:var(--text-display)]">
            Saved wishlist
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-ink-muted sm:mt-2 sm:text-base">
            Keep your favourite necklaces, pendants, and bangles in one place until you are ready to place a WhatsApp order.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-6 sm:py-12 lg:py-16">
        <div className="kj-container">
          {wishlistProducts.length === 0 ? (
            <div className="rounded-2xl border border-rule bg-beige px-5 py-12 text-center sm:px-6 sm:py-16">
              <div className="mx-auto flex h-13 w-13 items-center justify-center rounded-full border border-rose-border bg-ivory sm:h-14 sm:w-14">
                <Heart className="h-5 w-5 text-champagne-deep sm:h-6 sm:w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-3.5 text-xl font-bold text-obsidian sm:mt-4 sm:text-3xl">
                No pieces saved yet
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted sm:mt-2 sm:text-base">
                Tap the heart icon on any piece while browsing to bookmark it here.
              </p>
              <Link
                to="/shop"
                className="bg-giva-berry mt-5 inline-flex h-10.5 items-center rounded-full px-6 text-sm font-bold text-white hover:opacity-95 sm:mt-6 sm:h-11 sm:px-7"
              >
                Explore Catalogue
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5 sm:gap-6 lg:grid-cols-3">
              {wishlistProducts.map((product) => {
                const img = product.images[0];
                const isTall = img.height > img.width * 1.25;
                return (
                  <article
                    key={product.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-rule-subtle bg-ivory transition-shadow hover:shadow-(--shadow-card)"
                  >
                    <Link
                      to={`/product/${product.slug}`}
                      className="block aspect-square overflow-hidden bg-surface-soft sm:aspect-4/5"
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className={`h-full w-full object-cover ${
                          isTall ? 'object-[50%_38%]' : 'object-center'
                        }`}
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between gap-2.5 p-2.5 sm:gap-4 sm:p-4">
                      <div>
                        <p className="truncate text-[10px] font-bold uppercase text-ink-subtle sm:text-xs">
                          {product.categoryLabel}
                        </p>
                        <h2 className="mt-0.5 line-clamp-2 text-[13.5px] font-bold leading-snug text-obsidian sm:mt-1 sm:text-lg">
                          <Link
                            to={`/product/${product.slug}`}
                            className="hover:text-champagne-deep"
                          >
                            {product.name}
                          </Link>
                        </h2>
                      </div>

                      <div className="space-y-1.5 sm:space-y-2">
                        <button
                          type="button"
                          onClick={() => addToCart(product.id, 1)}
                          className="bg-giva-berry inline-flex h-8.5 w-full items-center justify-center gap-1 rounded-full px-2.5 text-[11.5px] font-bold text-white hover:opacity-95 sm:h-10.5 sm:gap-2 sm:px-4 sm:text-sm"
                        >
                          <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                          <span>Move to Bag</span>
                        </button>

                        <div className="grid grid-cols-2 gap-1.5 sm:gap-2.5">
                          <a
                            href={buildProductEnquiryUrl(product)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Enquire about ${product.name} on WhatsApp`}
                            className="inline-flex h-8.5 items-center justify-center gap-1 rounded-full border border-rule-subtle bg-ivory px-1.5 text-[11px] font-bold text-obsidian hover:border-whatsapp hover:text-whatsapp sm:h-10 sm:gap-1.5 sm:px-3 sm:text-sm"
                          >
                            <MessageCircle className="h-3.5 w-3.5 shrink-0 text-whatsapp sm:h-4 sm:w-4" aria-hidden="true" />
                            <span>Enquire</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => toggleWishlist(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="inline-flex h-8.5 items-center justify-center gap-1 rounded-full border border-rule-subtle bg-ivory px-1.5 text-[11px] font-bold text-ink-muted hover:border-danger hover:text-danger sm:h-10 sm:gap-1.5 sm:px-3 sm:text-sm"
                          >
                            <Trash2 className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}