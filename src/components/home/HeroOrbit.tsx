"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { buttonStyles } from "@/components/ui/Button";
import { siteColors } from "@/data/colors";
import type { HomeDish } from "@/data/dishes";

const ORBIT_RADIUS_PERCENT = 50;
const AUTOPLAY_INTERVAL_MS = 3000;

export function HeroOrbit({ dishes }: { dishes: HomeDish[] }) {
  const count = dishes.length;
  const angleStep = 360 / count;

  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);

  const activeIndex = ((step % count) + count) % count;
  const prevIndex = (((step - 1) % count) + count) % count;
  const activeDish = dishes[activeIndex];

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => {
      const reduced = mediaQuery.matches;
      setPrefersReducedMotion(reduced);
      if (reduced) {
        setIsPaused(true);
      }
    };

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabVisible(!document.hidden);
    };

    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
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

  const handleSelectDish = useCallback(
    (targetIndex: number) => {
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

  const orbitTransitionClass = prefersReducedMotion
    ? "transition-none"
    : "transition-transform duration-[1400ms] ease-in-out";

  const wheelTransitionClass = prefersReducedMotion
    ? "transition-none"
    : "transition-all duration-[1100ms] ease-in-out";

  return (
    <section
      ref={sectionRef}
      aria-label="Sri Lankan cooking class introduction"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
      style={{ backgroundColor: siteColors.background }}
    >
      {/* Left-side green water-wave design background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full overflow-hidden lg:w-[55%]"
      >
        <svg
          viewBox="0 0 800 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0H540C620 180 480 340 590 520C680 670 540 800 610 900H0V0Z"
            fill="#35533d"
            fillOpacity="0.14"
          />
          <path
            d="M0 0H460C530 160 400 320 500 500C590 660 460 790 520 900H0V0Z"
            fill="#35533d"
            fillOpacity="0.10"
          />
          <path
            d="M0 0H360C430 190 310 360 400 540C475 690 365 810 415 900H0V0Z"
            fill="#35533d"
            fillOpacity="0.08"
          />
        </svg>
      </div>

      {/* Desktop concentric right-side stage: shifted right so top-right & bottom-right corners have zero white space */}
      <div className="pointer-events-none hidden lg:block">
        <div className="absolute right-[-300px] top-1/2 aspect-square w-[900px] -translate-y-1/2 xl:right-[-280px] xl:w-[1000px]">
          {/* Concentric soft curved backdrop filling top-right and bottom-right corners */}
          <div
            aria-hidden="true"
            className="absolute inset-[9%] rounded-full"
            style={{ backgroundColor: `${siteColors.brand}0f` }}
          />

          {/* Concentric dashed orbit (left arc only, masked before right side) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-dashed"
            style={{
              borderColor: `${siteColors.brand}40`,
              WebkitMaskImage:
                "linear-gradient(to right, black 0%, black 38%, transparent 54%)",
              maskImage:
                "linear-gradient(to right, black 0%, black 38%, transparent 54%)",
            }}
          />

          {/* Concentric large circular food photo (whole circular component rolls & rotates) */}
          <div className="absolute left-[38%] top-1/2 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2">
            {dishes.map((dish, index) => {
              const isActive = index === activeIndex;
              const isOutgoing = index === prevIndex;
              const wheelTransform = isActive
                ? "translateX(0%) rotate(0deg) scale(1)"
                : isOutgoing
                  ? "translateX(120%) rotate(180deg) scale(0.85)"
                  : "translateX(120%) rotate(-180deg) scale(0.85)";

              return (
                <div
                  key={dish.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 overflow-hidden rounded-full ${wheelTransitionClass} ${
                    isActive ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                  style={{
                    transform: prefersReducedMotion ? undefined : wheelTransform,
                  }}
                >
                  <Image
                    alt={dish.alt}
                    className="object-cover"
                    fill
                    priority={index === 0}
                    sizes="440px"
                    src={dish.image}
                  />
                </div>
              );
            })}
          </div>

          {/* Thumbnails along the visible left arc (3 dishes visible at 146°, 180°, 214°) */}
          <div className="absolute inset-0">
            {dishes.map((dish, index) => {
              let delta = index - activeIndex;
              if (delta > count / 2) delta -= count;
              if (delta < -count / 2) delta += count;

              const angleDeg = 180 + delta * 34;
              const angleRad = (angleDeg * Math.PI) / 180;
              const xPercent = 50 + ORBIT_RADIUS_PERCENT * Math.cos(angleRad);
              const yPercent = 50 + ORBIT_RADIUS_PERCENT * Math.sin(angleRad);

              const isVisibleOnLeft = Math.abs(delta) <= 1;
              const isActive = delta === 0;

              return (
                <div
                  key={dish.id}
                  className={`absolute ${orbitTransitionClass}`}
                  style={{
                    left: `${xPercent}%`,
                    top: `${yPercent}%`,
                    transitionProperty: "left, top, opacity, transform",
                  }}
                >
                  <button
                    aria-label={`Show ${dish.name}`}
                    aria-pressed={isActive}
                    className={`group relative size-16 overflow-hidden rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${orbitTransitionClass} ${
                      isVisibleOnLeft
                        ? "pointer-events-auto opacity-100"
                        : "pointer-events-none opacity-0"
                    }`}
                    onClick={() => handleSelectDish(index)}
                    style={{
                      backgroundColor: siteColors.surface,
                      transform: `translate(-50%, -50%) ${
                        isActive ? "scale(1.16)" : "scale(1)"
                      }`,
                    }}
                    tabIndex={isVisibleOnLeft ? 0 : -1}
                    type="button"
                  >
                    <Image
                      alt=""
                      className="object-cover"
                      fill
                      sizes="64px"
                      src={dish.image}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
        {/* Left Column: Fixed Headline, Description, CTAs, and Controls */}
        <div>
          <p
            className="text-sm font-semibold uppercase tracking-[0.18em]"
            style={{ color: siteColors.accent }}
          >
            COOK LIKE A LOCAL
          </p>
          <h1
            className="mt-4 max-w-xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.35rem]"
            style={{ color: siteColors.brand }}
          >
            Hands-On Cooking Classes in Sri Lanka
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-foreground/80 sm:text-lg sm:leading-8">
            Learn to make traditional Sri Lankan rice and curry with a local
            host. Cook with fresh local ingredients, then sit down and enjoy the
            lunch or dinner you helped prepare.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
              href="/classes"
            >
              View Class Times
            </Link>
            <Link
              className={`${buttonStyles} border border-brand/25 bg-white text-brand hover:bg-brand/5`}
              href="/classes#what-youll-cook"
            >
              See What You’ll Cook
            </Link>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted">
            Daily lunch and dinner classes · Groups of 2 or more
          </p>
        </div>

        {/* Mobile / Tablet Visual (concentric and kept cleanly inside viewport) */}
        <div className="relative flex items-center justify-center lg:hidden">
          <div className="relative aspect-square w-[300px] max-w-full sm:w-[390px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-dashed"
              style={{
                borderColor: `${siteColors.brand}40`,
                WebkitMaskImage:
                  "linear-gradient(to right, black 0%, black 42%, transparent 62%)",
                maskImage:
                  "linear-gradient(to right, black 0%, black 42%, transparent 62%)",
              }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[10%] rounded-full"
              style={{ backgroundColor: `${siteColors.brand}0f` }}
            />

            <div
              className="absolute left-1/2 top-1/2 aspect-square w-[54%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full"
              style={{
                backgroundColor: siteColors.surface,
              }}
            >
              {dishes.map((dish, index) => {
                const isActive = index === activeIndex;
                const isOutgoing = index === prevIndex;
                const wheelTransform = isActive
                  ? "translateX(0%) rotate(0deg) scale(1)"
                  : isOutgoing
                    ? "translateX(45%) rotate(120deg) scale(0.85)"
                    : "translateX(-45%) rotate(-120deg) scale(0.85)";

                return (
                  <div
                    key={dish.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 overflow-hidden rounded-full ${wheelTransitionClass} ${
                      isActive ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                    style={{
                      transform: prefersReducedMotion
                        ? undefined
                        : wheelTransform,
                    }}
                  >
                    <Image
                      alt={dish.alt}
                      className="object-cover"
                      fill
                      sizes="(min-width: 640px) 260px, 200px"
                      src={dish.image}
                    />
                  </div>
                );
              })}
            </div>

            <div
              className={`pointer-events-none absolute inset-0 ${orbitTransitionClass}`}
              style={{
                transform: `rotate(${-step * angleStep}deg)`,
              }}
            >
              {dishes.map((dish, index) => {
                const baseAngleDeg = 180 + index * angleStep;
                const baseAngleRad = (baseAngleDeg * Math.PI) / 180;
                const xPercent =
                  50 + ORBIT_RADIUS_PERCENT * Math.cos(baseAngleRad);
                const yPercent =
                  50 + ORBIT_RADIUS_PERCENT * Math.sin(baseAngleRad);

                const currentAngleDeg = 180 + (index - step) * angleStep;
                const currentCos = Math.cos((currentAngleDeg * Math.PI) / 180);
                const isVisibleOnLeft = currentCos <= 0.05;
                const isActive = index === activeIndex;

                return (
                  <div
                    key={dish.id}
                    className="absolute"
                    style={{
                      left: `${xPercent}%`,
                      top: `${yPercent}%`,
                    }}
                  >
                    <button
                      aria-label={`Show ${dish.name}`}
                      aria-pressed={isActive}
                      className={`group relative size-12 overflow-hidden rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:size-14 ${orbitTransitionClass} ${
                        isVisibleOnLeft
                          ? "pointer-events-auto opacity-100"
                          : "pointer-events-none opacity-0"
                      }`}
                      onClick={() => handleSelectDish(index)}
                      style={{
                        backgroundColor: siteColors.surface,
                        transform: `translate(-50%, -50%) rotate(${step * angleStep}deg) ${
                          isActive ? "scale(1.16)" : "scale(1)"
                        }`,
                      }}
                      tabIndex={isVisibleOnLeft ? 0 : -1}
                      type="button"
                    >
                      <Image
                        alt=""
                        className="object-cover"
                        fill
                        sizes="56px"
                        src={dish.image}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
