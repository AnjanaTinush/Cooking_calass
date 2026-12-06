import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { KitchenOrbitGallery } from "@/components/about/KitchenOrbitGallery";
import { buttonStyles } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { businessInfo, getLocationLabel } from "@/data/business";
import { siteName } from "@/data/site";

const townLabel = getLocationLabel();

const pageTitle = `Meet Your Sri Lankan Cooking Class Host in ${townLabel}`;
const pageDescription = businessInfo.hostName
  ? `Meet ${businessInfo.hostName} in ${townLabel}, see the kitchen, and learn how we make Sri Lankan rice and curry, vegetable curries, and coconut sambol.`
  : `Meet your Sri Lankan cooking class host in ${townLabel}, see how we cook, and learn how we make Sri Lankan rice and curry, vegetable curries, and coconut sambol.`;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `${pageTitle} | ${siteName}`,
    description: pageDescription,
    url: "/about",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${pageTitle} | ${siteName}`,
    description: pageDescription,
  },
};

const traditionCards = [
  {
    title: "Vegetable Curries",
    description:
      "Learn how we season and cook local vegetables to bring different flavors to one rice and curry meal.",
  },
  {
    title: "Coconut Sambol",
    description:
      "Make coconut sambol and taste how it pairs with rice and curry.",
  },
  {
    title: "Sharing the Meal",
    description:
      "Sit down together to enjoy the dishes you helped prepare, with papadam and a traditional Sri Lankan dessert.",
  },
];

export default function AboutPage() {
  const hasGallery = businessInfo.kitchenGallery.length > 0;
  const hasPortrait = Boolean(businessInfo.hostPortrait);

  return (
    <div className="bg-white">
      {/* 1. ABOUT HERO */}
      <section
        aria-labelledby="about-hero-heading"
        className="mx-auto max-w-7xl px-4 pb-12 pt-28 sm:px-6 sm:pb-16 sm:pt-32"
      >
        <div
          className={`grid items-center gap-10 ${
            hasPortrait ? "lg:grid-cols-[1.1fr_0.9fr] lg:gap-12" : ""
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              MEET YOUR HOST
            </p>
            <h1
              id="about-hero-heading"
              className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-brand sm:text-5xl"
            >
              Meet Your Sri Lankan Cooking Class Host
            </h1>
            <p className="mt-5 text-base leading-7 text-muted sm:text-lg sm:leading-8">
              {businessInfo.hostName && businessInfo.hostLearningStory
                ? `I’m ${businessInfo.hostName}, your cooking class host in ${townLabel}. ${businessInfo.hostLearningStory} Today, I welcome travelers into my kitchen to make Sri Lankan rice and curry and share the meal we cook together.`
                : `Welcome to our kitchen in ${townLabel}. We welcome travelers to cook Sri Lankan rice and curry using fresh local ingredients and share the meal we prepare together.`}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/classes#timetable"
                className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
              >
                View Class Times
              </Link>
              <a
                href={hasGallery ? "#kitchen-gallery" : "#recipes-traditions"}
                className="inline-flex min-h-11 items-center text-sm font-semibold text-brand underline decoration-brand/35 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                See Inside Our Kitchen
              </a>
            </div>
          </div>

          {businessInfo.hostPortrait ? (
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-brand/15 bg-[#f7f8f6] shadow-sm">
                <Image
                  src={businessInfo.hostPortrait.src}
                  alt={businessInfo.hostPortrait.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* 2. RECIPES AND TRADITIONS */}
      <section
        id="recipes-traditions"
        aria-labelledby="recipes-traditions-heading"
        className="bg-[#f7f8f6] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2
              id="recipes-traditions-heading"
              className="text-2xl font-semibold tracking-tight text-brand sm:text-4xl"
            >
              The Recipes and Traditions We Share
            </h2>
            <p className="mt-3 text-base leading-7 text-muted">
              Learn how a Sri Lankan rice and curry meal comes together. We use
              fresh local ingredients to prepare rice, vegetable curries, and
              coconut sambol, then sit down together for lunch or dinner.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {traditionCards.map((card, index) => (
              <Reveal key={card.title} delayMs={index * 90}>
                <article className="h-full rounded-2xl border border-brand/10 bg-white p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-brand">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
                    {card.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          {businessInfo.familyTradition ? (
            <Reveal delayMs={240}>
              <p className="mt-6 max-w-3xl rounded-2xl border border-accent/20 bg-white px-5 py-4 text-sm leading-6 text-foreground sm:text-base">
                {businessInfo.familyTradition}
              </p>
            </Reveal>
          ) : null}
        </div>
      </section>

      {/* 3. INSIDE OUR KITCHEN */}
      {hasGallery ? (
        <div id="kitchen-gallery">
          <KitchenOrbitGallery
            photos={businessInfo.kitchenGallery}
            townLabel={townLabel}
          />
        </div>
      ) : null}

      {/* 4. BOOKING CTA */}
      <section
        aria-labelledby="about-cta-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20"
      >
        <div className="rounded-3xl bg-brand px-6 py-10 text-white sm:px-10 sm:py-12">
          <div className="max-w-2xl">
            <h2
              id="about-cta-heading"
              className="text-2xl font-semibold tracking-tight sm:text-4xl"
            >
              Come Cook With Us
            </h2>
            <p className="mt-3 text-base leading-7 text-white/85 sm:text-lg">
              Choose a daily lunch or dinner class for your group of two or
              more.
            </p>
            <Link
              href="/classes#timetable"
              className={`${buttonStyles} mt-6 bg-white text-brand hover:bg-[#f4d5ba]`}
            >
              View Timetable &amp; Book
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
