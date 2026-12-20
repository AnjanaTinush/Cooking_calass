"use client";

import Image from "next/image";
import { useState } from "react";
import { buttonStyles } from "@/components/ui/Button";
import type { HomeDish } from "@/data/dishes";

const galleryLayouts = [
  { card: "col-start-1 col-span-6 row-start-1", sizes: "(min-width: 768px) 230px, 30vw" },
  { card: "col-start-7 col-span-8 row-start-1 row-span-2", sizes: "(min-width: 768px) 305px, 40vw" },
  { card: "col-start-15 col-span-6 row-start-1", sizes: "(min-width: 768px) 230px, 30vw" },
  { card: "col-start-1 col-span-6 row-start-2", sizes: "(min-width: 768px) 230px, 30vw" },
  { card: "col-start-15 col-span-6 row-start-2", sizes: "(min-width: 768px) 230px, 30vw" },
  { card: "col-start-1 col-span-10 row-start-3 row-span-2", sizes: "(min-width: 768px) 380px, 50vw" },
  { card: "col-start-11 col-span-5 row-start-3", sizes: "(min-width: 768px) 190px, 25vw" },
  { card: "col-start-16 col-span-5 row-start-3", sizes: "(min-width: 768px) 190px, 25vw" },
  { card: "col-start-11 col-span-10 row-start-4", sizes: "(min-width: 768px) 380px, 50vw" },
  { card: "col-start-1 col-span-5 row-start-5", sizes: "(min-width: 768px) 190px, 25vw" },
  { card: "col-start-6 col-span-10 row-start-5", sizes: "(min-width: 768px) 380px, 50vw" },
  { card: "col-start-16 col-span-5 row-start-5", sizes: "(min-width: 768px) 190px, 25vw" },
];

export function PopularFoods({ dishes }: { dishes: HomeDish[] }) {
  const [showMore, setShowMore] = useState(false);
  const initialDishCount = 5;
  const visibleDishes = dishes.slice(0, showMore ? galleryLayouts.length : initialDishCount);
  const additionalDishes = dishes.slice(galleryLayouts.length);

  return (
    <section
      aria-labelledby="popular-foods-heading"
      className="bg-background"
      id="popular-foods"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="reveal-on-scroll mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
            From Our Kitchen
          </p>
          <h2
            className="mt-2 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
            id="popular-foods-heading"
          >
            Popular Foods
          </h2>
          <p className="mt-3 text-base leading-7 text-muted sm:text-lg">
            Discover the Sri Lankan dishes you can learn to prepare from scratch
            during our hands-on classes.
          </p>
        </div>

        <div
          id="popular-foods-grid"
          className={`mx-auto mt-8 grid w-full max-w-3xl grid-cols-[repeat(20,minmax(0,1fr))] gap-1.5 sm:mt-10 sm:gap-2.5 ${
            showMore ? "aspect-[5/7.3] grid-rows-[repeat(4,minmax(0,1fr))_1.2fr]" : "aspect-[5/2.8] grid-rows-2"
          }`}
        >
          {visibleDishes.map((dish, index) => {
            const layout = galleryLayouts[index];

            return (
              <article
                key={dish.id}
                className={`reveal-on-scroll group relative min-h-0 overflow-hidden rounded-lg bg-brand sm:rounded-xl ${layout.card}`}
                data-reveal-direction="scale"
              >
                <Image
                  alt={dish.alt}
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                  fill
                  sizes={layout.sizes}
                  src={dish.image}
                />
              </article>
            );
          })}
        </div>

        <div
          id="popular-foods-more"
          hidden={!showMore}
          className={showMore ? "mx-auto mt-1.5 grid max-w-3xl grid-cols-2 gap-1.5 sm:mt-2.5 sm:grid-cols-3 sm:gap-2.5" : "hidden"}
        >
          {showMore && additionalDishes.map((dish) => (
            <article key={dish.id} className="reveal-on-scroll group relative aspect-square overflow-hidden rounded-lg bg-brand sm:rounded-xl" data-reveal-direction="scale">
              <Image
                alt={dish.alt}
                className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                fill
                sizes="(min-width: 768px) 250px, (min-width: 640px) 33vw, 50vw"
                src={dish.image}
              />
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {dishes.length > initialDishCount && (
            <button
              type="button"
              aria-expanded={showMore}
              aria-controls="popular-foods-grid popular-foods-more"
              onClick={() => setShowMore((open) => !open)}
              className={`${buttonStyles} gap-2 bg-brand text-white hover:bg-[#294231]`}
            >
              {showMore ? "See Less" : "See More Dishes"}
              <span aria-hidden="true" className={`size-2 border-b-2 border-r-2 border-current motion-safe:transition-transform ${showMore ? "-rotate-[135deg]" : "rotate-45"}`} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
