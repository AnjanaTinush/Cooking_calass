import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TimetableBooking } from "@/components/classes/TimetableBooking";
import { WhatsIncluded } from "@/components/classes/WhatsIncluded";
import { WhatYoullCook } from "@/components/classes/WhatYoullCook";

export const metadata: Metadata = {
  title: "Cooking Class Timetable & Booking",
  description:
    "View daily Sri Lankan lunch and dinner cooking class times in Sri Lanka (UTC+05:30), pick a date, and request a booking for groups of 2 or more.",
};

export default function ClassesPage() {
  return (
    <div className="relative overflow-hidden">
      {/* 1. HERO BANNER WITH TORN-PAPER BOTTOM EDGE */}
      <section
        aria-labelledby="classes-hero-heading"
        className="relative overflow-hidden bg-brand pb-20 pt-32 text-center text-white sm:pb-24 sm:pt-40"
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
          className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(198,120,66,0.22),_transparent_55%),linear-gradient(180deg,_rgba(26,42,30,0.92)_0%,_rgba(53,83,61,0.96)_100%)]"
        />

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <span className="inline-block rounded-full border border-white/40 px-4 py-1 text-xs font-medium tracking-wide text-white/90">
            Daily Classes · Groups of 2+ · Sri Lanka Time
          </span>
          <h1
            id="classes-hero-heading"
            className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Cooking Class Timetable
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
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

        {/* Torn-paper / organic wave bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 leading-none"
        >
          <svg
            viewBox="0 0 1440 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-full sm:h-12"
            preserveAspectRatio="none"
          >
            <path
              d="M0 28L38 19L74 31L115 16L158 29L201 18L244 33L288 15L331 28L376 20L419 34L464 17L509 29L553 16L598 31L642 18L687 29L731 14L775 30L820 19L864 32L908 16L953 28L997 19L1042 33L1086 15L1131 29L1175 18L1220 31L1264 17L1309 28L1353 19L1397 30L1440 21V56H0V28Z"
              fill="#ffffff"
            />
          </svg>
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
