"use client";

import Image from "next/image";
import { useState } from "react";

const guestPhotos = [
  {
    src: "/images/abuotUs/guest/IMG_0006.webp",
    thumbnail: "/images/abuotUs/guest/IMG_0006-thumb.webp",
    alt: "Two guests in aprons holding a basket of fresh vegetables",
  },
  {
    src: "/images/abuotUs/guest/IMG_0007.webp",
    thumbnail: "/images/abuotUs/guest/IMG_0007-thumb.webp",
    alt: "Two guests preparing ingredients at the kitchen counter",
  },
  {
    src: "/images/abuotUs/guest/IMG_0008.webp",
    thumbnail: "/images/abuotUs/guest/IMG_0008-thumb.webp",
    alt: "Two guests holding a tray of fresh vegetables and herbs",
  },
  {
    src: "/images/abuotUs/guest/IMG_0010.webp",
    thumbnail: "/images/abuotUs/guest/IMG_0010-thumb.webp",
    alt: "Guests preparing ingredients beside bowls of vegetables and spices",
  },
  {
    src: "/images/abuotUs/guest/IMG_0078.webp",
    thumbnail: "/images/abuotUs/guest/IMG_0078-thumb.webp",
    alt: "A guest stirring a pot on the stove",
  },
  {
    src: "/images/abuotUs/guest/IMG_0155.webp",
    thumbnail: "/images/abuotUs/guest/IMG_0155-thumb.webp",
    alt: "Two guests holding a basket of fresh produce",
  },
  {
    src: "/images/abuotUs/guest/IMG_0156.webp",
    thumbnail: "/images/abuotUs/guest/IMG_0156-thumb.webp",
    alt: "Clay bowls filled with chopped greens, spices and other ingredients",
  },
  {
    src: "/images/abuotUs/guest/IMG_0159.webp",
    thumbnail: "/images/abuotUs/guest/IMG_0159-thumb.webp",
    alt: "Two guests enjoying a meal of curries at the dining table",
  },
  {
    src: "/images/abuotUs/guest/IMG_0161.webp",
    thumbnail: "/images/abuotUs/guest/IMG_0161-thumb.webp",
    alt: "Hands grating coconut into a bowl beside the sink",
  },
  {
    src: "/images/abuotUs/guest/IMG_0162.webp",
    thumbnail: "/images/abuotUs/guest/IMG_0162-thumb.webp",
    alt: "Two clay pots filled with cooked vegetable curries",
  },
  {
    src: "/images/abuotUs/guest/IMG_0163.webp",
    thumbnail: "/images/abuotUs/guest/IMG_0163-thumb.webp",
    alt: "A table laid with curries and side dishes in clay bowls",
  },
  {
    src: "/images/abuotUs/guest/IMG_0164.webp",
    thumbnail: "/images/abuotUs/guest/IMG_0164-thumb.webp",
    alt: "A guest standing beside a counter of prepared ingredients",
  },
  {
    src: "/images/abuotUs/guest/IMG_7011.webp",
    thumbnail: "/images/abuotUs/guest/IMG_7011-thumb.webp",
    alt: "A group of guests sharing rice and curry around a dining table",
  },
  {
    src: "/images/abuotUs/guest/IMG_7020.webp",
    thumbnail: "/images/abuotUs/guest/IMG_7020-thumb.webp",
    alt: "Four guests posing beside the cooking station",
  },
  {
    src: "/images/abuotUs/guest/IMG_7067.webp",
    thumbnail: "/images/abuotUs/guest/IMG_7067-thumb.webp",
    alt: "Clay pots containing rice, curries and side dishes on a dining table",
  },
  {
    src: "/images/abuotUs/guest/IMG_7256.webp",
    thumbnail: "/images/abuotUs/guest/IMG_7256-thumb.webp",
    alt: "A guest preparing food at the kitchen counter",
  },
  {
    src: "/images/abuotUs/guest/IMG_8297.webp",
    thumbnail: "/images/abuotUs/guest/IMG_8297-thumb.webp",
    alt: "Three guests holding a basket of fresh vegetables in the kitchen",
  },
  {
    src: "/images/abuotUs/guest/IMG_8300.webp",
    thumbnail: "/images/abuotUs/guest/IMG_8300-thumb.webp",
    alt: "A young guest preparing ingredients beside clay pots and bowls",
  },
  {
    src: "/images/abuotUs/guest/IMG_8301.webp",
    thumbnail: "/images/abuotUs/guest/IMG_8301-thumb.webp",
    alt: "A young guest cooking at the stove with a wooden spoon",
  },
  {
    src: "/images/abuotUs/guest/IMG_8302.webp",
    thumbnail: "/images/abuotUs/guest/IMG_8302-thumb.webp",
    alt: "Guests seated together at a table of Sri Lankan dishes",
  },
  {
    src: "/images/abuotUs/guest/IMG_8347.webp",
    thumbnail: "/images/abuotUs/guest/IMG_8347-thumb.webp",
    alt: "Two guests holding a basket of fresh green vegetables",
  },
  {
    src: "/images/abuotUs/guest/IMG_9199.webp",
    thumbnail: "/images/abuotUs/guest/IMG_9199-thumb.webp",
    alt: "A group of guests smiling around a table full of curries",
  },
  {
    src: "/images/abuotUs/guest/IMG_9282.webp",
    thumbnail: "/images/abuotUs/guest/IMG_9282-thumb.webp",
    alt: "A child in an apron grating coconut at the kitchen counter",
  },
  {
    src: "/images/abuotUs/guest/IMG_9284.webp",
    thumbnail: "/images/abuotUs/guest/IMG_9284-thumb.webp",
    alt: "Guests serving themselves from dishes on the dining table",
  },
  {
    src: "/images/abuotUs/guest/IMG_9418.webp",
    thumbnail: "/images/abuotUs/guest/IMG_9418-thumb.webp",
    alt: "Two guests standing behind a table of cooked curries",
  },
  {
    src: "/images/abuotUs/guest/IMG_9420.webp",
    thumbnail: "/images/abuotUs/guest/IMG_9420-thumb.webp",
    alt: "Two guests preparing food beside clay cooking pots",
  },
  {
    src: "/images/abuotUs/guest/IMG_9436.webp",
    thumbnail: "/images/abuotUs/guest/IMG_9436-thumb.webp",
    alt: "A guest in an apron preparing ingredients at the counter",
  },
  {
    src: "/images/abuotUs/guest/IMG_9488.webp",
    thumbnail: "/images/abuotUs/guest/IMG_9488-thumb.webp",
    alt: "Three guests holding a basket of fresh greens and vegetables",
  },
  {
    src: "/images/abuotUs/guest/IMG_9489.webp",
    thumbnail: "/images/abuotUs/guest/IMG_9489-thumb.webp",
    alt: "A guest standing by the stove with a pan of fried food",
  },
  {
    src: "/images/abuotUs/guest/IMG_9572.webp",
    thumbnail: "/images/abuotUs/guest/IMG_9572-thumb.webp",
    alt: "Two guests holding a basket of fresh produce and leafy greens",
  },
  {
    src: "/images/abuotUs/guest/IMG_9645.webp",
    thumbnail: "/images/abuotUs/guest/IMG_9645-thumb.webp",
    alt: "Two guests preparing food beside the kitchen sink",
  },
  {
    src: "/images/abuotUs/guest/IMG_9708.webp",
    thumbnail: "/images/abuotUs/guest/IMG_9708-thumb.webp",
    alt: "Two guests serving rice and curries from clay pots",
  },
  {
    src: "/images/abuotUs/guest/IMG_9820.webp",
    thumbnail: "/images/abuotUs/guest/IMG_9820-thumb.webp",
    alt: "Four guests posing with a basket of colorful vegetables",
  },
  {
    src: "/images/abuotUs/guest/IMG_9823.webp",
    thumbnail: "/images/abuotUs/guest/IMG_9823-thumb.webp",
    alt: "A group sharing a meal of rice and curry around the dining table",
  },
] as const;

const INITIAL_VISIBLE_COUNT = 12;

export function ClientMomentsFeed({ townLabel }: { townLabel: string }) {
  const [selectedPhoto, setSelectedPhoto] = useState<(typeof guestPhotos)[number] | null>(null);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const visiblePhotos = showAllPhotos
    ? guestPhotos
    : guestPhotos.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <section
      aria-labelledby="client-feed-heading"
      className="bg-[#f8faf8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Our Guest Gallery · {guestPhotos.length} Moments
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
          {visiblePhotos.map((photo) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              className="group relative aspect-square overflow-hidden rounded-lg bg-brand/5 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
              aria-label={`View photo: ${photo.alt}`}
            >
              <Image
                src={photo.thumbnail}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>

        {guestPhotos.length > INITIAL_VISIBLE_COUNT && (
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
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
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

