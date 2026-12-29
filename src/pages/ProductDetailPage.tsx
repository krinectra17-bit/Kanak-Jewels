import { useEffect, useMemo, useState } from 'react';
import {
  ChevronRight,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { SeoHead } from '../components/common/SeoHead';
import { ProductCard } from '../components/product/ProductCard';
import { ProductGallery } from '../components/product/ProductGallery';
import { useStore } from '../context/StoreContext';
import { STORE_CONFIG } from '../data/storeConfig';
import { productRepository } from '../services/productRepository';
import { buildProductEnquiryUrl, formatCurrency } from '../utils/whatsapp';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { addToCart, isWishlisted, toggleWishlist } = useStore();
  const [quantity, setQuantity] = useState(1);

  const product = useMemo(
    () => (slug ? productRepository.getBySlug(slug) : undefined),
    [slug]
  );

  const relatedProducts = useMemo(
    () => (product ? productRepository.getRelated(product, 3) : []),
    [product]
  );

  useEffect(() => {
    setQuantity(1);
  }, [slug]);

  if (!product) {
    return (
      <section className="kj-container py-20 text-center">
        <SeoHead
          title={`Piece Not Found — ${STORE_CONFIG.brandTitleCase}`}
          description="The requested jewellery piece could not be found."
          canonicalPath={`/product/${slug ?? ''}`}
        />
        <h1 className="text-4xl font-bold text-obsidian">Piece not found</h1>
        <p className="mt-3 text-base text-ink-muted">
          The jewellery design you requested may have moved or been updated.
        </p>
        <Link
          to="/shop"
          className="bg-giva-berry mt-6 inline-flex h-11 items-center rounded-full px-7 text-sm font-bold text-white hover:opacity-95"
        >
          Return to Catalogue
        </Link>
      </section>
    );
  }

  const saved = isWishlisted(product.id);
  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://kanakjewels.com';

  const productLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    category: product.categoryLabel,
    description: product.description,
    image: product.images.map((img) => `${origin}${img.src}`),
    brand: {
      '@type': 'Brand',
      name: STORE_CONFIG.brandTitleCase,
    },
  };

  if (product.price !== null) {
    productLd.offers = {
      '@type': 'Offer',
      priceCurrency: product.currency,
      price: product.price,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      url: `${origin}/product/${product.slug}`,
    };
  }

  return (
    <>
      <SeoHead
        title={`${product.name} — ${STORE_CONFIG.brandTitleCase}`}
        description={product.shortDescription}
        canonicalPath={`/product/${product.slug}`}
        ogImage={product.images[0].fallbackSrc ?? product.images[0].src}
        jsonLd={productLd}
      />

      <section className="border-b border-rule bg-ivory py-3.5 sm:py-8 lg:py-12">
        <div className="kj-container">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex flex-nowrap items-center gap-1 overflow-hidden text-[11px] text-ink-muted sm:mb-6 sm:gap-1.5 sm:text-sm"
          >
            <Link to="/" className="shrink-0 hover:text-champagne-deep">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            <Link to="/shop" className="shrink-0 hover:text-champagne-deep">
              Catalogue
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            <Link
              to={`/shop?category=${product.categoryId}`}
              className="shrink-0 hover:text-champagne-deep"
            >
              {product.categoryLabel}
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            <span className="min-w-0 truncate font-bold text-obsidian">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Gallery & Interactive Zoom */}
            <div className="lg:col-span-6">
              <ProductGallery productName={product.name} images={product.images} />
            </div>

            {/* Product Details & Ordering Actions */}
            <div className="flex flex-col lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted sm:gap-3 sm:text-sm">
                <Link
                  to={`/shop?collection=${product.collectionId}`}
                  className="rounded-full bg-beige px-2.5 py-0.5 text-[11px] font-bold text-champagne-deep transition-colors hover:bg-champagne-wash sm:px-3 sm:py-1 sm:text-xs"
                >
                  {product.collectionLabel}
                </Link>
                <span className="font-medium">Ref {product.sku}</span>
              </div>

              <h1 className="mt-2 text-[1.55rem] font-bold leading-[1.12] text-obsidian sm:mt-3 sm:text-[length:var(--text-section)] sm:leading-[1.1]">
                {product.name}
              </h1>

              <div className="mt-3 border-y border-rule py-2.5 sm:mt-4 sm:py-4">
                {product.price !== null ? (
                  <p className="tabular-nums text-2xl font-bold text-obsidian sm:text-3xl">
                    {formatCurrency(product.price, product.currency)}
                  </p>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-base font-bold text-champagne-deep sm:text-2xl">
                        Enquire for price &amp; availability
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted sm:text-sm">
                        Direct concierge quote and live imagery shared via WhatsApp
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <p className="mt-3 max-w-[60ch] text-[14px] leading-relaxed text-ink-muted sm:mt-5 sm:text-base">
                {product.description}
              </p>

              {/* Quantity & Purchase Controls */}
              <div className="mt-5 space-y-2.5 sm:mt-7 sm:space-y-3">
                <div className="flex flex-wrap items-stretch gap-2 sm:gap-3">
                  <div className="inline-flex h-11 items-center rounded-full border border-rose-border bg-ivory sm:h-12">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="inline-flex h-full w-10 items-center justify-center rounded-l-full text-obsidian hover:bg-beige sm:w-11"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span
                      aria-label="Selected quantity"
                      className="tabular-nums min-w-8 text-center text-sm font-bold text-obsidian sm:min-w-10 sm:text-base"
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="inline-flex h-full w-10 items-center justify-center rounded-r-full text-obsidian hover:bg-beige sm:w-11"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToCart(product.id, quantity)}
                    className="bg-giva-berry inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold text-white shadow-sm transition-opacity duration-150 hover:opacity-95 sm:h-12 sm:px-6 sm:text-[15px]"
                  >
                    <ShoppingBag className="h-4 w-4 sm:h-4.5 sm:w-4.5" aria-hidden="true" />
                    <span>Add to Bag</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={saved ? 'Remove from saved wishlist' : 'Save to wishlist'}
                    aria-pressed={saved}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-rose-border bg-ivory text-champagne-deep transition-colors duration-150 hover:border-champagne-deep sm:h-12 sm:w-12"
                  >
                    <Heart
                      className={`h-4.5 w-4.5 sm:h-5 sm:w-5 ${
                        saved ? 'fill-champagne-deep text-champagne-deep' : 'text-champagne-deep'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <a
                  href={buildProductEnquiryUrl(product)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-bold text-whatsapp-ink transition-colors duration-150 hover:bg-whatsapp-hover sm:h-12 sm:gap-2.5 sm:px-6 sm:text-[15px]"
                >
                  <MessageCircle className="h-4.5 w-4.5 sm:h-5 sm:w-5" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>

              {/* Piece Observations & Concierge Notes */}
              <div className="mt-6 border-t border-rule pt-5 sm:mt-8 sm:pt-6">
                <h2 className="text-lg font-bold text-obsidian sm:text-2xl">
                  Piece overview
                </h2>
                <dl className="mt-3 divide-y divide-rule-subtle border-y border-rule sm:mt-4">
                  {product.details.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-1 gap-0.5 py-2.5 sm:grid-cols-12 sm:gap-4 sm:py-3"
                    >
                      <dt className="text-xs font-bold text-obsidian sm:col-span-4 sm:text-sm">
                        {spec.label}
                      </dt>
                      <dd className="text-xs text-ink-muted sm:col-span-8 sm:text-sm">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rule bg-beige p-3.5 text-xs text-ink-muted sm:mt-6 sm:gap-3 sm:p-4 sm:text-sm">
                <ShieldCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-champagne-deep sm:h-5 sm:w-5" aria-hidden="true" />
                <p>
                  No online checkout gateway is charged here. Shortlist multiple items in your bag or send a single inquiry to{' '}
                  <span className="font-bold text-obsidian">{STORE_CONFIG.whatsappNumberE164}</span>{' '}
                  for complete specifications, sizing, and pricing confirmation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section aria-labelledby="heading-related" className="bg-beige py-7 sm:py-14 lg:py-18">
          <div className="kj-container">
            <div className="flex items-end justify-between gap-4">
              <h2
                id="heading-related"
                className="text-xl font-bold text-obsidian sm:text-3xl"
              >
                You may also appreciate
              </h2>
              <Link
                to="/shop"
                className="text-xs font-bold text-champagne-deep underline underline-offset-4 hover:text-rose-deep sm:text-sm"
              >
                View all
              </Link>
            </div>

            <div className="no-scrollbar -mx-3.5 mt-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-3.5 pb-1 md:mx-0 md:mt-8 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
              {relatedProducts.map((rel) => (
                <div
                  key={rel.id}
                  className="w-[46.5%] min-w-[158px] shrink-0 snap-start md:w-auto md:min-w-0"
                >
                  <ProductCard product={rel} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sticky Mobile Action Bar above Bottom Dock */}
      <div
        className="fixed inset-x-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-240 border-t border-rule bg-ivory/96 px-3.5 py-2 shadow-[0_-6px_20px_rgba(16,24,40,0.06)] backdrop-blur-md lg:hidden"
        role="region"
        aria-label="Quick product actions"
      >
        <div className="mx-auto flex max-w-lg items-center gap-2">
          <button
            type="button"
            onClick={() => addToCart(product.id, quantity)}
            className="bg-giva-berry inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full px-4 text-xs font-bold text-white shadow-xs transition-opacity hover:opacity-95"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add to Bag ({quantity})</span>
          </button>
          <a
            href={buildProductEnquiryUrl(product)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-whatsapp px-4 text-xs font-bold text-whatsapp-ink transition-colors hover:bg-whatsapp-hover"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}