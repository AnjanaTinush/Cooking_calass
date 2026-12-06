"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryPhoto } from "@/data/business";

const AUTOPLAY_INTERVAL_MS = 3000;
const ORBIT_RADIUS_PERCENT = 46;

export function KitchenOrbitGallery({
  photos,
  townLabel,
}: {
  photos: GalleryPhoto[];
  townLabel: string;
}) {
  const count = photos.length;
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      const reduced = mediaQuery.matches;
      setPrefersReducedMotion(reduced);
      if (reduced) {
        setIsPaused(true);
      }
    };
    updateMotion();
    mediaQuery.addEventListener("change", updateMotion);
    return () => mediaQuery.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused || !isInView || !isTabVisible || count <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setStep((prev) => prev + 1);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, isInView, isTabVisible, count]);

  const handleNext = useCallback(() => {
    setStep((prev) => prev + 1);
  }, []);

  const handlePrev = useCallback(() => {
    setStep((prev) => prev - 1);
  }, []);

  const handleSelect = useCallback(
    (targetIndex: number) => {
      if (count <= 1) return;
      const current = ((step % count) + count) % count;
      let delta = targetIndex - current;
      if (delta > count / 2) delta -= count;
      if (delta < -count / 2) delta += count;
      if (delta !== 0) {
        setStep((prev) => prev + delta);
      }
    },
    [count, step],
  );

  if (count === 0) {
    return null;
  }

  // Single photo: display as a static image
  if (count === 1) {
    const photo = photos[0];
    return (
      <section
        aria-labelledby="kitchen-gallery-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
            OUR KITCHEN
          </p>
          <h2
            id="kitchen-gallery-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-brand sm:text-4xl"
          >
            Inside Our Kitchen in {townLabel}
          </h2>
        </div>

        <figure className="mt-8 max-w-2xl">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-brand/15 bg-[#f7f8f6] shadow-sm">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 100vw, 672px"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 text-sm leading-6 text-muted sm:text-base">
            {photo.caption}
          </figcaption>
        </figure>
      </section>
    );
  }

  const activeIndex = ((step % count) + count) % count;
  const activePhoto = photos[activeIndex];
  const angleStep = 360 / count;
  const orbitRotation = -step * angleStep;

  const orbitTransition = prefersReducedMotion
    ? "transition-none"
    : "transition-transform duration-[1100ms] ease-in-out";

  const fadeTransition = prefersReducedMotion
    ? "transition-none"
    : "transition-opacity duration-700 ease-in-out";

  return (
    <section
      ref={sectionRef}
      aria-labelledby="kitchen-gallery-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
            OUR KITCHEN
          </p>
          <h2
            id="kitchen-gallery-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-brand sm:text-4xl"
          >
            Inside Our Kitchen in {townLabel}
          </h2>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Kitchen gallery controls"
        >
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex min-h-10 items-center justify-center rounded-full border border-brand/25 bg-white px-4 py-2 text-sm font-semibold text-brand transition-colors hover:bg-brand/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-pressed={isPaused}
            className="inline-flex min-h-10 items-center justify-center rounded-full border border-brand/25 bg-white px-4 py-2 text-sm font-semibold text-brand transition-colors hover:bg-brand/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {isPaused ? "Play" : "Pause"}
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex min-h-10 items-center justify-center rounded-full border border-brand/25 bg-white px-4 py-2 text-sm font-semibold text-brand transition-colors hover:bg-brand/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Next
          </button>
        </div>
      </div>

      <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Fixed large image frame with crossfade and matching caption */}
        <div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-brand/15 bg-[#f7f8f6] shadow-sm">
            {photos.map((photo, index) => (
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className={`object-cover ${fadeTransition} ${
                  index === activeIndex ? "opacity-100" : "opacity-0"
                }`}
                aria-hidden={index !== activeIndex}
              />
            ))}
          </div>
          <p
            className="mt-4 min-h-12 text-base leading-7 text-muted"
            aria-live="polite"
          >
            {activePhoto.caption}
          </p>
        </div>

        {/* Dashed circular orbit with upright thumbnails */}
        <div className="relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[400px]">
          <div
            aria-hidden="true"
            className="absolute inset-[7%] rounded-full border border-dashed border-brand/25"
          />
          <div
            className={`relative h-full w-full ${orbitTransition}`}
            style={{ transform: `rotate(${orbitRotation}deg)` }}
          >
            {photos.map((photo, index) => {
              const baseAngle = index * angleStep - 90;
              const rad = (baseAngle * Math.PI) / 180;
              const x = 50 + ORBIT_RADIUS_PERCENT * Math.cos(rad);
              const y = 50 + ORBIT_RADIUS_PERCENT * Math.sin(rad);
              const isActive = index === activeIndex;

              return (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => handleSelect(index)}
                  aria-label={`View photo ${index + 1}: ${photo.caption}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2 bg-white shadow-sm transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    isActive
                      ? "z-10 size-20 border-accent ring-4 ring-accent/25 sm:size-24"
                      : "size-14 border-brand/25 opacity-85 hover:opacity-100 sm:size-16"
                  }`}
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: `translate(-50%, -50%) rotate(${-orbitRotation}deg)`,
                  }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
