import type { Metadata } from "next";
import Image from "next/image";
import { TimetableBooking } from "@/components/classes/TimetableBooking";
import { WhatsIncluded } from "@/components/classes/WhatsIncluded";
import { WhatYoullCook } from "@/components/classes/WhatYoullCook";
import { siteColors } from "@/data/colors";

export const metadata: Metadata = {
  title: "Cooking Class Timetable & Booking",
  description:
    "View daily Sri Lankan lunch and dinner cooking class times in Sri Lanka (UTC+05:30), pick a date, and request a booking for groups of 2 or more.",
};

export default function ClassesPage() {
  return (
    <div className="relative overflow-hidden">
      {/* 1. PAGE INTRO with subtle circular food imagery and dotted curve accent */}
      <section className="relative bg-background">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 sm:py-12 md:grid-cols-[1.25fr_0.75fr] md:items-center">
          <div>
            <p
              className="text-sm font-semibold uppercase tracking-[0.16em]"
              style={{ color: siteColors.accent }}
            >
              Daily Classes · Groups of 2 or more · Sri Lanka time
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-brand sm:text-5xl">
              Cooking Class Timetable
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Choose a lunch or dinner class and learn to cook traditional Sri
              Lankan dishes with fresh local ingredients.
            </p>
          </div>

          <div
            aria-hidden="true"
            className="relative hidden justify-end md:flex"
          >
            <div className="relative size-44 lg:size-52">
              <div
                className="absolute -inset-3 rounded-full border-2 border-dashed"
                style={{ borderColor: `${siteColors.brand}35` }}
              />
              <div className="relative size-full overflow-hidden rounded-full bg-white">
                <Image
                  alt=""
                  className="object-cover"
                  fill
                  sizes="208px"
                  src="/images/home/rice_currt.png"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CHOOSE YOUR DATE AND CLASS + 3. COMPLETE THE BOOKING + 4. WHAT'S INCLUDED + 5. WHAT YOU'LL COOK */}
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 sm:py-14">
        <TimetableBooking />
        <WhatsIncluded />
        <WhatYoullCook />
      </div>
    </div>
  );
}
