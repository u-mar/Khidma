"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useMemo, useRef, useState } from "react";
import PropertyImage from "@/components/PropertyImage";

interface PropertyGalleryProps {
  images: string[];
  title: string;
  fallbackImage?: string;
}

export default function PropertyGallery({
  images,
  title,
  fallbackImage,
}: PropertyGalleryProps) {
  const galleryImages = useMemo(() => {
    const valid = images.filter(Boolean);
    if (valid.length > 0) return valid;
    if (fallbackImage) return [fallbackImage];
    return [];
  }, [images, fallbackImage]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const hasMultiple = galleryImages.length > 1;

  const scrollToIndex = useCallback(
    (index: number) => {
      const container = scrollRef.current;
      if (!container) return;

      const nextIndex =
        ((index % galleryImages.length) + galleryImages.length) %
        galleryImages.length;
      const width = container.clientWidth;

      container.scrollTo({
        left: width * nextIndex,
        behavior: "smooth",
      });
      setActiveIndex(nextIndex);
    },
    [galleryImages.length]
  );

  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container || container.clientWidth === 0) return;

    const index = Math.round(container.scrollLeft / container.clientWidth);
    if (index !== activeIndex && index >= 0 && index < galleryImages.length) {
      setActiveIndex(index);
    }
  }, [activeIndex, galleryImages.length]);

  if (galleryImages.length === 0) {
    return (
      <div className="relative mb-8 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-gray-100 sm:mb-10 sm:aspect-[16/9] sm:rounded-3xl">
        <p className="text-sm text-gray-500">No photos available</p>
      </div>
    );
  }

  return (
    <div className="relative mb-8 sm:mb-10">
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ WebkitOverflowScrolling: "touch", touchAction: "pan-x pan-y" }}
        >
          {galleryImages.map((src, index) => (
            <div
              key={`${src}-${index}`}
              className="relative aspect-[4/3] min-w-full flex-shrink-0 snap-center bg-gray-100 sm:aspect-[16/9]"
            >
              <PropertyImage
                src={src}
                alt={`${title} - photo ${index + 1}`}
                fill
                priority={index === 0}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="pointer-events-none object-cover select-none"
                draggable={false}
              />
            </div>
          ))}
        </div>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-gray-900 shadow-lg active:scale-95 sm:left-4 sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>

            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-gray-900 shadow-lg active:scale-95 sm:right-4 sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
          </>
        )}

        {hasMultiple && (
          <div className="pointer-events-none absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 gap-1.5 sm:bottom-4">
            {galleryImages.map((_, index) => (
              <span
                key={index}
                className={`h-1.5 rounded-full transition-all ${
                  index === activeIndex ? "w-5 bg-white" : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        )}

        {hasMultiple && (
          <div className="pointer-events-none absolute bottom-3 right-3 z-30 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm sm:bottom-4 sm:right-4 sm:px-3 sm:py-1.5">
            {activeIndex + 1} / {galleryImages.length}
          </div>
        )}
      </div>

      {hasMultiple && (
        <p className="mt-2 text-center text-xs text-gray-400 sm:hidden">
          Swipe sideways to see more photos
        </p>
      )}
    </div>
  );
}
