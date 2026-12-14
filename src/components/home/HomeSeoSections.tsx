"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { buttonStyles } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { CookingClass } from "@/data/classes";
import { siteColors } from "@/data/colors";

export function IntroductionSection() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="bg-surface/60 py-14 sm:py-20"
      id="introduction"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p
            className="text-sm font-semibold uppercase tracking-[0.16em]"
            style={{ color: siteColors.accent }}
          >
            AUTHENTIC SRI LANKAN COOKING
          </p>
          <h2
            className="mt-2 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
            id="intro-heading"
          >
            Discover the True Taste of Sri Lanka
          </h2>
          <p className="mt-4 text-base leading-7 text-muted sm:text-lg">
            Step into a warm, welcoming home kitchen in Negombo, Sri Lanka, and
            immerse yourself in authentic Sri Lankan cooking. Ranked among the
            most rewarding things to do in Negombo, our hands-on Negombo cooking
            class lets you grind fresh spices, simmer traditional curries in
            clay pots, and share a memorable Sri Lankan cooking class meal
            crafted by your own hands.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function CookingPackagesSection({
  cookingClasses,
}: {
  cookingClasses: CookingClass[];
}) {
  return (
    <section
      aria-labelledby="packages-heading"
      className="bg-background py-14 sm:py-20"
      id="packages"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className="text-sm font-semibold uppercase tracking-[0.16em]"
              style={{ color: siteColors.accent }}
            >
              COOKING PACKAGES
            </p>
            <h2
              className="mt-2 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
              id="packages-heading"
            >
              Explore Our Sri Lankan Cooking Classes
            </h2>
          </div>
          <Link
            className="text-sm font-semibold text-brand underline-offset-4 hover:underline"
            href="/classes"
          >
            Compare all packages →
          </Link>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cookingClasses.slice(0, 3).map((pkg, idx) => (
            <Reveal key={pkg.slug} delayMs={idx * 100}>
              <article className="group flex h-full flex-col justify-between rounded-3xl border border-brand/10 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                    <span>{pkg.duration}</span>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-white"
                      style={{ backgroundColor: siteColors.accent }}
                    >
                      {pkg.level}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold text-brand">
                    {pkg.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {pkg.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3 pt-4 border-t border-brand/10">
                  <Link
                    className={`${buttonStyles} flex-1 bg-brand text-center text-white hover:bg-[#294231]`}
                    href={`/reserve?class=${pkg.slug}`}
                  >
                    Book Class
                  </Link>
                  <Link
                    className="text-sm font-semibold text-brand hover:underline"
                    href={`/classes/${pkg.slug}`}
                  >
                    Details
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const whyChooseItems = [
  {
    title: "Warm Local Host",
    description:
      "Learn directly from an experienced Sri Lankan home cook who shares family recipes, spice secrets, and local stories.",
  },
  {
    title: "Fresh Market Ingredients",
    description:
      "Cook with hand-picked tropical vegetables, freshly grated coconut, and aromatic whole spices sourced daily in Negombo.",
  },
  {
    title: "100% Hands-On Experience",
    description:
      "No passive demonstrations—you chop, temper, grind on a traditional stone, and cook over clay pots yourself.",
  },
  {
    title: "Dietary Friendly",
    description:
      "Vegetarian, vegan, and gluten-free menus are happily accommodated with prior notice.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="bg-surface/60 py-14 sm:py-20"
      id="why-choose-us"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p
            className="text-sm font-semibold uppercase tracking-[0.16em]"
            style={{ color: siteColors.accent }}
          >
            WHY CHOOSE US
          </p>
          <h2
            className="mt-2 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
            id="why-choose-heading"
          >
            Why Cook With Us in Negombo?
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseItems.map((item, idx) => (
            <Reveal key={item.title} delayMs={idx * 90}>
              <div className="h-full rounded-2xl border border-brand/10 bg-white p-5 shadow-xs transition-transform duration-300 hover:-translate-y-1">
                <h3 className="text-lg font-semibold text-brand">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const galleryPhotos = [
  {
    src: "/images/home/rice_currt.png",
    alt: "Traditional Sri Lankan rice and curry spread prepared in Negombo",
  },
  {
    src: "/images/home/sambola.png",
    alt: "Freshly pounded coconut sambol with lime and chili",
  },
  {
    src: "/images/home/batumoju.png",
    alt: "Authentic Sri Lankan brinjal moju",
  },
  {
    src: "/images/home/chicken.png",
    alt: "Slow-simmered Sri Lankan chicken curry in clay pot",
  },
];

export function PhotoGallerySection() {
  return (
    <section
      aria-labelledby="gallery-heading"
      className="bg-background py-14 sm:py-20"
      id="gallery"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className="text-sm font-semibold uppercase tracking-[0.16em]"
              style={{ color: siteColors.accent }}
            >
              PHOTO GALLERY
            </p>
            <h2
              className="mt-2 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
              id="gallery-heading"
            >
              A Taste of Our Cooking Experience
            </h2>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {galleryPhotos.map((photo, idx) => (
            <Reveal key={photo.src} delayMs={idx * 80} direction="scale">
              <div className="group relative aspect-square overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-xs">
                <Image
                  alt={photo.alt}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  src={photo.src}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const reviews = [
  {
    name: "Sarah & Tom",
    country: "United Kingdom",
    quote:
      "The highlight of our trip to Negombo! Learning how to roast spices and cook in clay pots felt so authentic, and the feast afterwards was unforgettable.",
  },
  {
    name: "Lukas Meyer",
    country: "Germany",
    quote:
      "Warm hospitality, super clean kitchen, and easy-to-follow instructions. I have already made the coconut sambol twice since returning home!",
  },
  {
    name: "Chloe Martin",
    country: "Australia",
    quote:
      "A must-do Sri Lankan cooking class in Negombo. Great pace, delicious vegetarian options, and wonderful local stories.",
  },
];

export function ReviewsSection() {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="bg-surface/60 py-14 sm:py-20"
      id="reviews"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p
            className="text-sm font-semibold uppercase tracking-[0.16em]"
            style={{ color: siteColors.accent }}
          >
            GUEST REVIEWS
          </p>
          <h2
            className="mt-2 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
            id="reviews-heading"
          >
            What Our Guests Say
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviews.map((review, idx) => (
            <Reveal key={review.name} delayMs={idx * 100}>
              <blockquote className="flex h-full flex-col justify-between rounded-3xl border border-brand/10 bg-white p-6 shadow-xs">
                <p className="text-sm leading-6 text-foreground/85">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <footer className="mt-4 border-t border-brand/10 pt-3">
                  <p className="text-sm font-semibold text-brand">
                    {review.name}
                  </p>
                  <p className="text-xs text-muted">{review.country}</p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LocationSection() {
  return (
    <section
      aria-labelledby="location-heading"
      className="bg-background py-14 sm:py-20"
      id="location"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal direction="left">
          <p
            className="text-sm font-semibold uppercase tracking-[0.16em]"
            style={{ color: siteColors.accent }}
          >
            LOCATION
          </p>
          <h2
            className="mt-2 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
            id="location-heading"
          >
            Find Our Cooking Class in Negombo
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            Conveniently located in Negombo, Sri Lanka—just minutes from
            Negombo Beach, the Negombo Lagoon, and 20 minutes from Bandaranaike
            International Airport (CMB).
          </p>
          <ul className="mt-4 space-y-2 text-sm text-foreground/85">
            <li>• 5–10 mins from Negombo Beach hotels &amp; guesthouses</li>
            <li>• 20 mins from Colombo International Airport (CMB)</li>
            <li>• Tuk-tuk &amp; taxi drop-off right at our gate</li>
          </ul>
          <div className="mt-6">
            <Link
              className={`${buttonStyles} border border-brand/25 bg-white text-brand hover:bg-brand/5`}
              href="/contact"
            >
              Get Directions &amp; Contact
            </Link>
          </div>
        </Reveal>

        <Reveal direction="right">
          <div className="rounded-3xl border border-brand/10 bg-white p-6 shadow-xs">
            <h3 className="text-lg font-semibold text-brand">
              Negombo Home Kitchen
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Exact street address and Google Maps pin are sent immediately upon
              booking confirmation, along with local tuk-tuk tips.
            </p>
            <div className="mt-4 rounded-2xl bg-surface/70 p-4 text-sm text-brand">
              Daily Sessions: Morning (Lunch) &amp; Evening (Dinner)
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "Do I need any prior cooking experience?",
    a: "Not at all! Our hands-on Sri Lankan cooking class in Negombo is designed for all skill levels, from complete beginners to avid home cooks.",
  },
  {
    q: "Can you accommodate vegetarian or vegan guests?",
    a: "Yes, Sri Lankan cuisine is naturally rich in plant-based curries. With 6 traditional vegetable curries, rice, coconut sambol, and papadam, we can easily tailor the menu—just let us know your dietary preferences when booking.",
  },
  {
    q: "How long does the cooking class take?",
    a: "Each Lunch (10:00 AM – 2:00 PM) and Dinner (4:00 PM – 8:00 PM) session lasts between 3 to 4 hours, including welcome tea or coffee, hands-on cooking, and sitting down to enjoy the full meal you created.",
  },
  {
    q: "Do we get the recipes to take home?",
    a: "Yes! All the authentic Sri Lankan recipes you learn during the demonstration will be emailed to you upon completion of the class so you can recreate them at home.",
  },
  {
    q: "How much does the Negombo cooking class cost and are there hidden charges?",
    a: "A Lunch or Dinner cooking class is $30 USD per person with no hidden charges. All provisions, fresh ingredients, tea or coffee, and bottled mineral water are provided.",
  },
  {
    q: "What is the minimum and maximum group size?",
    a: "We accept a minimum of 2 guests and a maximum of 8 guests per session to keep the class intimate and interactive. Please confirm your booking early as spaces are limited.",
  },
  {
    q: "What Sri Lankan dishes will we learn to cook?",
    a: "Guests learn to prepare fragrant Red or White Rice, 6 Vegetable Curries, Chicken or Fish Curry, fresh Coconut Sambol, crisp Papadam, and a Traditional Sri Lankan Dessert.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-surface/60 py-14 sm:py-20"
      id="faq"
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
            id="faq-heading"
          >
            Frequently Asked Questions
          </h2>
        </Reveal>

        <div className="mt-8 space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal key={item.q} delayMs={idx * 60}>
                <div className="rounded-2xl border border-brand/10 bg-white shadow-xs">
                  <button
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-brand"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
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
  );
}

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="py-16 sm:py-20"
      id="book-now"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <Reveal direction="scale">
          <h2
            className="text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
            id="final-cta-heading"
          >
            Ready to Cook Like a Local?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-muted">
            Join our hands-on Sri Lankan cooking class in Negombo and take home
            unforgettable flavors and memories.
          </p>
          <div className="mt-7 flex justify-center">
            <Link
              className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
              href="/reserve"
            >
              Reserve Your Cooking Class
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
