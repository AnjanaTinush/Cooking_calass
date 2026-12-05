import Image from "next/image";
import { siteColors } from "@/data/colors";
import { WHAT_YOULL_COOK } from "@/data/timetable";

export function WhatYoullCook() {
  return (
    <section
      aria-labelledby="what-youll-cook-heading"
      className="scroll-mt-24"
      id="what-youll-cook"
    >
      <div className="mb-8">
        <p
          className="text-sm font-semibold uppercase tracking-[0.16em]"
          style={{ color: siteColors.accent }}
        >
          Full Traditional Spread
        </p>
        <h2
          className="mt-2 text-2xl font-semibold tracking-tight text-brand sm:text-3xl"
          id="what-youll-cook-heading"
        >
          What You’ll Cook
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-7 text-muted">
          Prepare a complete Sri Lankan lunch or dinner menu from scratch using
          fresh local ingredients.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {WHAT_YOULL_COOK.map((dish) => (
          <article
            className="flex flex-col items-center rounded-3xl bg-[#f7f8f6] p-7 text-center"
            key={dish.id}
          >
            <div className="relative size-36 overflow-hidden rounded-full bg-white sm:size-40">
              <Image
                alt={dish.alt}
                className="object-cover"
                fill
                sizes="144px"
                src={dish.image}
              />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-brand">
              {dish.name}
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              {dish.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
