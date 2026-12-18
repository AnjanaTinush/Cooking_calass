"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  direction?: "up" | "left" | "right" | "scale";
};

/**
 * Smooth scroll-triggered entrance reveal.
 * Renders immediately without motion when `prefers-reduced-motion: reduce` is enabled.
 */
export function Reveal({
  children,
  className = "",
  delayMs = 0,
  direction = "up",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      if (mediaQuery.matches) {
        setPrefersReducedMotion(true);
        setIsVisible(true);
      } else {
        setPrefersReducedMotion(false);
      }
    };

    updateMotion();
    mediaQuery.addEventListener("change", updateMotion);
    return () => mediaQuery.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const hiddenTransform = {
    up: "translate-y-6 opacity-0",
    left: "-translate-x-6 opacity-0",
    right: "translate-x-6 opacity-0",
    scale: "scale-95 opacity-0",
  }[direction];

  const motionClass = prefersReducedMotion
    ? ""
    : `motion-safe:transition-[transform,opacity] motion-safe:duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isVisible ? "translate-x-0 translate-y-0 scale-100 opacity-100" : `max-sm:transform-none max-sm:opacity-100 motion-reduce:transform-none motion-reduce:opacity-100 ${hiddenTransform}`
      }`;

  return (
    <div
      ref={ref}
      className={`${motionClass} ${className}`.trim()}
      style={
        !prefersReducedMotion && delayMs > 0
          ? { transitionDelay: `${delayMs}ms` }
          : undefined
      }
    >
      {children}
    </div>
  );
}
