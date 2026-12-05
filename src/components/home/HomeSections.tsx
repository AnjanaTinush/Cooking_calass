"use client";

import { useEffect, useRef, type ReactNode } from "react";

const HERO_START_LIMIT = 32;
const SWIPE_DISTANCE = 16;
const WHEEL_TRANSITION_MS = 650;

export function HomeSections({ children }: { children: ReactNode }) {
  const homeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const home = homeRef.current;
    const experience = home?.querySelector<HTMLElement>("#how-it-works");
    if (!home || !experience) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let hasAdvanced = false;
    let wheelTransitionUntil = 0;
    let touchStart: Touch | undefined;

    function canAdvance() {
      return (
        !hasAdvanced &&
        !motionPreference.matches &&
        !window.location.hash &&
        window.scrollY <= HERO_START_LIMIT
      );
    }

    const scrollToExperience = () => {
      hasAdvanced = true;
      experience.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.deltaY <= Math.abs(event.deltaX)) return;

      if (canAdvance()) {
        event.preventDefault();
        wheelTransitionUntil = performance.now() + WHEEL_TRANSITION_MS;
        scrollToExperience();
      } else if (
        performance.now() < wheelTransitionUntil &&
        experience.getBoundingClientRect().top > 1
      ) {
        event.preventDefault();
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchStart =
        canAdvance() && event.touches.length === 1
          ? event.touches[0]
          : undefined;
    };

    const handleTouchEnd = (event: TouchEvent) => {
      const start = touchStart;
      touchStart = undefined;
      if (!start || hasAdvanced || motionPreference.matches) return;

      const end = event.changedTouches[0];
      if (!end || start.identifier !== end.identifier) return;

      const downwardDistance = start.clientY - end.clientY;
      if (
        downwardDistance >= SWIPE_DISTANCE &&
        downwardDistance > Math.abs(start.clientX - end.clientX) &&
        experience.getBoundingClientRect().top > 1
      ) {
        scrollToExperience();
      }
    };

    home.addEventListener("wheel", handleWheel, { passive: false });
    home.addEventListener("touchstart", handleTouchStart, { passive: true });
    home.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      home.removeEventListener("wheel", handleWheel);
      home.removeEventListener("touchstart", handleTouchStart);
      home.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  return (
    <div ref={homeRef} className="home-sections">
      {children}
    </div>
  );
}
