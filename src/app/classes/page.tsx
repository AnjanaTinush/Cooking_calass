import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, socialMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { TimetableBooking } from "@/components/classes/TimetableBooking";
import { WhatsIncluded } from "@/components/classes/WhatsIncluded";
import { WhatYoullCook } from "@/components/classes/WhatYoullCook";
import { Reveal } from "@/components/ui/Reveal";
import { buttonStyles } from "@/components/ui/Button";
import { whatsappHref } from "@/data/business";
import { MIN_BOOKING_GUESTS, MAX_BOOKING_GUESTS, PRICE_PER_GUEST } from "@/data/timetable";

const pageTitle = "Sri Lankan Cooking Classes & Timetable in Negombo";
const pageDescription =
  "Explore hands-on cooking classes in Negombo, view lunch and dinner session times, enquire about private groups and book your preferred date.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  ...socialMetadata(pageTitle, pageDescription, "/classes/"),
};

export default function ClassesPage() {
  return (
    <div className="relative overflow-hidden bg-background">
      <JsonLd data={breadcrumbSchema({ name: "Cooking Class Timetable", path: "/classes/" })} />
      {/* 1. HERO BANNER (Matches About Us style) */}
      <section
        aria-labelledby="classes-hero-heading"
        className="relative overflow-hidden bg-brand pb-16 pt-32 text-center text-white sm:pb-20 sm:pt-40"
      >
        <Image
          src="/images/home/rice_currt.webp"
          alt="Sri Lankan rice, dhal and vegetable curries with crisp papadam, prepared in a Negombo cooking class"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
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
            Cooking Classes in Negombo
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Choose a lunch or dinner class and learn to cook traditional Sri
            Lankan dishes with fresh local ingredients.
          </p>
          <p className="mt-3 text-sm font-semibold text-white">${PRICE_PER_GUEST} USD per person · 3–4 hours · {MIN_BOOKING_GUESTS}–{MAX_BOOKING_GUESTS} guests</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="#timetable" className={`${buttonStyles} bg-white text-brand hover:bg-white/90`}>Book Your Cooking Class</Link>
            <Link href="/#faq" className={`${buttonStyles} border border-white/50 text-white hover:bg-white/10`}>Frequently Asked Questions</Link>
          </div>
          <p className="mt-5 text-xs font-medium tracking-wide text-white/80 sm:text-sm">
            <Link prefetch={false} href="/" className="hover:text-white hover:underline">
              Home
            </Link>{" "}
            <span className="mx-1.5 text-accent-light">&gt;&gt;</span>{" "}
            <span className="text-white">Timetable</span>
          </p>
        </div>
      </section>

      {/* 2. CHOOSE YOUR DATE AND CLASS + 3. COMPLETE THE BOOKING + 4. WHAT'S INCLUDED + 5. WHAT YOU'LL COOK */}
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <section aria-labelledby="private-classes-heading" id="private-classes" className="scroll-mt-24 rounded-3xl border border-brand/15 bg-white p-6 sm:p-8">
            <h2 id="private-classes-heading" className="text-2xl font-semibold text-brand sm:text-3xl">
              Private Cooking Classes in Negombo
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-muted sm:text-base">
              Visiting as a couple, family or small group? Enquire about a private
              hands-on session for {MIN_BOOKING_GUESTS} to {MAX_BOOKING_GUESTS} guests.
              Tell us your preferred date, group size and dietary needs so we can
              discuss availability and tailor your cooking experience.
            </p>
            <a href={whatsappHref} className={`${buttonStyles} mt-5 bg-brand text-white hover:bg-[#294231]`}>
              Enquire About a Private Class
            </a>
          </section>
        </Reveal>
        <Reveal>
          <TimetableBooking />
        </Reveal>
        <Reveal>
          <WhatsIncluded />
        </Reveal>
        <Reveal>
          <WhatYoullCook />
        </Reveal>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="#timetable" className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}>Book Your Cooking Class</Link>
          <Link href="/#faq" className={`${buttonStyles} border border-brand/25 bg-white text-brand hover:bg-brand/5`}>Frequently Asked Questions</Link>
        </div>
      </div>
    </div>
  );
}
