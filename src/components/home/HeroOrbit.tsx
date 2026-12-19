"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { buttonStyles } from "@/components/ui/Button";
import { siteColors } from "@/data/colors";
import type { HomeDish } from "@/data/dishes";
import { PRICE_PER_GUEST, MIN_BOOKING_GUESTS, MAX_BOOKING_GUESTS } from "@/data/timetable";

const ORBIT_RADIUS_PERCENT = 50;

export function HeroOrbit({ dishes }: { dishes: HomeDish[] }) {
  const count = dishes.length;
  const angleStep = 360 / count;

  const [step, setStep] = useState(0);
  const activeIndex = ((step % count) + count) % count;
  const prevIndex = (((step - 1) % count) + count) % count;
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

  const orbitTransitionClass = "motion-safe:transition-transform motion-safe:duration-300 ease-in-out";
  const wheelTransitionClass = "motion-safe:transition-[transform,opacity] motion-safe:duration-300 ease-in-out";

  return (
    <section
      aria-label="Sri Lankan cooking class introduction"
      className="relative flex min-h-[100dvh] items-center overflow-hidden pt-20"
      style={{ backgroundColor: siteColors.background }}
    >
      {/* Subtle cooking-themed background on the right side of the hero */}
      <Image
        aria-hidden="true"
        alt=""
        className="pointer-events-none absolute right-[-24px] top-1/2 hidden h-auto w-[720px] -translate-y-1/2 xl:right-[-24px] xl:w-[780px] lg:block"
        height={1254}
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 1280px) 780px, (min-width: 1024px) 720px, 1px"
        src="/images/home/herobg.webp"
        width={1254}
      />

      {/* Desktop concentric right-side stage: shifted right so top-right & bottom-right corners have zero white space */}
      <div className="pointer-events-none hidden lg:block">
        <div className="absolute right-[-220px] top-1/2 aspect-square w-[900px] -translate-y-1/2 xl:right-[-200px] xl:w-[1000px]">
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
                    transform: wheelTransform,
                  }}
                >
                  {(isActive || (step !== 0 && isOutgoing)) && <Image
                    alt={dish.alt}
                    className="object-cover"
                    fill
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    sizes="(min-width: 1024px) 440px, (min-width: 640px) 260px, 200px"
                    src={dish.image}
                  />}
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
                    {isVisibleOnLeft && <Image
                      alt=""
                      className="object-cover"
                      fill
                      sizes="(min-width: 1024px) 64px, 56px"
                      src={dish.image}
                    />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-4 lg:py-20">
        {/* Left Column: Fixed Headline, Description, CTAs, and Controls */}
        <div>
          <p
            className="text-sm font-semibold uppercase tracking-[0.18em]"
            style={{ color: siteColors.accent }}
          >
            COOK LIKE A LOCAL
          </p>
          <h1
            className="mt-4 max-w-xl text-[clamp(2rem,8vw,2.5rem)] font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.35rem]"
            style={{ color: siteColors.brand }}
          >
            Authentic Sri Lankan Cooking Class in Negombo
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-foreground/80 sm:text-lg sm:leading-8">
            Experience authentic Sri Lankan cooking in Negombo, Sri Lanka with a
            welcoming local host. Cook traditional rice and curry with fresh
            spices, then sit down and enjoy the meal you made.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link prefetch={false}
              className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
              href="/classes/#timetable"
            >
              Book Your Cooking Class
            </Link>
            <Link prefetch={false}
              className={`${buttonStyles} border border-brand/25 bg-white text-brand hover:bg-brand/5`}
              href="/#timetable"
            >
              View Class Timetable
            </Link>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted">
            ${PRICE_PER_GUEST} USD per person · 3–4 hours · {MIN_BOOKING_GUESTS}–{MAX_BOOKING_GUESTS} guests
          </p>
        </div>

        {/* Mobile / Tablet Visual (concentric and kept cleanly inside viewport) */}
        <div className="relative flex items-center justify-center lg:hidden">
          <div className="relative aspect-square w-[268px] max-w-[calc(100%_-_3rem)] sm:w-[390px]">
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

                return (
                  <div
                    key={dish.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 overflow-hidden rounded-full motion-safe:transition-[transform,opacity] motion-safe:duration-300 ease-out ${
                      isActive
                        ? "scale-100 opacity-100"
                        : "pointer-events-none scale-95 opacity-0"
                    }`}
                  >
                    {isActive && <Image
                      alt={dish.alt}
                      className="object-cover"
                      fill
                      loading={index === 0 ? "eager" : "lazy"}
                      fetchPriority={index === 0 ? "high" : "auto"}
                      sizes="(min-width: 1024px) 440px, (min-width: 640px) 260px, 200px"
                      src={dish.image}
                    />}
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
                      {isVisibleOnLeft && <Image
                        alt=""
                        className="object-cover"
                        fill
                        sizes="(min-width: 1024px) 64px, 56px"
                        src={dish.image}
                      />}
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
