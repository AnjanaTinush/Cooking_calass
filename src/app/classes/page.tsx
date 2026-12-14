import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TimetableBooking } from "@/components/classes/TimetableBooking";
import { WhatsIncluded } from "@/components/classes/WhatsIncluded";
import { WhatYoullCook } from "@/components/classes/WhatYoullCook";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Cooking Class Timetable & Booking",
  description:
    "View daily Sri Lankan lunch and dinner cooking class times in Sri Lanka (UTC+05:30), pick a date, and request a booking for groups of 2 or more.",
};

export default function ClassesPage() {
  return (
    <div className="relative overflow-hidden bg-background">
      {/* 1. HERO BANNER (Matches About Us style) */}
      <section
        aria-labelledby="classes-hero-heading"
        className="relative overflow-hidden bg-brand pb-16 pt-32 text-center text-white sm:pb-20 sm:pt-40"
      >
        <Image
          src="/images/home/rice_currt.png"
          alt="Traditional Sri Lankan rice and curry"
          fill
          priority
          className="object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1a2a1e]/85 via-brand/85 to-brand/95"
        />

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <h1
            id="classes-hero-heading"
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Cooking Class Timetable
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Choose a lunch or dinner class and learn to cook traditional Sri
            Lankan dishes with fresh local ingredients.
          </p>
          <p className="mt-5 text-xs font-medium tracking-wide text-white/80 sm:text-sm">
            <Link href="/" className="hover:text-white hover:underline">
              Home
            </Link>{" "}
            <span className="mx-1.5 text-accent">&gt;&gt;</span>{" "}
            <span className="text-white">Timetable</span>
          </p>
        </div>
      </section>

      {/* 2. CHOOSE YOUR DATE AND CLASS + 3. COMPLETE THE BOOKING + 4. WHAT'S INCLUDED + 5. WHAT YOU'LL COOK */}
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <TimetableBooking />
        </Reveal>
        <Reveal>
          <WhatsIncluded />
        </Reveal>
        <Reveal>
          <WhatYoullCook />
        </Reveal>
      </div>
    </div>
  );
}
