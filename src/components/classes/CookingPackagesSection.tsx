import Image from "next/image";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import {
  DAILY_SESSIONS,
  MAX_BOOKING_GUESTS,
  MIN_BOOKING_GUESTS,
  PRICE_PER_GUEST,
} from "@/data/timetable";

const packageMenu = [
  "Red or white rice",
  "Six vegetable curries",
  "Chicken or fish curry",
  "Coconut sambol",
  "Papadam",
  "Traditional dessert",
];

const packageIncludes = [
  "All ingredients and cooking provisions",
  "Tea or coffee and mineral water",
  "Enjoy the lunch or dinner you prepare",
  "All recipes emailed after your class",
];

const sessionImages = {
  lunch: {
    src: "/images/dishes/negombo-cooking-class-lunch.webp",
    alt: "Sri Lankan rice and curry lunch with dhal, vegetables, coconut sambol and papadam at Negombo Cooking Class",
  },
  dinner: {
    src: "/images/dishes/negombo-cooking-class-dinner.webp",
    alt: "Sri Lankan rice and curry dinner with chicken curry, vegetables, coconut sambol and papadam served on a banana leaf in Negombo",
  },
};

export function CookingPackagesSection() {
  return (
    <section
      aria-labelledby="packages-heading"
      className="scroll-mt-24 bg-background py-14 sm:py-20"
      id="packages"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
            COOKING PACKAGES
          </p>
          <h2 id="packages-heading" className="mt-2 text-3xl font-semibold tracking-tight text-brand sm:text-4xl">
            Choose Your Cooking Experience
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            Join us in Negombo for a hands-on Sri Lankan lunch or dinner cooking class.
            Both packages include a full traditional meal with no hidden charges.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {DAILY_SESSIONS.map((session) => (
            <Reveal key={session.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-brand/10 bg-white shadow-sm">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={sessionImages[session.id].src}
                    alt={sessionImages[session.id].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" aria-hidden="true" />
                  <span className="absolute bottom-4 left-5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand">
                    {session.id === "lunch" ? "Morning session" : "Evening session"}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold text-brand sm:text-2xl">{session.name}</h3>
                      <p className="mt-1 text-sm font-semibold text-accent">{session.timeLabel}</p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-3xl font-bold tracking-tight text-brand">${PRICE_PER_GUEST} <span className="text-sm font-semibold">USD</span></p>
                      <p className="text-xs text-muted">per person</p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-y border-brand/10 py-3 text-sm font-medium text-muted">
                    <span>{session.windowLabel}</span>
                    <span>{MIN_BOOKING_GUESTS}–{MAX_BOOKING_GUESTS} guests</span>
                    <span>Sri Lanka time</span>
                  </div>
                  <Link prefetch={false} href="/classes/#timetable" className={`${buttonStyles} mt-5 w-full bg-brand text-white hover:bg-[#294231]`}>
                    Check Dates &amp; Book
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 rounded-3xl border border-brand/10 bg-white p-5 sm:p-8">
          <h3 className="text-xl font-semibold text-brand">Included in Both Packages</h3>
          <div className="mt-5 grid gap-6 md:grid-cols-2 md:gap-10">
            <div>
              <h4 className="font-semibold text-accent">What you&apos;ll cook</h4>
              <ul className="mt-3 grid gap-x-4 gap-y-2 text-sm leading-6 text-muted sm:grid-cols-2">
                {packageMenu.map((dish) => (
                  <li key={dish} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {dish}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-brand/10 pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <h4 className="font-semibold text-accent">What&apos;s included</h4>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                {packageIncludes.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span aria-hidden="true" className="font-semibold text-brand">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-5 border-t border-brand/10 pt-4 text-sm leading-6 text-muted">
            Book early as places are limited and fresh ingredients are prepared for each class.
            For more information, <Link prefetch={false} href="/contact/" className="font-semibold text-brand underline">contact us anytime</Link>.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
