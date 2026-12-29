# Kanak Jewels — Centralized Catalog & Future Admin Architecture

## Centralized Product Schema
All product records conform to the `Product` interface in `src/types/product.ts` and are initially seeded in `src/data/products.seed.ts`.

### Pricing & Concierge Mode
- `price: number | null`: Currently `null` on all six initial pieces so no fabricated prices appear. The UI automatically displays `"Pricing on WhatsApp enquiry"` and omits order totals in WhatsApp checkout messages.
- When numeric `price` values are configured for one or more products in the future Admin Panel, `ProductCard`, `ProductDetailPage`, `CartDrawer`, and `buildOrderCheckoutMessage` automatically render currency pricing and compute exact line/order totals.

## Product Repository Abstraction (`src/services/productRepository.ts`)
Every storefront page and component consumes catalog data through `productRepository`:
- `getAll(filter)` — category, collection, search query, and sort queries
- `getBySlug(slug)` / `getById(id)`
- `getRelated(product, limit)`
- `create(input)` / `update(id, patch)` / `remove(id)`

### Integrating a Secure Admin Panel Later
1. Replace `LocalCatalogRepository` with an API/DB-backed implementation (`ApiCatalogRepository` talking to Supabase, Firebase Firestore, or a REST backend behind JWT/session authentication).
2. Protect admin routes (`/admin/*`) behind server-verified auth and expose form controls that call `productRepository.create`, `.update`, and `.remove`.
3. Upload new product images to CDN/storage and store responsive image entries matching `ProductImage`.
