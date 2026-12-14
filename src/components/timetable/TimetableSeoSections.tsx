"use client";

import Link from "next/link";
import { useState } from "react";
import { buttonStyles } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { CookingClass } from "@/data/classes";
import { siteColors } from "@/data/colors";

const bookingFaqs = [
  {
    q: "How far in advance should I book my cooking class in Negombo?",
    a: "We recommend booking at least 24 hours in advance so we can source fresh ingredients from the local market, though same-day requests are welcome via WhatsApp.",
  },
  {
    q: "What is the minimum and maximum group size?",
    a: "Classes run for groups of 2 or more guests, with small-group sessions capped at around 8 guests so everyone gets hands-on guidance.",
  },
  {
    q: "Can I change my session time after booking?",
    a: "Yes, subject to availability—just message us on WhatsApp or email at least 12 hours before your scheduled class.",
  },
];

export function TimetableSeoSections({
  cookingClasses,
}: {
  cookingClasses: CookingClass[];
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      {/* Class Packages & Menu */}
      <section
        aria-labelledby="timetable-packages-heading"
        className="bg-surface/60 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="text-center">
            <p
              className="text-sm font-semibold uppercase tracking-[0.16em]"
              style={{ color: siteColors.accent }}
            >
              CLASS PACKAGES
            </p>
            <h2
              className="mt-2 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
              id="timetable-packages-heading"
            >
              Choose Your Cooking Experience
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {cookingClasses.map((pkg, idx) => (
              <Reveal key={pkg.slug} delayMs={idx * 90}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-brand/10 bg-white p-6 shadow-xs transition-transform duration-300 hover:-translate-y-1">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted">
                      <span>{pkg.duration}</span>
                      <span>{pkg.level}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-semibold text-brand">
                      {pkg.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {pkg.description}
                    </p>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand">
                      What You&apos;ll Be Cooking
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-foreground/85">
                      {pkg.menu.map((dish) => (
                        <li key={dish}>• {dish}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-4 border-t border-brand/10">
                    <Link
                      className={`${buttonStyles} w-full bg-brand text-center text-white hover:bg-[#294231]`}
                      href={`/reserve?class=${pkg.slug}`}
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Package Includes, Class Duration & Booking Process */}
      <section
        aria-labelledby="timetable-details-heading"
        className="bg-white py-14 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3">
          <Reveal delayMs={0}>
            <div className="h-full rounded-3xl border border-brand/10 bg-surface/50 p-6">
              <p
                className="text-xs font-semibold uppercase tracking-[0.16em]"
                style={{ color: siteColors.accent }}
              >
                PACKAGE INCLUDES
              </p>
              <h2
                className="mt-2 text-xl font-semibold text-brand"
                id="timetable-details-heading"
              >
                What&apos;s Included in Your Cooking Class
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                <li>• Fresh market ingredients &amp; whole spices</li>
                <li>• Welcome drink &amp; bottled water</li>
                <li>• Full sit-down Sri Lankan meal you cooked</li>
                <li>• Take-home recipe notes</li>
              </ul>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="h-full rounded-3xl border border-brand/10 bg-surface/50 p-6">
              <p
                className="text-xs font-semibold uppercase tracking-[0.16em]"
                style={{ color: siteColors.accent }}
              >
                CLASS DURATION
              </p>
              <h2 className="mt-2 text-xl font-semibold text-brand">
                Plan Your Cooking Experience
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                Each Sri Lankan rice and curry cooking class lasts 2.5 to 3
                hours from welcome drink to dining. Whether you prefer a small
                group or a private cooking class in Negombo, cooking class
                booking in Negombo is quick and flexible.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={200}>
            <div className="h-full rounded-3xl border border-brand/10 bg-surface/50 p-6">
              <p
                className="text-xs font-semibold uppercase tracking-[0.16em]"
                style={{ color: siteColors.accent }}
              >
                BOOKING PROCESS
              </p>
              <h2 className="mt-2 text-xl font-semibold text-brand">
                How to Reserve Your Cooking Class
              </h2>
              <ol className="mt-3 space-y-2 text-sm leading-6 text-muted">
                <li>1. Choose your preferred date &amp; session time</li>
                <li>2. Share your group size &amp; dietary preferences</li>
                <li>3. Receive instant confirmation &amp; Negombo pin</li>
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Dietary Options & Booking Policy */}
      <section
        aria-labelledby="dietary-heading"
        className="bg-surface/60 py-14 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2">
          <Reveal direction="left">
            <div className="h-full rounded-3xl border border-brand/10 bg-white p-6 shadow-xs">
              <p
                className="text-xs font-semibold uppercase tracking-[0.16em]"
                style={{ color: siteColors.accent }}
              >
                DIETARY OPTIONS
              </p>
              <h2
                className="mt-2 text-2xl font-semibold text-brand"
                id="dietary-heading"
              >
                Dietary Preferences and Special Requirements
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
                Vegetarian, vegan, dairy-free, and gluten-free menus are
                available for every class. Simply note any allergies or
                preferences when reserving.
              </p>
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="h-full rounded-3xl border border-brand/10 bg-white p-6 shadow-xs">
              <p
                className="text-xs font-semibold uppercase tracking-[0.16em]"
                style={{ color: siteColors.accent }}
              >
                BOOKING POLICY
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-brand">
                Booking and Cancellation Information
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
                Free rescheduling or cancellation up to 24 hours before your
                cooking class. Flexible payment options are available upon
                confirmation.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section
        aria-labelledby="timetable-faq-heading"
        className="bg-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal className="text-center">
            <p
              className="text-sm font-semibold uppercase tracking-[0.16em]"
              style={{ color: siteColors.accent }}
            >
              FAQ
            </p>
            <h2
              className="mt-2 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
              id="timetable-faq-heading"
            >
              Cooking Class Booking FAQs
            </h2>
          </Reveal>

          <div className="mt-8 space-y-3">
            {bookingFaqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <Reveal key={item.q} delayMs={idx * 70}>
                  <div className="rounded-2xl border border-brand/10 bg-surface/40 shadow-xs">
                    <button
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-brand"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      type="button"
                    >
                      <span>{item.q}</span>
                      <span className="text-xl leading-none text-muted">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm leading-6 text-muted">
                        {item.a}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        aria-labelledby="timetable-cta-heading"
        className="bg-brand py-16 text-center text-white sm:py-20"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal direction="scale">
            <h2
              className="text-3xl font-semibold tracking-tight sm:text-4xl"
              id="timetable-cta-heading"
            >
              Reserve Your Cooking Class in Negombo
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-white/85">
              Pick your preferred morning or evening session and enjoy an
              unforgettable Sri Lankan cooking experience.
            </p>
            <div className="mt-7 flex justify-center">
              <Link
                className={`${buttonStyles} bg-white text-brand hover:bg-white/90`}
                href="/reserve"
              >
                Book Now
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
