import { Heart, Menu, Search, ShoppingBag } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { STORE_CONFIG } from '../../data/storeConfig';
import { useStore } from '../../context/StoreContext';

const NAV_LINKS = [
  { label: 'Catalogue', to: '/shop' },
  { label: 'Necklaces', to: '/shop?category=necklace-sets' },
  { label: 'Pendants', to: '/shop?category=pendants' },
  { label: 'Bangles', to: '/shop?category=bangles' },
  { label: 'Our Story', to: '/#brand-story' },
];

export function Navbar() {
  const { cartCount, wishlistCount, openCart, openSearch, openMobileMenu } = useStore();

  return (
    <header className="sticky top-0 z-300 border-b border-rule-subtle bg-ivory/96 backdrop-blur-xl transition-colors duration-200">
      <div className="kj-container flex h-14 items-center justify-between gap-2 sm:h-16 sm:gap-4 lg:h-19">
        {/* Left: Mobile menu button / Desktop links */}
        <div className="flex items-center gap-1.5 sm:gap-2 lg:flex-1">
          <button
            type="button"
            onClick={openMobileMenu}
            aria-label="Open navigation menu"
            className="inline-flex h-9.5 w-9.5 items-center justify-center rounded-full text-obsidian transition-colors duration-150 hover:bg-beige sm:h-11 sm:w-11 lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <nav aria-label="Primary Navigation" className="hidden lg:flex lg:items-center lg:gap-7">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                className="relative whitespace-nowrap py-1 text-[14px] font-bold tracking-[0.015em] text-obsidian transition-colors duration-150 after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:origin-right after:scale-x-0 after:bg-champagne after:transition-transform after:duration-300 hover:text-champagne hover:after:origin-left hover:after:scale-x-100"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Center: KANAK JEWELS crisp wordmark */}
        <div className="flex min-w-0 shrink-0 justify-center">
          <Link
            to="/"
            aria-label={`${STORE_CONFIG.brandTitleCase} Home`}
            className="group inline-flex items-center gap-1.5 whitespace-nowrap py-1 text-obsidian"
          >
            <span className="font-display text-[1.0625rem] font-semibold leading-none tracking-[0.11em] transition-colors duration-150 group-hover:text-champagne-deep min-[400px]:text-[1.2rem] min-[400px]:tracking-[0.14em] sm:text-[1.75rem] sm:tracking-[0.18em]">
              {STORE_CONFIG.brandName}
            </span>
          </Link>
        </div>

        {/* Right: Search pill, Saved Wishlist, Bag */}
        <div className="flex items-center justify-end gap-1 sm:gap-2.5 lg:flex-1">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search jewellery catalogue"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-obsidian transition-colors duration-150 hover:border-rule hover:bg-beige sm:h-10 sm:w-auto sm:gap-2 sm:border-rule sm:bg-beige/70 sm:px-3.5"
          >
            <Search className="h-[17px] w-[17px] text-champagne-deep" aria-hidden="true" />
            <span className="hidden text-[13px] font-bold text-ink-muted xl:inline">Search</span>
          </button>

          <Link
            to="/wishlist"
            aria-label={`Saved wishlist (${wishlistCount} items)`}
            className="relative hidden h-10 items-center gap-1.5 rounded-full px-3 text-obsidian transition-colors duration-150 hover:bg-beige sm:inline-flex"
          >
            <Heart className="h-[18px] w-[18px] text-champagne-deep" aria-hidden="true" />
            <span className="hidden text-[13px] font-bold xl:inline">Saved</span>
            {wishlistCount > 0 && (
              <span className="tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-champagne-wash px-1.5 text-xs font-bold text-rose-deep">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="bg-giva-berry relative inline-flex h-9 items-center gap-1 rounded-full px-2.5 text-white shadow-xs transition-opacity duration-150 hover:opacity-95 sm:h-10.5 sm:gap-2 sm:px-4"
          >
            <ShoppingBag className="h-4 w-4 sm:h-[17px] sm:w-[17px]" aria-hidden="true" />
            <span className="hidden text-[13px] font-bold sm:inline">Bag</span>
            <span className="tabular-nums inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-white px-1 text-[11px] font-bold text-rose-deep sm:h-5 sm:min-w-5 sm:px-1.5 sm:text-xs">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}