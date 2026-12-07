import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import {
  CLUB_INFO,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/clubData';
import { filterGalleryItems } from '../utils/enquiry';
import { MediaFrame } from './MediaFrame';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(
    () => filterGalleryItems(GALLERY_ITEMS, activeCategory),
    [activeCategory]
  );

  const activeLightboxItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, visibleItems.length]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#09090B] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Header + functional filter tabs */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#C9A96E] uppercase">
              Club Gallery
            </p>
            <h2
              id="gallery-heading"
              className="mt-4 font-display text-[clamp(2.5rem,4.5vw,4.25rem)] font-bold leading-[0.96] tracking-[-0.01em] text-[#F5F5F0] uppercase"
            >
              Inside the training environment.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by club space"
            className="flex flex-wrap items-center gap-2 sm:gap-6"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`min-h-[40px] border-b-2 pb-2 text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'border-[#C9A96E] text-[#F5F5F0]'
                      : 'border-transparent text-[#71716B] hover:text-[#D4D4CE]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric editorial grid */}
        <div
          data-testid="gallery-grid"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12"
        >
          {visibleItems.map((item, idx) => {
            const isWide =
              visibleItems.length > 2 &&
              (item.aspect === 'wide' || idx % 3 === 0);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Inspect ${item.title} in fullscreen`}
                className={`group relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#121215] text-left cursor-pointer focus-visible:outline-[#C9A96E] md:aspect-auto md:h-[360px] lg:h-[420px] ${
                  isWide ? 'md:col-span-7' : 'md:col-span-5'
                }`}
              >
                <MediaFrame
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/20 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <p className="text-xs text-[#C9A96E]">{item.zone}</p>
                    <h3 className="mt-1 font-display text-2xl font-bold tracking-[0.02em] text-[#F5F5F0] uppercase">
                      {item.title}
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 bg-[#09090B]/70 text-[#F5F5F0] transition-colors duration-150 group-hover:border-[#C9A96E] group-hover:text-[#C9A96E]"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-[#71716B]">
          {CLUB_INFO.photographyNote}
        </p>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery view: ${activeLightboxItem.title}`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#09090B]/95 p-6 backdrop-blur-md lg:p-10"
        >
          <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-[#A1A19A]">
              <span className="font-semibold tabular-nums text-[#C9A96E]">
                0{lightboxIndex + 1} / 0{visibleItems.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeLightboxItem.zone}</span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery lightbox"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-[#F5F5F0] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mx-auto my-6 flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden">
            <img
              src={activeLightboxItem.image}
              alt={activeLightboxItem.alt}
              referrerPolicy="no-referrer"
              className="max-h-[70vh] w-auto max-w-full border border-white/10 object-contain"
            />
          </div>

          <div className="mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-[0.03em] text-[#F5F5F0] uppercase">
                {activeLightboxItem.title}
              </h3>
              <p className="mt-0.5 text-xs text-[#71716B]">
                {activeLightboxItem.note}
              </p>
            </div>

            {visibleItems.length > 1 && (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + visibleItems.length) %
                        visibleItems.length
                    )
                  }
                  aria-label="Previous gallery image"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-[#F5F5F0] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                  }
                  aria-label="Next gallery image"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-[#F5F5F0] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
