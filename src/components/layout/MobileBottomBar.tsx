import { Heart, Home, Search, ShoppingBag, Sparkles } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';

export function MobileBottomBar() {
  const { cartCount, wishlistCount, openCart, openSearch } = useStore();

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-0 bottom-0 z-250 border-t border-rule bg-ivory/96 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid grid-cols-5">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-bold transition-colors duration-150 ${
              isActive ? 'text-champagne-deep' : 'text-obsidian'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Home className={`h-5 w-5 ${isActive ? 'stroke-[2.25]' : ''}`} aria-hidden="true" />
              <span>Home</span>
            </>
          )}
        </NavLink>

        <NavLink
          to="/shop"
          className={({ isActive }) =>
            `flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-bold transition-colors duration-150 ${
              isActive ? 'text-champagne-deep' : 'text-obsidian'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Sparkles className={`h-5 w-5 ${isActive ? 'stroke-[2.25]' : ''}`} aria-hidden="true" />
              <span>Catalogue</span>
            </>
          )}
        </NavLink>

        <button
          type="button"
          onClick={openSearch}
          className="flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-bold text-obsidian transition-colors duration-150 hover:text-champagne-deep"
        >
          <Search className="h-5 w-5" aria-hidden="true" />
          <span>Search</span>
        </button>

        <NavLink
          to="/wishlist"
          className={({ isActive }) =>
            `relative flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-bold transition-colors duration-150 ${
              isActive ? 'text-champagne-deep' : 'text-obsidian'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span className="relative">
                <Heart className={`h-5 w-5 ${isActive ? 'fill-champagne-deep/15 stroke-[2.25]' : ''}`} aria-hidden="true" />
                {wishlistCount > 0 && (
                  <span className="tabular-nums absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-champagne-wash px-1 text-[10px] font-bold text-rose-deep">
                    {wishlistCount}
                  </span>
                )}
              </span>
              <span>Saved</span>
            </>
          )}
        </NavLink>

        <button
          type="button"
          onClick={openCart}
          className="relative flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-bold text-obsidian transition-colors duration-150 hover:text-champagne-deep"
        >
          <span className="relative">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="tabular-nums absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-champagne-deep px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </span>
          <span>Bag</span>
        </button>
      </div>
    </nav>
  );
}