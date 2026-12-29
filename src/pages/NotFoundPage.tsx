import { Link } from 'react-router-dom';
import { SeoHead } from '../components/common/SeoHead';
import { STORE_CONFIG } from '../data/storeConfig';

export function NotFoundPage() {
  return (
    <section className="kj-container py-24 text-center">
      <SeoHead
        title={`Page Not Found — ${STORE_CONFIG.brandTitleCase}`}
        description="This page could not be located. Return to Kanak Jewels to explore fine necklaces, pendants, and bangles."
      />
      <h1 className="text-4xl font-bold text-obsidian sm:text-5xl">
        Page not found
      </h1>
      <p className="mx-auto mt-3 max-w-md text-base text-ink-muted">
        The link you followed is unavailable. Return to the main showroom or browse our complete jewellery catalogue.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="bg-giva-berry inline-flex h-11 items-center rounded-full px-7 text-sm font-bold text-white hover:opacity-95"
        >
          Return Home
        </Link>
        <Link
          to="/shop"
          className="inline-flex h-11 items-center rounded-full border border-rose-border bg-ivory px-7 text-sm font-bold text-champagne-deep hover:border-champagne-deep"
        >
          Browse Catalogue
        </Link>
      </div>
    </section>
  );
}