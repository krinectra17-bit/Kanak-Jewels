import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { STORE_CONFIG } from '../data/storeConfig';
import { productRepository } from '../services/productRepository';
import type { CartItem, OrderCustomerDetails, Product } from '../types/product';
import type { ResolvedCartItem } from '../utils/whatsapp';

interface StoreContextValue {
  products: Product[];
  refreshProducts: () => void;
  cart: ResolvedCartItem[];
  cartCount: number;
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  wishlistIds: string[];
  wishlistProducts: Product[];
  wishlistCount: number;
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
  customerDetails: OrderCustomerDetails;
  setCustomerDetails: React.Dispatch<React.SetStateAction<OrderCustomerDetails>>;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  isMobileMenuOpen: boolean;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function safeReadStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

const DEFAULT_CUSTOMER: OrderCustomerDetails = {
  name: '',
  phone: '',
  address: '',
  notes: '',
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() => productRepository.getAll());
  const [rawCart, setRawCart] = useState<CartItem[]>(() =>
    safeReadStorage<CartItem[]>(STORE_CONFIG.storageKeys.cart, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    safeReadStorage<string[]>(STORE_CONFIG.storageKeys.wishlist, [])
  );
  const [customerDetails, setCustomerDetails] = useState<OrderCustomerDetails>(() =>
    safeReadStorage<OrderCustomerDetails>(STORE_CONFIG.storageKeys.customer, DEFAULT_CUSTOMER)
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const refreshProducts = useCallback(() => {
    setProducts(productRepository.getAll());
  }, []);

  useEffect(() => {
    safeWriteStorage(STORE_CONFIG.storageKeys.cart, rawCart);
  }, [rawCart]);

  useEffect(() => {
    safeWriteStorage(STORE_CONFIG.storageKeys.wishlist, wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    safeWriteStorage(STORE_CONFIG.storageKeys.customer, customerDetails);
  }, [customerDetails]);

  // Body scroll lock when any overlay drawer/modal is active
  useEffect(() => {
    const hasOverlay = isCartOpen || isSearchOpen || isMobileMenuOpen;
    if (hasOverlay) {
      const previous = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = previous;
      };
    }
    return undefined;
  }, [isCartOpen, isSearchOpen, isMobileMenuOpen]);

  const productMap = useMemo(() => {
    const map = new Map<string, Product>();
    for (const p of products) {
      map.set(p.id, p);
    }
    return map;
  }, [products]);

  const cart = useMemo<ResolvedCartItem[]>(() => {
    return rawCart
      .map((item) => {
        const product = productMap.get(item.productId);
        if (!product) return null;
        return {
          product,
          quantity: Math.max(1, item.quantity),
          addedAt: item.addedAt,
        };
      })
      .filter((entry): entry is ResolvedCartItem => entry !== null);
  }, [rawCart, productMap]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const wishlistProducts = useMemo(
    () =>
      wishlistIds
        .map((id) => productMap.get(id))
        .filter((item): item is Product => item !== undefined),
    [wishlistIds, productMap]
  );

  const wishlistCount = wishlistProducts.length;

  const addToCart = useCallback((productId: string, quantity = 1) => {
    const safeQty = Math.max(1, Math.floor(quantity));
    setRawCart((prev) => {
      const idx = prev.findIndex((entry) => entry.productId === productId);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: next[idx].quantity + safeQty,
        };
        return next;
      }
      return [
        ...prev,
        {
          productId,
          quantity: safeQty,
          addedAt: new Date().toISOString(),
        },
      ];
    });
    setIsSearchOpen(false);
    setIsMobileMenuOpen(false);
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setRawCart((prev) => prev.filter((entry) => entry.productId !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setRawCart((prev) => prev.filter((entry) => entry.productId !== productId));
      return;
    }
    setRawCart((prev) =>
      prev.map((entry) =>
        entry.productId === productId
          ? { ...entry, quantity: Math.floor(quantity) }
          : entry
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setRawCart([]);
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const toggleWishlist = useCallback((productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const openCart = useCallback(() => {
    setIsSearchOpen(false);
    setIsMobileMenuOpen(false);
    setIsCartOpen(true);
  }, []);

  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const openSearch = useCallback(() => {
    setIsCartOpen(false);
    setIsMobileMenuOpen(false);
    setIsSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const openMobileMenu = useCallback(() => {
    setIsCartOpen(false);
    setIsSearchOpen(false);
    setIsMobileMenuOpen(true);
  }, []);

  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  const value = useMemo<StoreContextValue>(
    () => ({
      products,
      refreshProducts,
      cart,
      cartCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      wishlistIds,
      wishlistProducts,
      wishlistCount,
      isWishlisted,
      toggleWishlist,
      customerDetails,
      setCustomerDetails,
      isCartOpen,
      openCart,
      closeCart,
      isSearchOpen,
      openSearch,
      closeSearch,
      isMobileMenuOpen,
      openMobileMenu,
      closeMobileMenu,
    }),
    [
      products,
      refreshProducts,
      cart,
      cartCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      wishlistIds,
      wishlistProducts,
      wishlistCount,
      isWishlisted,
      toggleWishlist,
      customerDetails,
      isCartOpen,
      openCart,
      closeCart,
      isSearchOpen,
      openSearch,
      closeSearch,
      isMobileMenuOpen,
      openMobileMenu,
      closeMobileMenu,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside a StoreProvider');
  }
  return ctx;
}
