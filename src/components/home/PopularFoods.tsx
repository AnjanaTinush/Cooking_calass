"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { buttonStyles } from "@/components/ui/Button";
import type { HomeDish } from "@/data/dishes";

const galleryLayouts = [
  { card: "lg:col-span-2 lg:row-span-3", image: "aspect-[4/5]" },
  { card: "lg:col-span-3 lg:row-span-4", image: "aspect-[4/3]" },
  { card: "lg:col-span-1 lg:row-span-3", image: "aspect-[5/6]" },
  { card: "lg:col-span-2 lg:row-span-4", image: "aspect-square" },
  { card: "lg:col-span-3 lg:row-span-3", image: "aspect-[4/3]" },
  { card: "lg:col-span-1 lg:row-span-4", image: "aspect-[4/5]" },
  { card: "lg:col-span-3 lg:row-span-4", image: "aspect-[3/2]" },
  { card: "lg:col-span-2 lg:row-span-3", image: "aspect-[4/5]" },
  { card: "lg:col-span-1 lg:row-span-3", image: "aspect-[5/6]" },
  { card: "lg:col-span-2 lg:row-span-4", image: "aspect-[4/3]" },
  { card: "lg:col-span-3 lg:row-span-3", image: "aspect-[3/2]" },
  { card: "lg:col-span-1 lg:row-span-4", image: "aspect-[4/5]" },
];

const featuredGalleryLayouts = [
  {
    card: "lg:col-start-1 lg:col-span-2 lg:row-start-1 lg:row-span-2",
    image: "aspect-[4/3]",
  },
  {
    card: "lg:col-start-3 lg:col-span-2 lg:row-start-1 lg:row-span-4",
    image: "aspect-[4/5]",
  },
  {
    card: "lg:col-start-5 lg:col-span-2 lg:row-start-1 lg:row-span-2",
    image: "aspect-[4/3]",
  },
  {
    card: "lg:col-start-1 lg:col-span-2 lg:row-start-3 lg:row-span-2",
    image: "aspect-[4/3]",
  },
  {
    card: "lg:col-start-5 lg:col-span-2 lg:row-start-3 lg:row-span-2",
    image: "aspect-[4/3]",
  },
];

function getRandomGalleryLayout(id: string) {
  let hash = 0;

  for (const character of id) {
    hash = (hash * 31 + character.charCodeAt(0)) | 0;
  }

  return galleryLayouts[Math.abs(hash) % galleryLayouts.length];
}

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function PopularFoods({ dishes }: { dishes: HomeDish[] }) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [visibleCount, setVisibleCount] = useState(5);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );

  useEffect(() => {
    if (prefersReducedMotion) return;

    const node = galleryRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <section
      aria-labelledby="popular-foods-heading"
      className="bg-background"
      id="popular-foods"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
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
          ref={galleryRef}
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:auto-rows-[90px] lg:grid-flow-dense lg:grid-cols-6"
        >
          {dishes.slice(0, visibleCount).map((dish, index) => {
            const isVisible = prefersReducedMotion || hasEntered;
            const layout =
              featuredGalleryLayouts[index] ?? getRandomGalleryLayout(dish.id);

            return (
              <article
                key={dish.id}
                className={`group relative block overflow-hidden rounded-2xl bg-brand shadow-sm lg:mb-0 ${layout.card} ${
                  prefersReducedMotion
                    ? ""
                    : "transition-all duration-700 ease-out"
                } ${
                  isVisible
                    ? "translate-y-0 scale-100 opacity-100"
                    : "translate-y-8 scale-[0.97] opacity-0"
                }`}
                style={
                  prefersReducedMotion
                    ? undefined
                    : { transitionDelay: `${index * 110}ms` }
                }
              >
                <div
                  className={`relative w-full ${layout.image} lg:h-full lg:aspect-auto`}
                >
                  <Image
                    alt={dish.alt}
                    className="object-cover transition duration-700 ease-out group-hover:scale-110"
                    fill
                    sizes="(min-width: 1024px) 33vw, 50vw"
                    src={dish.image}
                  />
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          {visibleCount < dishes.length ? (
            <button
              className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
              onClick={() =>
                setVisibleCount((count) => Math.min(count + 5, dishes.length))
              }
              type="button"
            >
              Load more dishes
            </button>
          ) : (
            <Link
              className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
              href="/classes"
            >
              View Cooking Classes
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
