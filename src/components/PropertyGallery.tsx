"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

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

  if (galleryImages.length === 0) {
    return (
      <div className="relative mb-10 flex aspect-[16/9] items-center justify-center overflow-hidden rounded-3xl bg-gray-100 sm:aspect-[2/1]">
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

  return (
    <div className="relative mb-10 overflow-hidden rounded-3xl">
      <div className="relative aspect-[16/9] w-full bg-gray-100 sm:aspect-[2/1]">
        <Image
          key={currentImage}
          src={currentImage}
          alt={`${title} - photo ${safeIndex + 1}`}
          fill
          priority={safeIndex === 0}
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover"
          draggable={false}
        />

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Previous photo"
              className="absolute left-4 top-1/2 z-30 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white text-gray-900 shadow-lg transition hover:scale-105 hover:bg-gray-50 active:scale-95 sm:left-6 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-6 w-6 pointer-events-none" />
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Next photo"
              className="absolute right-4 top-1/2 z-30 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white text-gray-900 shadow-lg transition hover:scale-105 hover:bg-gray-50 active:scale-95 sm:right-6 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6 pointer-events-none" />
            </button>
          </>
        )}

        {hasMultiple && (
          <div className="pointer-events-none absolute bottom-4 right-4 z-30 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
            {safeIndex + 1} / {galleryImages.length}
          </div>
        )}
      </div>
    </div>
  );
}
