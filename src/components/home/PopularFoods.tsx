"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { buttonStyles } from "@/components/ui/Button";
import type { HomeDish } from "@/data/dishes";

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function PopularFoods({ dishes }: { dishes: HomeDish[] }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );

  useEffect(() => {
    if (prefersReducedMotion) return;

    const node = gridRef.current;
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
          ref={gridRef}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {dishes.map((dish, index) => {
            const isVisible = prefersReducedMotion || hasEntered;

            return (
              <article
                key={dish.id}
                className={`flex min-h-[340px] flex-col items-center rounded-3xl border border-brand/10 bg-white p-7 text-center shadow-xs sm:p-8 ${
                  prefersReducedMotion
                    ? ""
                    : "transition-all duration-700 ease-out"
                } ${
                  isVisible
                    ? "translate-x-0 opacity-100"
                    : "translate-x-8 opacity-0"
                }`}
                style={
                  prefersReducedMotion
                    ? undefined
                    : { transitionDelay: `${index * 110}ms` }
                }
              >
                <div className="relative size-40 overflow-hidden rounded-full bg-white sm:size-44">
                  <Image
                    alt={dish.alt}
                    className="object-cover"
                    fill
                    sizes="176px"
                    src={dish.image}
                  />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-brand">
                  {dish.name}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-muted">
                  {dish.shortDescription}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
            href="/classes"
          >
            View Cooking Classes
          </Link>
        </div>
      </div>
    </section>
  );
}
