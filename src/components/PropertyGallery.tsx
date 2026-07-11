"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useRef, useState } from "react";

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

  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  if (galleryImages.length === 0) {
    return (
      <div className="relative mb-8 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-gray-100 sm:mb-10 sm:aspect-[16/9] sm:rounded-3xl">
        <p className="text-sm text-gray-500">No photos available</p>
      </div>
    );
  }

  const safeIndex = activeIndex >= galleryImages.length ? 0 : activeIndex;
  const currentImage = galleryImages[safeIndex];
  const hasMultiple = galleryImages.length > 1;

  function goToPrevious() {
    setActiveIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  }

  function goToNext() {
    setActiveIndex((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  }

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
  }

  function handleTouchMove(e: React.TouchEvent) {
    touchEndX.current = e.touches[0].clientX;
  }

  function handleTouchEnd() {
    if (touchStartX.current === null || touchEndX.current === null) return;

    const distance = touchStartX.current - touchEndX.current;
    const minSwipe = 50;

    if (distance > minSwipe) {
      goToNext();
    } else if (distance < -minSwipe) {
      goToPrevious();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  }

  return (
    <div className="relative mb-8 overflow-hidden rounded-2xl sm:mb-10 sm:rounded-3xl">
      <div
        className="relative aspect-[4/3] w-full touch-pan-y bg-gray-100 sm:aspect-[16/9]"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <Image
          key={currentImage}
          src={currentImage}
          alt={`${title} - photo ${safeIndex + 1}`}
          fill
          priority={safeIndex === 0}
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover select-none"
          draggable={false}
        />

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-gray-900 shadow-lg active:scale-95 sm:left-4 sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>

            <button
              type="button"
              onClick={goToNext}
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
                  index === safeIndex
                    ? "w-5 bg-white"
                    : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        )}

        {hasMultiple && (
          <div className="pointer-events-none absolute bottom-3 right-3 z-30 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm sm:bottom-4 sm:right-4 sm:px-3 sm:py-1.5">
            {safeIndex + 1} / {galleryImages.length}
          </div>
        )}
      </div>

      {hasMultiple && (
        <p className="mt-2 text-center text-xs text-gray-400 sm:hidden">
          Swipe left or right to view more photos
        </p>
      )}
    </div>
  );
}
