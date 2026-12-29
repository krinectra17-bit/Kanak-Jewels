import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { ProductImage } from '../../types/product';

interface ProductGalleryProps {
  productName: string;
  images: ProductImage[];
}

export function ProductGallery({ productName, images }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoverZooming, setIsHoverZooming] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxScale, setLightboxScale] = useState(1);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const safeIndex = Math.min(activeIndex, Math.max(0, images.length - 1));
  const activeImage = images[safeIndex];
  const isTallPortrait = activeImage.height > activeImage.width * 1.25;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
    setLightboxScale(1);
  }, [images.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % images.length);
    setLightboxScale(1);
  }, [images.length]);

  useEffect(() => {
    setActiveIndex(0);
    setIsHoverZooming(false);
    setLightboxScale(1);
  }, [productName]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isLightboxOpen, goPrev, goNext]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setOrigin({ x, y });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || images.length <= 1) return;
    const endTouch = e.changedTouches[0];
    const dx = endTouch.clientX - touchStartRef.current.x;
    const dy = endTouch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* Main Display Frame with Touch Swipe & Interactive Hover Zoom */}
      <div
        className="relative overflow-hidden rounded-xl border border-rule-subtle bg-surface-soft sm:rounded-2xl"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          onMouseEnter={() => setIsHoverZooming(true)}
          onMouseLeave={() => setIsHoverZooming(false)}
          onMouseMove={handleMouseMove}
          onClick={() => setIsLightboxOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsLightboxOpen(true);
            }
          }}
          aria-label={`Inspect ${productName} in fullscreen zoom`}
          className="relative aspect-square max-h-[43dvh] w-full cursor-zoom-in overflow-hidden sm:aspect-4/5 sm:max-h-none"
        >
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            width={activeImage.width}
            height={activeImage.height}
            loading="eager"
            fetchPriority="high"
            style={{
              transformOrigin: `${origin.x}% ${origin.y}%`,
              transform: isHoverZooming ? 'scale(1.85)' : 'scale(1)',
            }}
            className={`h-full w-full object-cover transition-transform duration-200 ease-out ${
              isTallPortrait ? 'object-[50%_40%]' : 'object-center'
            }`}
          />
        </div>

        {/* Controls Overlay */}
        <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2 sm:inset-x-3 sm:bottom-3">
          <span className="max-w-[55%] truncate rounded-full border border-rule bg-ivory/95 px-3 py-1 text-[11px] font-bold text-obsidian shadow-xs sm:max-w-none sm:px-3.5 sm:py-1.5 sm:text-xs">
            {activeImage.label}
          </span>
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label="Open high-resolution zoom lightbox"
            className="pointer-events-auto inline-flex h-8.5 items-center gap-1.5 rounded-full border border-rose-border bg-ivory/95 px-3 text-[11px] font-bold text-champagne-deep shadow-xs transition-colors duration-150 hover:border-champagne-deep hover:bg-champagne-deep hover:text-white sm:h-10 sm:px-3.5 sm:text-xs"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Zoom View</span>
          </button>
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous product photograph"
              className="absolute top-1/2 left-2.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-rule bg-ivory/90 text-obsidian shadow-xs transition-colors duration-150 hover:border-champagne-deep hover:text-champagne-deep sm:left-3 sm:h-10 sm:w-10"
            >
              <ChevronLeft className="h-4.5 w-4.5 sm:h-5 sm:w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next product photograph"
              className="absolute top-1/2 right-2.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-rule bg-ivory/90 text-obsidian shadow-xs transition-colors duration-150 hover:border-champagne-deep hover:text-champagne-deep sm:right-3 sm:h-10 sm:w-10"
            >
              <ChevronRight className="h-4.5 w-4.5 sm:h-5 sm:w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Compact Thumbnail Strip on Mobile, Labeled Grid on Tablet/Desktop */}
      {images.length > 1 && (
        <div
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5 sm:grid sm:grid-cols-4 sm:gap-3 sm:overflow-visible sm:pb-0"
          role="list"
          aria-label="Product angles"
        >
          {images.map((img, idx) => {
            const isSelected = idx === safeIndex;
            const thumbPortrait = img.height > img.width * 1.25;
            return (
              <button
                key={img.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show ${img.label}`}
                aria-pressed={isSelected}
                className={`w-15 shrink-0 overflow-hidden rounded-xl border bg-surface-soft text-left transition-colors duration-150 sm:w-auto ${
                  isSelected
                    ? 'border-champagne-deep ring-1 ring-champagne-deep'
                    : 'border-rule-subtle hover:border-rose-border'
                }`}
              >
                <div className="aspect-square w-full overflow-hidden">
                  <img
                    src={img.src}
                    alt=""
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    className={`h-full w-full object-cover ${
                      thumbPortrait ? 'object-[50%_38%]' : 'object-center'
                    }`}
                  />
                </div>
                <span className="hidden truncate bg-ivory px-2 py-1.5 text-xs font-bold text-obsidian sm:block">
                  {img.label}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Zoom Modal */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} image inspection`}
          className="fixed inset-0 z-500 flex flex-col bg-[#101828]/96 text-white surface-dark"
        >
          <div className="flex items-center justify-between gap-2 border-b border-white/15 px-3.5 py-2.5 sm:px-6 sm:py-3">
            <div className="min-w-0">
              <p className="truncate text-base font-bold text-white sm:text-lg">{productName}</p>
              <p className="truncate text-xs text-white/75">
                {activeImage.label} ({safeIndex + 1} of {images.length})
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setLightboxScale((s) => Math.max(1, Number((s - 0.5).toFixed(2))))}
                disabled={lightboxScale <= 1}
                aria-label="Zoom out"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-champagne-bright disabled:cursor-not-allowed disabled:opacity-45 sm:h-10 sm:w-10"
              >
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="tabular-nums min-w-10 text-center text-xs font-bold text-white/85 sm:min-w-12">
                {Math.round(lightboxScale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setLightboxScale((s) => Math.min(2.5, Number((s + 0.5).toFixed(2))))}
                disabled={lightboxScale >= 2.5}
                aria-label="Zoom in"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-champagne-bright disabled:cursor-not-allowed disabled:opacity-45 sm:h-10 sm:w-10"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close zoom lightbox"
                className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-white sm:ml-2 sm:h-10 sm:w-10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center overflow-auto p-3 sm:p-8"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              style={{
                transform: `scale(${lightboxScale})`,
                transformOrigin: 'center center',
              }}
              className="max-h-[75dvh] max-w-full object-contain transition-transform duration-200 ease-out"
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="fixed top-1/2 left-2.5 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#101828]/80 text-white hover:border-champagne-bright sm:left-4 sm:h-11 sm:w-11"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="fixed top-1/2 right-2.5 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#101828]/80 text-white hover:border-champagne-bright sm:right-4 sm:h-11 sm:w-11"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex justify-center gap-2 border-t border-white/15 px-4 py-2.5 sm:py-3">
              {images.map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setLightboxScale(1);
                  }}
                  aria-label={`Select ${img.label}`}
                  className={`h-12 w-12 overflow-hidden rounded-lg border transition-colors sm:h-14 sm:w-14 ${
                    idx === safeIndex
                      ? 'border-champagne-bright ring-1 ring-champagne-bright'
                      : 'border-white/25 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img.src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}