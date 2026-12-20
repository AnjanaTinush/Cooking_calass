import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AboutSeoSections } from "@/components/about/AboutSeoSections";
import { ClientMomentsFeed } from "@/components/about/ClientMomentsFeed";
import { ReviewsSection } from "@/components/home/HomeSeoSections";
import { businessInfo, getLocationLabel, hostListingUrl } from "@/data/business";
import { MIN_BOOKING_GUESTS, MAX_BOOKING_GUESTS, PRICE_PER_GUEST, RICE_AND_CURRY_MENU_TEXT } from "@/data/timetable";
import { JsonLd } from "@/components/seo/JsonLd";
import { businessId, breadcrumbSchema, socialMetadata } from "@/lib/seo";

const townLabel = getLocationLabel();

const pageTitle = "Meet Your Local Cooking Host | Negombo Cooking Class";
const pageDescription =
  "Meet your local host in Negombo and discover a Sri Lankan cooking class experience filled with traditional recipes, local spices and warm hospitality.";

export const metadata: Metadata = {
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  ...socialMetadata(pageTitle, pageDescription, "/about/"),
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: pageTitle,
    description: pageDescription,
    mainEntity: { "@id": businessId },
  };

  return (
    <div className="bg-white">
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbSchema({ name: "About Us", path: "/about/" })} />
      {/* 1. HERO BANNER */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative overflow-hidden bg-brand pb-16 pt-32 text-center text-white sm:pb-20 sm:pt-40"
      >
        <Image
          src="/images/home/rise_curry_2.webp"
          alt="Sri Lankan yellow rice and traditional curries served on a banana leaf in a woven basket"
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

        <div className="motion-hero relative mx-auto max-w-3xl px-4 sm:px-6">
          <h1
            id="about-hero-heading"
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Our Sri Lankan Cooking Story
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Join us in {townLabel} for an authentic Sri Lankan cooking
            class experience shaped by family recipes, fresh market spices and
            warm local hospitality.
          </p>
          <p className="mt-5 text-xs font-medium tracking-wide text-white/80 sm:text-sm">
            <Link prefetch={false} href="/" className="hover:text-white hover:underline">
              Home
            </Link>{" "}
            <span className="mx-1.5 text-accent-light">&gt;&gt;</span>{" "}
            <span className="text-white">About Us</span>
          </p>
        </div>
      </section>

      {/* 2. THREE-COLUMN INTRO + COLLAGE + STATS */}
      <section
        aria-labelledby="about-story-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr_1fr] lg:gap-8">
          {/* Left Column: Heading, Stats, CTA */}
          <div className="reveal-on-scroll" data-reveal-direction="left">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              About Our Kitchen
            </p>
            <h2
              id="about-story-heading"
              className="mt-2 text-3xl font-bold leading-tight text-brand sm:text-4xl"
            >
              A Taste of Sri Lanka
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {businessInfo.hostLearningStory ??
                "Every class begins with hand-picked spices, fresh coconut, and seasonal vegetables cooked the traditional way in clay pots."}
            </p>

            {/* 2x2 Stats Grid */}
            <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5">
              <div>
                <p className="text-2xl font-bold text-foreground sm:text-3xl">
                  ${PRICE_PER_GUEST}
                </p>
                <p className="mt-0.5 text-xs text-muted">USD per Person</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground sm:text-3xl">
                  4 hrs
                </p>
                <p className="mt-0.5 text-xs text-muted">Class Duration</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground sm:text-3xl">
                  {MIN_BOOKING_GUESTS}–{MAX_BOOKING_GUESTS}
                </p>
                <p className="mt-0.5 text-xs text-muted">Guests per Class</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground sm:text-3xl">
                  6
                </p>
                <p className="mt-0.5 text-xs text-muted">Vegetable Curries</p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-brand/10 bg-background p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-accent">Your Full Traditional Meal</p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Includes {RICE_AND_CURRY_MENU_TEXT}.
              </p>
            </div>

            <div className="mt-8">
              <Link prefetch={false}
                href="/classes"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#294231]"
              >
                <span>View Class Timetable</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Center Column: Stacked Photo Collage + Floating Badge */}
          <div className="reveal-on-scroll relative mx-auto flex w-full max-w-[380px] flex-col items-center gap-4 py-4" data-reveal-direction="scale">
            {/* Top image */}
            <div className="relative aspect-square w-36 self-start overflow-hidden rounded-full border-4 border-white shadow-md sm:w-40">
              <Image
                src="/images/dishes/hero-dhal-curry.webp"
                alt="Sri Lankan dhal curry with coconut milk and curry leaves in a clay dish"
                fill
                sizes="(min-width: 640px) 160px, 144px"
                className="object-cover"
              />
            </div>

            {/* Middle main image + floating green badge */}
            <div className="relative aspect-square w-64 max-w-full self-center overflow-visible sm:w-72">
              <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-white shadow-lg">
                <Image
                  src="/images/dishes/hero-rice-and-curry-optimized.webp"
                  alt="Sri Lankan rice and curry with dhal, eggplant moju, sambols and papadam"
                  fill
                  sizes="(min-width: 640px) 288px, 256px"
                  className="object-cover"
                />
              </div>

              {/* Floating dark green badge */}
              <div className="absolute -right-4 top-1/2 -translate-y-1/2 rounded-xl bg-brand px-4 py-3.5 text-white shadow-xl sm:-right-6">
                <svg
                  className="h-6 w-6 text-accent"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 2a10 10 0 1 0 10 10H12V2z" />
                  <path d="M12 12 2.1 9.1" />
                </svg>
                <p className="mt-2 text-xs font-semibold leading-snug">
                  Embrace
                  <br />
                  the tradition
                </p>
              </div>
            </div>

            {/* Bottom image */}
            <div className="relative aspect-square w-36 self-end overflow-hidden rounded-full border-4 border-white shadow-md sm:w-40">
              <Image
                src="/images/dishes/hero-coconut-sambol.webp"
                alt="Fresh Sri Lankan coconut sambol with lime in a clay dish"
                fill
                sizes="(min-width: 640px) 160px, 144px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Culture & Highlights */}
          <div className="reveal-on-scroll" data-reveal-direction="right">
            <h3 className="text-2xl font-bold leading-snug text-brand sm:text-3xl">
              Authentic Culture and Flavors, Where Tradition Comes Alive
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {businessInfo.familyTradition ??
                "Step away from busy tourist spots and experience genuine Sri Lankan home cooking in a relaxed, friendly setting."}
            </p>

            <ul className="mt-6 space-y-2.5 text-sm font-medium text-foreground">
              <li className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span>Fresh Local Spices &amp; Produce</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span>Warm, Welcoming Cooking Class</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span>Rich Culinary Heritage</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span>Hands-On From Start to Finish</span>
              </li>
            </ul>

          </div>
        </div>
      </section>

      {/* 3. FULL-WIDTH MID BANNER */}
      <section
        aria-labelledby="mid-banner-heading"
        className="relative overflow-hidden bg-brand py-20 text-center text-white sm:py-24"
      >
        <Image
          src="/images/home/batumoju.webp"
          alt="Caramelized Sri Lankan eggplant moju with curry leaves and traditional side dishes"
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-brand/80"
        />

        <div className="reveal-on-scroll relative mx-auto max-w-3xl px-4 sm:px-6" data-reveal-direction="scale">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-light">
            Discover Our Kitchen
          </p>
          <h2
            id="mid-banner-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            Endless flavor, natural charm
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            From grinding fresh coconut sambol to simmering aromatic curries,
            every step is hands-on, unhurried, and unforgettable.
          </p>
          <div className="mt-7">
            <Link prefetch={false}
              href="/classes/#timetable"
              className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-brand"
            >
              <span>Book Your Cooking Class</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US (BOTTOM SPLIT SECTION) */}
      <section
        aria-labelledby="why-choose-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24"
      >
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
          {/* Left Column: Overlapping Images + Floating White Card */}
          <div className="reveal-on-scroll relative mx-auto w-full max-w-[460px] pb-12" data-reveal-direction="left">
            <div className="relative aspect-square w-48 overflow-hidden rounded-full border-4 border-white shadow-md sm:w-56">
              <Image
                src="/images/dishes/hero-chicken-curry.webp"
                alt="Traditional Sri Lankan chicken curry in a clay dish"
                fill
                sizes="(min-width: 640px) 224px, 192px"
                className="object-cover"
              />
            </div>

            <div className="relative -mt-12 ml-auto aspect-square w-64 max-w-full overflow-hidden rounded-full border-4 border-white shadow-lg sm:w-80">
              <Image
                src="/images/dishes/hero-eggplant-moju.webp"
                alt="Caramelized Sri Lankan eggplant moju in a clay dish"
                fill
                sizes="(min-width: 640px) 320px, 256px"
                className="object-cover"
              />
            </div>

            {/* Floating white card */}
            <div className="relative z-10 -mt-16 mr-6 grid grid-cols-2 gap-4 rounded-2xl border border-brand/10 bg-white p-5 shadow-[0_12px_35px_rgba(36,49,39,0.1)]">
              <div>
                <h3 className="text-sm font-bold text-foreground">Freshness</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Locally sourced vegetables, spices, and fresh coconut daily.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">
                  Authenticity
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Real family recipes cooked in traditional clay pots.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Why Choose Us + 3 Feature Rows */}
          <div className="reveal-on-scroll" data-reveal-direction="right">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              Why Cook With Us
            </p>
            <h2
              id="why-choose-heading"
              className="mt-2 text-3xl font-bold leading-tight text-brand sm:text-4xl"
            >
              Perfect Experience for Food Lovers
            </h2>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">
                    Traditional Recipes
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    Learn to prepare {RICE_AND_CURRY_MENU_TEXT} that you can recreate at home.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">
                    Fresh Market Ingredients
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    Cook with aromatic Sri Lankan spices, curry leaves, and
                    seasonal produce prepared fresh for every session.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">
                    Friendly Home Atmosphere
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    Small-group classes where everyone cooks together and shares
                    a warm, memorable meal at the table.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 3-STEP EXPERIENCE BAND (Matching reference dark green strip) */}
      <section
        aria-label="How our cooking class works"
        className="bg-brand py-14 sm:py-16"
      >
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-3 sm:px-6">
          <div className="motion-lift reveal-on-scroll rounded-2xl bg-white p-7 text-center shadow-lg">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
            </div>
            <h3 className="mt-4 text-base font-bold text-foreground">
              Easy Booking
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Reserve your morning or evening cooking session online in just a
              few clicks.
            </p>
          </div>

          <div className="motion-lift reveal-on-scroll rounded-2xl bg-white p-7 text-center shadow-lg">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
            </div>
            <h3 className="mt-4 text-base font-bold text-foreground">
              Fresh Market Prep
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Explore local spices, fresh coconut, and seasonal produce prepared
              daily.
            </p>
          </div>

          <div className="motion-lift reveal-on-scroll rounded-2xl bg-white p-7 text-center shadow-lg">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                <path d="M7 2v20" />
                <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
              </svg>
            </div>
            <h3 className="mt-4 text-base font-bold text-foreground">
              Cook &amp; Enjoy Fresh
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Cook 6 vegetable curries, pol sambol, chicken or fish curry and
              rice, then enjoy papadam and a traditional dessert together.
            </p>
          </div>
        </div>
      </section>

      {/* 6. SEPARATE CLIENT MOMENTS FEED */}
      <ClientMomentsFeed townLabel={townLabel} />

      <ReviewsSection />

      <section aria-labelledby="chefs-heading" className="bg-[#f8faf8] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 id="chefs-heading" className="reveal-on-scroll text-center text-3xl font-bold tracking-tight text-brand sm:text-4xl">
            Meet Our Wonderful Hosts
          </h2>
          <div className="reveal-on-scroll mt-10 rounded-3xl border border-brand/10 bg-white p-6 sm:p-10" data-reveal-direction="scale">
            {businessInfo.hostPortrait && (
              <div className="relative mb-6 aspect-[4/3] max-w-md overflow-hidden rounded-2xl">
                <Image src={businessInfo.hostPortrait.src} alt={businessInfo.hostPortrait.alt} fill sizes="(max-width: 640px) 90vw, 448px" className="object-cover" />
              </div>
            )}
            <h3 className="text-2xl font-semibold text-brand">{businessInfo.hostName}</h3>
            <p className="mt-4 text-base leading-7 text-muted">
              {businessInfo.familyTradition} Learn how to prepare vegetables, extract coconut milk,
              and balance spices while Erangi guides you through the cooking process.
            </p>
            <a href={hostListingUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm font-semibold text-brand underline">
              Read more about your hosts on Airbnb
            </a>
          </div>
        </div>
      </section>
      <AboutSeoSections />
    </div>
  );
}
