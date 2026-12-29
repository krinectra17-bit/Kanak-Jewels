import { Heart, MessageCircle, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import type { Product } from '../../types/product';
import { buildProductEnquiryUrl, formatCurrency } from '../../utils/whatsapp';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addToCart, isWishlisted, toggleWishlist, cart } = useStore();
  const saved = isWishlisted(product.id);
  const inBagItem = cart.find((entry) => entry.product.id === product.id);
  const primaryImage = product.images[0];
  const isTallPortrait = primaryImage.height > primaryImage.width * 1.25;
  const badgeLabel = product.isBestSeller ? 'Bestseller' : product.isNewArrival ? 'New Launch' : null;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-rule-subtle bg-ivory transition-all duration-300 hover:border-champagne/70 hover:shadow-(--shadow-card)">
      <div className="relative overflow-hidden bg-surface-soft">
        <Link
          to={`/product/${product.slug}`}
          className="block aspect-square w-full overflow-hidden sm:aspect-4/5"
          aria-label={`View ${product.name}`}
        >
          <img
            src={primaryImage.src}
            alt={primaryImage.alt}
            width={primaryImage.width}
            height={primaryImage.height}
            loading={priority ? 'eager' : 'eager'}
            className={`h-full w-full object-cover transition-transform duration-700 ease-(--ease-luxury) group-hover:scale-[1.045] ${
              isTallPortrait ? 'object-[50%_38%]' : 'object-center'
            }`}
          />
        </Link>

        {badgeLabel && (
          <span className="bg-giva-pill pointer-events-none absolute top-2 left-0 rounded-r-full px-2 py-0.5 text-[9.5px] font-bold tracking-[0.06em] uppercase text-white shadow-xs sm:top-3 sm:px-3 sm:text-[11px]">
            {badgeLabel}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
          }
          aria-pressed={saved}
          className="absolute top-2 right-2 inline-flex h-7.5 w-9 items-center justify-center rounded-full border border-rose-border bg-ivory/95 text-champagne-deep shadow-xs transition-all duration-200 hover:scale-105 hover:border-champagne-deep hover:bg-ivory sm:top-3 sm:right-3 sm:h-8.5 sm:w-10.5"
        >
          <Heart
            className={`h-3.5 w-3.5 sm:h-4.5 sm:w-4.5 ${
              saved ? 'fill-champagne-deep text-champagne-deep' : 'text-champagne-deep'
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-2 p-2.5 sm:gap-3.5 sm:p-4">
        <Link to={`/product/${product.slug}`} className="block min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[10px] font-bold tracking-[0.04em] uppercase text-ink-subtle sm:text-xs">
              {product.categoryLabel}
            </p>
          </div>
          <h3 className="mt-0.5 line-clamp-2 text-[13.5px] font-bold leading-snug text-obsidian transition-colors duration-200 group-hover:text-champagne-deep sm:mt-1.5 sm:text-[1.0625rem]">
            {product.name}
          </h3>
          <p className="mt-1 truncate text-[11.5px] font-bold text-champagne-deep sm:mt-1.5 sm:text-sm">
            {product.price !== null
              ? formatCurrency(product.price, product.currency)
              : 'Enquire on WhatsApp'}
          </p>
        </Link>

        <div className="flex items-center gap-1.5 pt-0.5 sm:gap-2 sm:pt-1">
          <button
            type="button"
            onClick={() => addToCart(product.id, 1)}
            className={`inline-flex h-8.5 min-w-0 flex-1 items-center justify-center gap-1 rounded-full border px-2 text-[11.5px] font-bold transition-all duration-200 sm:h-10.5 sm:gap-2 sm:px-3.5 sm:text-[13px] ${
              inBagItem
                ? 'bg-giva-berry border-transparent text-white hover:opacity-95'
                : 'border-rose-border bg-ivory text-champagne-deep hover:border-champagne-deep hover:bg-champagne-deep hover:text-white'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
            <span className="truncate whitespace-nowrap">
              {inBagItem ? `In Bag (${inBagItem.quantity})` : 'Add to Bag'}
            </span>
          </button>

          <a
            href={buildProductEnquiryUrl(product)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
            className="inline-flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full border border-rule-subtle bg-ivory text-whatsapp transition-colors duration-200 hover:border-whatsapp hover:bg-whatsapp hover:text-white sm:h-10.5 sm:w-10.5"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}