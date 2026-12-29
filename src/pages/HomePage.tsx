import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Camera,
  Gem,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/common/SeoHead';
import { ProductCard } from '../components/product/ProductCard';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, COLLECTIONS, STORE_CONFIG } from '../data/storeConfig';
import { buildConciergeChatUrl } from '../utils/whatsapp';

const HERO_HALLMARKS = [
  { label: 'Genuine Seller', detail: 'Verified pieces', Icon: ShieldCheck },
  { label: 'Unique Designs', detail: 'Curated drops', Icon: Gem },
  { label: 'Concierge', detail: 'Direct WhatsApp', Icon: MessageCircle },
];

const DISTINCTION_BAR = [
  { label: 'Genuine Seller', Icon: ShieldCheck },
  { label: 'Real Studio Photos', Icon: Camera },
  { label: 'Curated Finishing', Icon: Sparkles },
  { label: 'Direct WhatsApp Care', Icon: MessageCircle },
];

const TRUST_HIGHLIGHTS = [
  {
    title: 'Authentic Piece Photography',
    description:
      'Every piece shown in our storefront is photographed from our actual inventory—never replaced with generic stock visuals.',
    Icon: Camera,
  },
  {
    title: 'Curated Small-Batch Drops',
    description:
      'Selected necklace sets, sculpted pendants, and filigree bangles chosen for balanced proportion and versatile styling.',
    Icon: Award,
  },
  {
    title: 'Concierge Pricing & Clarity',
    description:
      'Enquire directly via WhatsApp for confirmed current pricing, close-up videos, and personal occasion styling.',
    Icon: MessageCircle,
  },
  {
    title: 'Boutique Order Confirmation',
    description:
      'Each order summary is personally verified on WhatsApp before dispatch—with zero automated guesswork.',
    Icon: PackageCheck,
  },
];

export function HomePage() {
  const { products } = useStore();

  const newArrivals = products.filter((p) => p.isNewArrival);
  const bestSellers = products.filter((p) => p.isBestSeller);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'JewelryStore',
    name: STORE_CONFIG.brandName,
    description: STORE_CONFIG.tagline,
    telephone: STORE_CONFIG.whatsappNumberE164,
    url: typeof window !== 'undefined' ? window.location.origin : 'https://kanakjewels.com',
  };

  return (
    <>
      <SeoHead
        title={`${STORE_CONFIG.brandName} — Curated Fine Jewellery`}
        description="Explore Kanak Jewels: rose-blush refined showcase of corded necklace sets, sculpted silver pendants, ruby drop sets, and floral bangles with direct WhatsApp concierge ordering."
        canonicalPath="/"
        ogImage="/images/products/royal-multicolour-necklace-set-main.jpg"
        jsonLd={jsonLd}
      />

      {/* 3. Luxury Brand Campaign Hero (Light GIVA White + Rose-Blush Editorial) */}
      <section
        aria-label="Hero showcase"
        className="relative overflow-hidden border-b border-rule bg-ivory bg-[radial-gradient(ellipse_at_76%_24%,var(--color-champagne-wash)_0%,transparent_58%)]"
      >
        <div className="kj-container py-4 sm:py-10 lg:py-14">
          <div className="grid grid-cols-1 items-center gap-4 sm:gap-7 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <span className="border-gold-hairline bg-giva-blush-pill inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-[0.12em] uppercase text-rose-deep sm:gap-2 sm:px-3.5 sm:py-1 sm:text-[11px] sm:tracking-[0.14em]">
                <Sparkles className="h-3 w-3 text-champagne-deep sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                Maison Kanak · Signature Editions
              </span>

              <h1 className="mt-2.5 max-w-[16ch] text-[1.78rem] leading-[1.08] font-black tracking-[-0.025em] text-obsidian sm:mt-4 sm:text-[clamp(2.15rem,4vw,3.75rem)]">
                Adornments crafted for{' '}
                <span className="font-display font-normal italic text-champagne-deep">
                  quiet brilliance.
                </span>
              </h1>

              <p className="mt-2.5 max-w-[46ch] text-[13.5px] leading-snug text-ink-muted sm:mt-4 sm:text-[16px] sm:leading-relaxed">
                <span className="sm:hidden">
                  Curated necklace sets, sculpted pendants, and floral bangles with direct WhatsApp concierge ordering.
                </span>
                <span className="hidden sm:inline">
                  Thoughtfully curated necklace sets, sculpted pendants, and openwork bangles
                  sourced directly from our boutique inventory—paired with personal WhatsApp styling
                  and concierge ordering.
                </span>
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <Link
                  to="/shop"
                  className="bg-giva-berry inline-flex h-10.5 items-center justify-center gap-1.5 rounded-full px-3 text-[12.5px] font-bold tracking-[0.015em] text-white shadow-(--shadow-card) transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-95 sm:h-auto sm:gap-2 sm:px-7 sm:py-3.5 sm:text-[14px] sm:tracking-[0.02em]"
                >
                  <span>Explore Catalogue</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                </Link>

                <a
                  href={buildConciergeChatUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10.5 items-center justify-center gap-1.5 rounded-full border border-rose-border bg-ivory px-3 text-[12.5px] font-bold tracking-[0.015em] text-champagne-deep transition-colors duration-200 hover:bg-beige sm:h-auto sm:gap-2 sm:px-6 sm:py-3.5 sm:text-[14px] sm:tracking-[0.02em]"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span className="sm:hidden">WhatsApp</span>
                  <span className="hidden sm:inline">WhatsApp Concierge</span>
                </a>
              </div>

              {/* Signature House Hallmarks */}
              <div className="mt-3.5 grid grid-cols-3 gap-1.5 sm:mt-7 sm:gap-3">
                {HERO_HALLMARKS.map(({ label, detail, Icon }) => (
                  <div
                    key={label}
                    className="rounded-lg border border-rule bg-beige/70 px-2 py-1.5 sm:rounded-xl sm:px-3.5 sm:py-2.5"
                  >
                    <div className="flex items-center gap-1 text-champagne-deep sm:gap-1.5">
                      <Icon className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      <span className="truncate text-[10px] font-bold tracking-[0.01em] text-obsidian sm:text-[12px] sm:tracking-[0.02em]">
                        {label}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[9.5px] text-ink-muted sm:text-[11px]">
                      {detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Campaign Visual (Editorial Sculptural Brand Artwork Only) */}
            <motion.div
              initial={{ opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <figure className="relative overflow-hidden rounded-xl border border-rule bg-surface-soft shadow-(--shadow-card) sm:rounded-2xl">
                <img
                  src="/images/hero/kanak-giva-campaign.webp"
                  alt="Kanak Jewels luxury campaign sculptural rose-gold ribbon installation draped with blush silk over veined alabaster marble"
                  width={1152}
                  height={864}
                  fetchPriority="high"
                  loading="eager"
                  className="aspect-16/10 w-full object-cover object-center sm:aspect-4/3"
                />
                <figcaption className="pointer-events-none absolute bottom-2.5 left-2.5 sm:bottom-4 sm:left-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-rose-border/70 bg-ivory/90 px-3 py-1 text-[9.5px] font-bold tracking-[0.12em] uppercase text-obsidian shadow-xs backdrop-blur-md sm:px-3.5 sm:py-1.5 sm:text-[11px] sm:tracking-[0.14em]">
                    Maison Kanak · Signature Atelier
                  </span>
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Distinction Strip (GIVA Rose-Berry Signature Ribbon) */}
      <section aria-label="Brand assurances" className="bg-giva-berry text-white">
        <div className="kj-container grid grid-cols-2 divide-x divide-y divide-white/15 sm:divide-y-0 lg:grid-cols-4">
          {DISTINCTION_BAR.map(({ label, Icon }) => (
            <div key={label} className="flex items-center justify-center gap-1.5 px-2 py-2.5 sm:gap-2.5 sm:px-3 sm:py-3.5">
              <Icon className="h-3.5 w-3.5 shrink-0 text-champagne-bright sm:h-4 sm:w-4" aria-hidden="true" />
              <span className="text-[10px] font-bold tracking-[0.04em] uppercase sm:text-[12px] sm:tracking-[0.06em]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Shop by Categories */}
      <section id="categories" className="bg-ivory py-7 sm:py-14">
        <div className="kj-container">
          <div className="flex items-end justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-champagne-deep sm:text-[11px]">
                Explore by Silhouette
              </span>
              <h2 className="mt-0.5 text-[1.35rem] font-black tracking-[-0.02em] text-obsidian sm:mt-1 sm:text-[clamp(1.5rem,2.4vw,2.15rem)]">
                Shop by Categories
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-rose-border bg-ivory px-3 py-1.5 text-[11px] font-bold tracking-[0.03em] text-champagne-deep transition-colors duration-150 hover:bg-beige sm:gap-1.5 sm:px-4 sm:py-2 sm:text-[12px]"
            >
              <span>All Pieces</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-5 lg:grid-cols-4">
            {CATEGORIES.map((category) => {
              const count = products.filter((p) => p.categoryId === category.id).length;
              const isTallPortrait = category.imageHeight > category.imageWidth * 1.25;

              return (
                <Link
                  key={category.id}
                  to={`/shop?category=${category.id}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-rule-subtle bg-ivory p-2 transition-all duration-300 hover:border-champagne/70 hover:shadow-(--shadow-card) sm:p-3"
                >
                  <div className="aspect-square w-full overflow-hidden rounded-lg bg-surface-soft">
                    <img
                      src={category.image}
                      alt={category.imageAlt}
                      width={category.imageWidth}
                      height={category.imageHeight}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-transform duration-700 ease-(--ease-luxury) group-hover:scale-[1.05] ${
                        isTallPortrait ? 'object-[50%_38%]' : 'object-center'
                      }`}
                    />
                  </div>

                  <div className="px-1 pt-2 pb-0.5 text-center sm:pt-3 sm:pb-1">
                    <h3 className="text-[13px] font-bold text-obsidian transition-colors group-hover:text-champagne-deep sm:text-[16px]">
                      {category.name}
                    </h3>
                    <p className="mt-0.5 text-[10.5px] font-bold tracking-[0.04em] text-champagne-deep sm:text-[12px]">
                      {count} {count === 1 ? 'Design' : 'Designs'}
                    </p>
                    <p className="mt-1 hidden line-clamp-2 text-[12px] text-ink-muted sm:block">
                      {category.subtitle}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. New Arrivals (Rose-Blush Canvas · Smooth Mobile Snap Rail) */}
      <section aria-labelledby="new-arrivals-heading" className="border-t border-rule bg-beige py-7 sm:py-14">
        <div className="kj-container">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-champagne-deep sm:text-[11px]">
                Fresh from the Boutique
              </span>
              <h2
                id="new-arrivals-heading"
                className="mt-0.5 text-[1.35rem] font-black tracking-[-0.02em] text-obsidian sm:mt-1 sm:text-[clamp(1.5rem,2.4vw,2.15rem)]"
              >
                New Arrivals
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-rose-border bg-ivory px-3 py-1.5 text-[11px] font-bold text-champagne-deep transition-colors hover:bg-beige-deep/50 sm:gap-1.5 sm:px-4 sm:py-2 sm:text-[12px]"
            >
              See All
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="no-scrollbar -mx-3.5 mt-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-3.5 pb-1 md:mx-0 md:mt-6 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
            {newArrivals.map((product, index) => (
              <div
                key={product.id}
                className="w-[46.5%] min-w-[158px] shrink-0 snap-start md:w-auto md:min-w-0"
              >
                <ProductCard product={product} priority={index < 3} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Collections (GIVA Soft Blush Editorial Surface) */}
      <section
        aria-labelledby="featured-collections-heading"
        className="border-y border-rule bg-linear-to-b from-[#FFF8FA] via-[#FFEBF0] to-[#FCE4EA] py-7 sm:py-14"
      >
        <div className="kj-container">
          <div className="text-center">
            <span className="border-gold-hairline bg-ivory inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase text-rose-deep sm:px-3.5 sm:py-1 sm:text-[11px]">
              Curated Directions
            </span>
            <h2
              id="featured-collections-heading"
              className="mt-2 text-[1.35rem] font-black tracking-[-0.02em] text-obsidian sm:mt-2.5 sm:text-[clamp(1.5rem,2.5vw,2.2rem)]"
            >
              Featured Collections
            </h2>
            <p className="mx-auto mt-1.5 hidden max-w-[52ch] text-[14px] text-ink-muted sm:mt-2 sm:block sm:text-[15px]">
              Two distinct aesthetic chapters—from vibrant ceremonial accents to understated silver silhouettes.
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-7 sm:gap-5 lg:grid-cols-2 lg:gap-7">
            {COLLECTIONS.map((collection, index) => (
              <article
                key={collection.id}
                className="group overflow-hidden rounded-2xl border border-rose-border/70 bg-ivory p-3 shadow-(--shadow-card) transition-transform duration-300 hover:-translate-y-0.5 sm:p-6"
              >
                <div className="flex items-center gap-3.5 sm:grid sm:grid-cols-12 sm:gap-5">
                  <div className="w-24 shrink-0 sm:col-span-5 sm:w-full">
                    <div className="aspect-square overflow-hidden rounded-xl bg-surface-soft">
                      <img
                        src={collection.heroImage}
                        alt={collection.heroImageAlt}
                        width={collection.imageWidth}
                        height={collection.imageHeight}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-(--ease-luxury) group-hover:scale-[1.05]"
                      />
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col items-start sm:col-span-7">
                    <span className="bg-giva-pill rounded-full px-2.5 py-0.5 text-[9.5px] font-bold tracking-[0.12em] uppercase text-white sm:px-3 sm:py-1 sm:text-[10px]">
                      Edition 0{index + 1}
                    </span>
                    <h3 className="mt-1.5 text-[16px] font-black tracking-[-0.015em] text-obsidian sm:mt-3 sm:text-[22px]">
                      {collection.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-ink-muted sm:mt-2 sm:line-clamp-none sm:text-[14px] sm:leading-relaxed">
                      {collection.summary}
                    </p>
                    <Link
                      to={`/shop?collection=${collection.id}`}
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-rose-border bg-beige px-3.5 py-1.5 text-[11px] font-bold tracking-[0.04em] uppercase text-champagne-deep transition-colors duration-200 hover:bg-champagne-deep hover:text-white sm:mt-4 sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[12px]"
                    >
                      <span>Explore</span>
                      <span className="hidden sm:inline">Collection</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Best Sellers (Smooth Mobile Snap Rail) */}
      <section aria-labelledby="best-sellers-heading" className="bg-ivory py-7 sm:py-14">
        <div className="kj-container">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-champagne-deep sm:text-[11px]">
                Client Favourites
              </span>
              <h2
                id="best-sellers-heading"
                className="mt-0.5 text-[1.35rem] font-black tracking-[-0.02em] text-obsidian sm:mt-1 sm:text-[clamp(1.5rem,2.4vw,2.15rem)]"
              >
                Best Sellers
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-rose-border bg-ivory px-3 py-1.5 text-[11px] font-bold text-champagne-deep transition-colors hover:bg-beige sm:gap-1.5 sm:px-4 sm:py-2 sm:text-[12px]"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="no-scrollbar -mx-3.5 mt-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-3.5 pb-1 md:mx-0 md:mt-6 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
            {bestSellers.map((product) => (
              <div
                key={product.id}
                className="w-[46.5%] min-w-[158px] shrink-0 snap-start md:w-auto md:min-w-0"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Brand Story */}
      <section id="brand-story" className="border-t border-rule bg-beige py-7 sm:py-14">
        <div className="kj-container">
          <div className="grid grid-cols-1 items-center gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-rule bg-surface-soft shadow-(--shadow-card) sm:rounded-2xl">
                <img
                  src="/images/products/silver-floral-designer-bangles-detail-1.webp"
                  alt="Macro studio study of floral openwork silver filigree bangle craftsmanship"
                  width={900}
                  height={900}
                  loading="lazy"
                  className="aspect-4/3 w-full object-cover sm:aspect-square"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="border-gold-hairline bg-ivory inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase text-rose-deep sm:px-3.5 sm:py-1 sm:text-[11px]">
                The Kanak Philosophy
              </span>
              <h2 className="mt-2.5 text-[1.45rem] leading-tight font-black tracking-[-0.02em] text-obsidian sm:mt-3 sm:text-[clamp(1.6rem,2.6vw,2.35rem)]">
                Fine aesthetics met with personal boutique concierge service.
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-ink-muted sm:mt-4 sm:text-[16px]">
                At {STORE_CONFIG.brandName}, every piece begins with unhurried curation rather
                than mass-produced catalogues. Rather than listing approximate estimates, we invite
                you to review exact boutique pieces and confirm availability, sizing, and pricing
                directly on WhatsApp.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <a
                  href={buildConciergeChatUrl(
                    `Hello ${STORE_CONFIG.brandName}, I would like styling advice from your boutique.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-giva-berry inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-3 text-[12px] font-bold tracking-[0.02em] text-white shadow-(--shadow-subtle) transition-opacity hover:opacity-95 sm:h-auto sm:gap-2 sm:px-6 sm:py-3 sm:text-[13px] sm:tracking-[0.03em]"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>Consult Concierge</span>
                </a>
                <Link
                  to="/shop"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-rose-border bg-ivory px-3 text-[12px] font-bold tracking-[0.02em] text-champagne-deep transition-colors hover:bg-beige-deep/40 sm:h-auto sm:gap-2 sm:px-6 sm:py-3 sm:text-[13px] sm:tracking-[0.03em]"
                >
                  Browse Collection
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Trust & Quality Highlights */}
      <section aria-label="Quality and trust commitments" className="border-t border-rule bg-ivory py-7 sm:py-14">
        <div className="kj-container">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {TRUST_HIGHLIGHTS.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="flex flex-col rounded-xl border border-rule bg-beige/60 p-3.5 transition-colors duration-200 hover:border-champagne/60 sm:rounded-2xl sm:p-6"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-beige-deep text-champagne-deep sm:h-11 sm:w-11">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-2.5 text-[13.5px] leading-snug font-bold text-obsidian sm:mt-4 sm:text-[16px]">
                  {title}
                </h3>
                <p className="mt-1 line-clamp-3 text-[11.5px] leading-snug text-ink-muted sm:mt-1.5 sm:line-clamp-none sm:text-[13px] sm:leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
