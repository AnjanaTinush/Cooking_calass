"use client";

import Image from "next/image";
import { useState } from "react";

const guestPhotoSources = [
  "/images/abuotUs/guest/IMG_0006.JPG.jpeg",
  "/images/abuotUs/guest/IMG_0007.JPG.jpeg",
  "/images/abuotUs/guest/IMG_0008.JPG.jpeg",
  "/images/abuotUs/guest/IMG_0010.JPG.jpeg",
  "/images/abuotUs/guest/IMG_0078.JPG.jpeg",
  "/images/abuotUs/guest/IMG_0155.JPG.jpeg",
  "/images/abuotUs/guest/IMG_0156.JPG.jpeg",
  "/images/abuotUs/guest/IMG_0159.JPG.jpeg",
  "/images/abuotUs/guest/IMG_0161.JPG.jpeg",
  "/images/abuotUs/guest/IMG_0162.JPG.jpeg",
  "/images/abuotUs/guest/IMG_0163.JPG.jpeg",
  "/images/abuotUs/guest/IMG_0164.JPG.jpeg",
  "/images/abuotUs/guest/IMG_7003.JPG.jpeg",
  "/images/abuotUs/guest/IMG_7008.JPG.jpeg",
  "/images/abuotUs/guest/IMG_7010.JPG.jpeg",
  "/images/abuotUs/guest/IMG_7011.JPG.jpeg",
  "/images/abuotUs/guest/IMG_7020.JPG.jpeg",
  "/images/abuotUs/guest/IMG_7067.JPG.jpeg",
  "/images/abuotUs/guest/IMG_7256.JPG.jpeg",
  "/images/abuotUs/guest/IMG_7687.JPG.jpeg",
  "/images/abuotUs/guest/IMG_8297.JPG.jpeg",
  "/images/abuotUs/guest/IMG_8300.JPG.jpeg",
  "/images/abuotUs/guest/IMG_8301.JPG.jpeg",
  "/images/abuotUs/guest/IMG_8302.JPG.jpeg",
  "/images/abuotUs/guest/IMG_8316.JPG.jpeg",
  "/images/abuotUs/guest/IMG_8317.JPG.jpeg",
  "/images/abuotUs/guest/IMG_8319.JPG.jpeg",
  "/images/abuotUs/guest/IMG_8347.JPG.jpeg",
  "/images/abuotUs/guest/IMG_9199.JPG.jpeg",
  "/images/abuotUs/guest/IMG_9282.JPG.jpeg",
  "/images/abuotUs/guest/IMG_9284.JPG.jpeg",
  "/images/abuotUs/guest/IMG_9418.JPG.jpeg",
  "/images/abuotUs/guest/IMG_9420.JPG.jpeg",
  "/images/abuotUs/guest/IMG_9436.JPG.jpeg",
  "/images/abuotUs/guest/IMG_9488.JPG.jpeg",
  "/images/abuotUs/guest/IMG_9489.JPG.jpeg",
  "/images/abuotUs/guest/IMG_9572.JPG.jpeg",
  "/images/abuotUs/guest/IMG_9645.JPG.jpeg",
  "/images/abuotUs/guest/IMG_9708.JPG.jpeg",
  "/images/abuotUs/guest/IMG_9820.JPG.jpeg",
  "/images/abuotUs/guest/IMG_9823.JPG.jpeg",
] as const;

const INITIAL_VISIBLE_COUNT = 12;

export function ClientMomentsFeed({ townLabel }: { townLabel: string }) {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const visiblePhotos = showAllPhotos
    ? guestPhotoSources
    : guestPhotoSources.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <section
      aria-labelledby="client-feed-heading"
      className="bg-[#f8faf8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Our Guest Gallery · {guestPhotoSources.length} Moments
          </p>
          <h2
            id="client-feed-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-brand sm:text-4xl"
          >
            How Our Guests Cook With Us
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Real moments from our hands-on cooking classes in {townLabel}.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-4">
          {visiblePhotos.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setSelectedPhoto(src)}
              className="group relative aspect-square overflow-hidden rounded-lg bg-brand/5 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
              aria-label={`View guest photo ${index + 1}`}
            >
              <Image
                src={src}
                alt={`Guests enjoying their Sri Lankan cooking experience ${index + 1}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>

        {guestPhotoSources.length > INITIAL_VISIBLE_COUNT && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAllPhotos((current) => !current)}
              className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#294231] focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
            >
              {showAllPhotos ? "Show Less" : "Explore More"}
            </button>
          </div>
        )}
      </div>

      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Guest photo preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative h-[min(82vh,760px)] w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-10 flex size-10 items-center justify-center rounded-full bg-black/65 text-xl text-white transition-colors hover:bg-black"
            >
              ×
            </button>
            <Image
              src={selectedPhoto}
              alt="Guests enjoying their Sri Lankan cooking experience"
              fill
              sizes="(max-width: 768px) 100vw, 896px"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}

