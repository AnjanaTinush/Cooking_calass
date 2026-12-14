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
            className="flex flex-col overflow-hidden rounded-3xl border border-brand/10 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
            key={dish.id}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand/5">
              <Image
                alt={dish.alt}
                className="object-cover transition duration-500 hover:scale-105"
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                src={dish.image}
              />
            </div>
            <div className="flex flex-1 flex-col p-6 text-left">
              <h3 className="text-lg font-semibold text-brand">
                {dish.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {dish.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
