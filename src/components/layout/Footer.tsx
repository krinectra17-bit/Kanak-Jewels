import { MessageCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { CATEGORIES, COLLECTIONS, STORE_CONFIG } from '../../data/storeConfig';
import { useStore } from '../../context/StoreContext';
import { buildConciergeChatUrl } from '../../utils/whatsapp';

export function Footer() {
  const { openCart, openSearch } = useStore();
  const { pathname } = useLocation();
  const hasStickyProductBar = pathname.startsWith('/product/');

  return (
    <footer className={hasStickyProductBar ? 'pb-30 lg:pb-0' : 'pb-20 lg:pb-0'}>
      {/* Pre-Footer GIVA Soft Blush Concierge Bar */}
      <div className="border-t border-rule bg-champagne-wash py-5 sm:py-9">
        <div className="kj-container flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-champagne-deep sm:text-xs">
              Personal Concierge Desk
            </p>
            <h2 className="mt-0.5 text-lg font-bold text-obsidian sm:mt-1 sm:text-2xl">
              Know more about {STORE_CONFIG.brandTitleCase} styling &amp; sizing
            </h2>
          </div>

          <a
            href={buildConciergeChatUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-champagne bg-ivory px-4 text-xs font-bold text-champagne-deep transition-colors duration-150 hover:bg-champagne-deep hover:text-white sm:h-11 sm:px-5 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp {STORE_CONFIG.whatsappNumberE164}</span>
          </a>
        </div>
      </div>

      {/* Main Neutral GIVA Light-Gray Footer */}
      <div className="bg-footer text-obsidian border-t border-rule-subtle">
        <div className="kj-container py-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-2 gap-6 border-b border-rule-subtle pb-8 sm:gap-8 lg:grid-cols-12 lg:pb-10">
            {/* Brand Mast */}
            <div className="col-span-2 lg:col-span-5">
              <Link
                to="/"
                className="inline-block font-display text-2xl font-semibold tracking-[0.16em] text-obsidian sm:text-3xl"
              >
                {STORE_CONFIG.brandName}
              </Link>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted sm:mt-3 sm:text-[15px]">
                Curated necklaces, pendants, and floral designer bangles presented with personal guidance from selection to doorstep delivery.
              </p>

              <div className="mt-4 max-w-sm rounded-2xl border border-champagne/70 bg-ivory p-3.5 shadow-xs sm:mt-6 sm:p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-champagne-deep sm:text-xs">
                  Direct WhatsApp Ordering
                </p>
                <p className="mt-1 text-xs text-ink-muted sm:text-sm">
                  Confirm live availability, sizing, and delivery without online checkout gateways.
                </p>
                <a
                  href={buildConciergeChatUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-giva-berry mt-2.5 inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-bold text-white transition-opacity hover:opacity-95 sm:mt-3 sm:h-10 sm:gap-2"
                >
                  <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>Message Concierge</span>
                </a>
              </div>
            </div>

            {/* Categories */}
            <div className="col-span-1 lg:col-span-2">
              <h3 className="text-sm font-bold text-obsidian sm:text-base">Quick Links</h3>
              <ul className="mt-2.5 space-y-2 text-sm sm:mt-4 sm:space-y-2.5 sm:text-[15px]">
                <li>
                  <Link
                    to="/shop"
                    className="text-ink-muted transition-colors duration-150 hover:text-champagne-deep"
                  >
                    All Jewellery
                  </Link>
                </li>
                {CATEGORIES.map((category) => (
                  <li key={category.id}>
                    <Link
                      to={`/shop?category=${category.id}`}
                      className="text-ink-muted transition-colors duration-150 hover:text-champagne-deep"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Collections & House */}
            <div className="col-span-1 lg:col-span-2">
              <h3 className="text-sm font-bold text-obsidian sm:text-base">Collections</h3>
              <ul className="mt-2.5 space-y-2 text-sm sm:mt-4 sm:space-y-2.5 sm:text-[15px]">
                {COLLECTIONS.map((col) => (
                  <li key={col.id}>
                    <Link
                      to={`/shop?collection=${col.id}`}
                      className="text-ink-muted transition-colors duration-150 hover:text-champagne-deep"
                    >
                      {col.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/#brand-story"
                    className="text-ink-muted transition-colors duration-150 hover:text-champagne-deep"
                  >
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link
                    to="/wishlist"
                    className="text-ink-muted transition-colors duration-150 hover:text-champagne-deep"
                  >
                    Saved Wishlist
                  </Link>
                </li>
              </ul>
            </div>

            {/* Client Concierge */}
            <div className="col-span-2 lg:col-span-3">
              <h3 className="text-sm font-bold text-obsidian sm:text-base">Client Services</h3>
              <ul className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:mt-4 sm:grid-cols-1 sm:space-y-2.5 sm:gap-y-0 sm:text-[15px]">
                <li>
                  <button
                    type="button"
                    onClick={openCart}
                    className="text-left text-ink-muted transition-colors duration-150 hover:text-champagne-deep"
                  >
                    Open Shopping Bag
                  </button>
                </li>
                <li>
                  <Link
                    to="/cart"
                    className="text-ink-muted transition-colors duration-150 hover:text-champagne-deep"
                  >
                    WhatsApp Checkout Page
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={openSearch}
                    className="text-left text-ink-muted transition-colors duration-150 hover:text-champagne-deep"
                  >
                    Search Catalogue
                  </button>
                </li>
                <li>
                  <a
                    href={buildConciergeChatUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-muted transition-colors duration-150 hover:text-champagne-deep"
                  >
                    Request Pricing &amp; Sizing
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-7 sm:text-sm">
            <p>© 2026 {STORE_CONFIG.brandTitleCase}. Orders confirmed personally via WhatsApp concierge.</p>
            <p>Exclusive catalogue curated by {STORE_CONFIG.brandTitleCase}.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}