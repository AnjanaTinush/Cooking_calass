"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { siteColors } from "@/data/colors";

export type FaqItem = {
  q: string;
  a: string;
};

type FaqAccordionProps = {
  id?: string;
  subtitle?: string;
  heading: string;
  description?: string;
  items: FaqItem[];
  className?: string;
};

export function FaqAccordion({
  id = "faq",
  subtitle = "FAQ",
  heading,
  description,
  items,
  className = "bg-surface/60 py-14 sm:py-20",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const headingId = `${id}-heading`;

  return (
    <section aria-labelledby={headingId} className={`scroll-mt-24 ${className}`} id={id}>
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p
            className="text-sm font-semibold uppercase tracking-[0.16em]"
            style={{ color: siteColors.accent }}
          >
            {subtitle}
          </p>
          <h2
            className="mt-2 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
            id={headingId}
          >
            {heading}
          </h2>
          {description ? (
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {description}
            </p>
          ) : null}
        </Reveal>

        <div className="mt-8 space-y-3">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal key={item.q} delayMs={idx * 40}>
                <div className="rounded-2xl border border-brand/10 bg-white shadow-xs">
                  <h3>
                    <button
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left font-semibold text-brand transition-colors hover:bg-brand/5 focus-visible:outline-2 focus-visible:outline-brand"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      type="button"
                    >
                      <span className="text-base font-semibold text-brand">
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="relative size-5 shrink-0 text-muted"
                      >
                        <span className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 rounded-full bg-current" />
                        <span className={`absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 rounded-full bg-current motion-safe:transition-transform motion-safe:duration-200 ${isOpen ? "scale-y-0" : "scale-y-100"}`} />
                      </span>
                    </button>
                  </h3>
                  <div hidden={!isOpen} className={`${isOpen ? "motion-entrance" : ""} px-5 pb-4 text-sm leading-6 text-muted`}>
                    {item.a}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
