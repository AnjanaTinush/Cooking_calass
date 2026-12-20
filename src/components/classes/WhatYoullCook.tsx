import Image from "next/image";
import { siteColors } from "@/data/colors";
import { heroFeastDish } from "@/data/dishes";
import { WHAT_YOULL_COOK } from "@/data/timetable";

export function WhatYoullCook() {
  return (
    <section
      aria-labelledby="what-youll-cook-heading"
      className="scroll-mt-24"
      id="what-youll-cook"
    >
      <div className="reveal-on-scroll mb-8">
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

      <div className="grid items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12">
        <figure className="reveal-on-scroll mx-auto w-full max-w-[480px]" data-reveal-direction="scale">
          <div className="overflow-hidden rounded-full shadow-[0_12px_35px_rgba(36,49,39,0.22)]">
            <Image
              alt={heroFeastDish.alt}
              className="h-auto w-full"
              height={1000}
              sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, (min-width: 640px) 480px, 90vw"
              src={heroFeastDish.image}
              width={1000}
            />
          </div>
          <figcaption className="mt-5 text-center text-lg font-semibold text-brand">
            {heroFeastDish.name}
          </figcaption>
        </figure>

        <ul className="grid gap-x-6 sm:grid-cols-2">
          {WHAT_YOULL_COOK.map((dish) => (
            <li className="reveal-on-scroll border-b border-brand/15 py-4" key={dish.id}>
              <h3 className="text-base font-semibold text-brand">{dish.name}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {dish.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
