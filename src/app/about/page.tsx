import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AboutSeoSections } from "@/components/about/AboutSeoSections";
import { ClientMomentsFeed } from "@/components/about/ClientMomentsFeed";
import { businessInfo, getLocationLabel } from "@/data/business";
import { JsonLd } from "@/components/seo/JsonLd";
import { businessId, breadcrumbSchema, socialMetadata } from "@/lib/seo";

const townLabel = getLocationLabel();

const pageTitle = "Meet Your Local Cooking Host in Negombo";
const pageDescription =
  "Meet your local cooking host in Negombo and discover the stories, ingredients and traditions behind authentic Sri Lankan cuisine.";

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
          alt=""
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
            id="about-hero-heading"
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Our Sri Lankan Cooking Story
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Welcome to our home kitchen in {townLabel}. We share authentic Sri
            Lankan recipes, fresh market spices, and warm hospitality passed
            down through generations.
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
          <div>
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
                  1,500+
                </p>
                <p className="mt-0.5 text-xs text-muted">Happy Guests</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground sm:text-3xl">
                  98%
                </p>
                <p className="mt-0.5 text-xs text-muted">5-Star Reviews</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground sm:text-3xl">
                  Top Rated
                </p>
                <p className="mt-0.5 text-xs text-muted">Local Experience</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground sm:text-3xl">
                  7+
                </p>
                <p className="mt-0.5 text-xs text-muted">Traditional Dishes</p>
              </div>
            </div>

            <div className="mt-8">
              <Link prefetch={false}
                href="/classes"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#294231]"
              >
                <span>Learn More</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Center Column: Stacked Photo Collage + Floating Badge */}
          <div className="relative mx-auto flex w-full max-w-[380px] flex-col items-center gap-4 py-4">
            {/* Top image */}
            <div className="relative h-32 w-56 self-start overflow-hidden rounded-2xl border-4 border-white shadow-md sm:h-36 sm:w-64">
              <Image
                src="/images/home/rice_currt.webp"
                alt="Plate of rice surrounded by vegetable curries and side dishes"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>

            {/* Middle main image + floating green badge */}
            <div className="relative h-48 w-64 self-center overflow-visible sm:h-52 sm:w-72">
              <div className="relative h-full w-full overflow-hidden rounded-2xl border-4 border-white shadow-lg">
                <Image
                  src="/images/home/rise_curry_2.webp"
                  alt="Rice and curry served on a banana leaf in a woven basket"
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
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
            <div className="relative h-32 w-56 self-start overflow-hidden rounded-2xl border-4 border-white shadow-md sm:h-36 sm:w-64">
              <Image
                src="/images/home/sambola.webp"
                alt="Bowl of orange coconut sambol with a serving spoon"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Culture & Highlights */}
          <div>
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
                <span>Warm, Welcoming Home Kitchen</span>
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

            <p className="mt-6 text-[11px] text-muted">
              * Based on guest feedback and local cooking class reviews.
            </p>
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
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-brand/80"
        />

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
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
              href="/classes"
              className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-brand"
            >
              <span>Discover More</span>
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
          <div className="relative mx-auto w-full max-w-[460px] pb-12">
            <div className="relative h-44 w-56 overflow-hidden rounded-2xl border-4 border-white shadow-md sm:h-48 sm:w-64">
              <Image
                src="/images/home/chicken.webp"
                alt="Bowl of red chicken curry with herbs and spices"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>

            <div className="relative -mt-12 ml-auto h-64 w-72 overflow-hidden rounded-2xl border-4 border-white shadow-lg sm:h-72 sm:w-80">
              <Image
                src="/images/home/batumoju.webp"
                alt="Eggplant moju with sliced chilies and greens in a white bowl"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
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
          <div>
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
                    Learn step-by-step techniques for rice, vegetable curries,
                    and coconut sambol you can recreate at home.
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
          <div className="rounded-2xl bg-white p-7 text-center shadow-lg">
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

          <div className="rounded-2xl bg-white p-7 text-center shadow-lg">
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

          <div className="rounded-2xl bg-white p-7 text-center shadow-lg">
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
              Cook 7+ authentic dishes hands-on and share a warm family meal
              together.
            </p>
          </div>
        </div>
      </section>

      {/* 6. SEPARATE CLIENT MOMENTS FEED */}
      <ClientMomentsFeed townLabel={townLabel} />

      {/* 7. WHAT OUR CUSTOMERS SAY */}
      <section
        aria-labelledby="testimonials-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24"
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Guest Stories
          </p>
          <h2
            id="testimonials-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-brand sm:text-4xl"
          >
            What Our Customers Say
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              name: "Sarah & Liam",
              role: "Travelers from Australia",
              quote:
                "The highlight of our trip! Everything was hands-on, from scraping fresh coconut to cooking curries in clay pots.",
              avatar: "/images/home/rice_currt.webp",
            },
            {
              name: "Marco Rossi",
              role: "Food Lover from Italy",
              quote:
                "Warm hospitality and incredible flavors. I finally understand how to balance Sri Lankan spices at home.",
              avatar: "/images/home/chicken.webp",
            },
            {
              name: "Chloe Bennett",
              role: "Guest from United Kingdom",
              quote:
                "Such a welcoming home kitchen. The eggplant moju and coconut sambol were the best dishes we tasted in Sri Lanka.",
              avatar: "/images/home/sambola.webp",
            },
          ].map((item) => (
            <article
              key={item.name}
              className="flex flex-col items-center rounded-2xl border border-brand/10 bg-white p-7 text-center shadow-sm"
            >
              <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-accent/40">
                <Image
                  src={item.avatar}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <p className="mt-5 text-sm leading-relaxed text-muted">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-5">
                <p className="text-sm font-bold text-foreground">{item.name}</p>
                <p className="text-xs text-muted">{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 8. MEET OUR WONDERFUL CHEFS / HOSTS */}
      <section
        aria-labelledby="chefs-heading"
        className="bg-[#f8faf8] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              Cooking With Classic Spices
            </p>
            <h2
              id="chefs-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-brand sm:text-4xl"
            >
              Meet Our Wonderful Hosts
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: businessInfo.hostName ?? "Lead Kitchen Host",
                role: "Traditional Clay-Pot Chef",
                image: "/images/home/rise_curry_2.webp",
                alt: "Rice and curry served on a banana leaf in a woven basket",
              },
              {
                name: "Spice & Market Guide",
                role: "Local Produce Specialist",
                image: "/images/home/batumoju.webp",
                alt: "Eggplant moju with sliced chilies and greens in a white bowl",
              },
              {
                name: "Home Hospitality Team",
                role: "Guest Experience & Table Host",
                image: "/images/home/sambola.webp",
                alt: "Bowl of orange coconut sambol with a serving spoon",
              },
            ].map((chef) => (
              <article
                key={chef.name}
                className="overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={chef.image}
                    alt={chef.alt}
                    fill
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-foreground">
                    {chef.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{chef.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AboutSeoSections />
    </div>
  );
}
