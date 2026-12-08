"use client";

import Image from "next/image";
import { useState } from "react";

export type MomentCategory =
  | "All"
  | "Market & Prep"
  | "Hands-On Cooking"
  | "Clay-Pot Curries"
  | "Shared Feast";

export type ClientMoment = {
  id: string;
  src: string;
  alt: string;
  guestName: string;
  country: string;
  date: string;
  isoDate: string;
  category: Exclude<MomentCategory, "All">;
  caption: string;
};

const CATEGORIES: MomentCategory[] = [
  "All",
  "Market & Prep",
  "Hands-On Cooking",
  "Clay-Pot Curries",
  "Shared Feast",
];

const INITIAL_VISIBLE_COUNT = 8;

/**
 * Replace `src` paths with your real 20+ client photos in `public/images/clients/`
 * (e.g. "/images/clients/class-01.jpg").
 */
const defaultClientMoments: ClientMoment[] = [
  {
    id: "moment-01",
    src: "/images/home/rice_currt.png",
    alt: "Guests plating traditional Sri Lankan rice and curry together",
    guestName: "Sarah & Liam",
    country: "Australia",
    date: "Dec 2026",
    isoDate: "2026-12-05",
    category: "Shared Feast",
    caption: "Sitting down to a 7-dish clay-pot feast cooked from scratch.",
  },
  {
    id: "moment-02",
    src: "/images/home/chicken.png",
    alt: "Guest roasting whole Sri Lankan spices for chicken curry",
    guestName: "Marco Rossi",
    country: "Italy",
    date: "Dec 2026",
    isoDate: "2026-12-03",
    category: "Clay-Pot Curries",
    caption: "Roasting cinnamon, cardamom, and curry leaves over a gentle flame.",
  },
  {
    id: "moment-03",
    src: "/images/home/sambola.png",
    alt: "Guests grinding fresh coconut sambol on a traditional stone",
    guestName: "Elena & Noah",
    country: "Germany",
    date: "Nov 2026",
    isoDate: "2026-11-28",
    category: "Hands-On Cooking",
    caption: "Grinding fresh coconut, red chilies, and lime by hand.",
  },
  {
    id: "moment-04",
    src: "/images/home/batumoju.png",
    alt: "Guest frying crispy eggplant slices for Sri Lankan moju",
    guestName: "Chloe Bennett",
    country: "United Kingdom",
    date: "Nov 2026",
    isoDate: "2026-11-25",
    category: "Hands-On Cooking",
    caption: "Preparing crispy brinjal moju with mustard seeds and vinegar.",
  },
  {
    id: "moment-05",
    src: "/images/home/rise_curry_2.png",
    alt: "Guests learning how to temper dhal curry in a clay pot",
    guestName: "Lucas & Mia",
    country: "France",
    date: "Nov 2026",
    isoDate: "2026-11-22",
    category: "Clay-Pot Curries",
    caption: "Tempering creamy red lentil dhal with garlic and curry leaves.",
  },
  {
    id: "moment-06",
    src: "/images/home/sambola.png",
    alt: "Morning market tour selecting fresh vegetables and spices",
    guestName: "Hannah & Tom",
    country: "Canada",
    date: "Nov 2026",
    isoDate: "2026-11-19",
    category: "Market & Prep",
    caption: "Picking fresh okra, green beans, and pandan leaves at the market.",
  },
  {
    id: "moment-07",
    src: "/images/home/chicken.png",
    alt: "Guests squeezing fresh coconut milk for curries",
    guestName: "Sofia Lindqvist",
    country: "Sweden",
    date: "Nov 2026",
    isoDate: "2026-11-16",
    category: "Market & Prep",
    caption: "Extracting first and second press coconut milk the traditional way.",
  },
  {
    id: "moment-08",
    src: "/images/home/rice_currt.png",
    alt: "Group of travelers enjoying their homemade Sri Lankan lunch",
    guestName: "David & Priya",
    country: "Singapore",
    date: "Nov 2026",
    isoDate: "2026-11-14",
    category: "Shared Feast",
    caption: "Celebrating a full table of colorful curries and warm hospitality.",
  },
  {
    id: "moment-09",
    src: "/images/home/batumoju.png",
    alt: "Guests chopping shallots and green chilies for sambol",
    guestName: "Oliver & Grace",
    country: "New Zealand",
    date: "Nov 2026",
    isoDate: "2026-11-11",
    category: "Market & Prep",
    caption: "Prepping aromatic shallots, ginger, and lemongrass.",
  },
  {
    id: "moment-10",
    src: "/images/home/rise_curry_2.png",
    alt: "Simmering vegetable curries in traditional clay pots",
    guestName: "Mateo Silva",
    country: "Spain",
    date: "Nov 2026",
    isoDate: "2026-11-08",
    category: "Clay-Pot Curries",
    caption: "Watching clay pots bubble gently over the wood-fired stove.",
  },
  {
    id: "moment-11",
    src: "/images/home/sambola.png",
    alt: "Guest scraping fresh coconut on a traditional hiramanaya",
    guestName: "Amelie Laurent",
    country: "Belgium",
    date: "Nov 2026",
    isoDate: "2026-11-05",
    category: "Hands-On Cooking",
    caption: "First time using a traditional Sri Lankan coconut scraper!",
  },
  {
    id: "moment-12",
    src: "/images/home/rice_currt.png",
    alt: "Guests serving steamed red rice onto banana leaves",
    guestName: "Jonas & Katrin",
    country: "Switzerland",
    date: "Oct 2026",
    isoDate: "2026-10-30",
    category: "Shared Feast",
    caption: "Serving fragrant rice and curries on fresh green banana leaves.",
  },
  {
    id: "moment-13",
    src: "/images/home/chicken.png",
    alt: "Guests mixing roasted curry powder into marinated chicken",
    guestName: "Daniel Kim",
    country: "South Korea",
    date: "Oct 2026",
    isoDate: "2026-10-27",
    category: "Clay-Pot Curries",
    caption: "Blending dark roasted curry powder for deep, rich flavor.",
  },
  {
    id: "moment-14",
    src: "/images/home/batumoju.png",
    alt: "Guests tasting freshly made eggplant moju",
    guestName: "Maya & Ethan",
    country: "United States",
    date: "Oct 2026",
    isoDate: "2026-10-24",
    category: "Hands-On Cooking",
    caption: "Taste-testing the sweet, tangy, and spicy eggplant moju.",
  },
  {
    id: "moment-15",
    src: "/images/home/sambola.png",
    alt: "Sorting fresh spices and curry leaves before cooking",
    guestName: "Nadia Al-Mansoor",
    country: "UAE",
    date: "Oct 2026",
    isoDate: "2026-10-20",
    category: "Market & Prep",
    caption: "Learning the difference between Ceylon cinnamon and cassia.",
  },
  {
    id: "moment-16",
    src: "/images/home/rise_curry_2.png",
    alt: "Guests cooking green bean curry with coconut milk",
    guestName: "Finn & Clara",
    country: "Ireland",
    date: "Oct 2026",
    isoDate: "2026-10-17",
    category: "Clay-Pot Curries",
    caption: "Keeping the green beans crisp while simmering in coconut milk.",
  },
  {
    id: "moment-17",
    src: "/images/home/rice_currt.png",
    alt: "Smiling guests around the dining table after class",
    guestName: "Rachel & Ben",
    country: "United Kingdom",
    date: "Oct 2026",
    isoDate: "2026-10-12",
    category: "Shared Feast",
    caption: "Best meal we had in Sri Lanka—made with our own hands.",
  },
  {
    id: "moment-18",
    src: "/images/home/chicken.png",
    alt: "Guests learning how to balance heat and acidity in curries",
    guestName: "Thiago Santos",
    country: "Brazil",
    date: "Oct 2026",
    isoDate: "2026-10-09",
    category: "Hands-On Cooking",
    caption: "Adding goraka and tamarind for authentic Sri Lankan tang.",
  },
  {
    id: "moment-19",
    src: "/images/home/batumoju.png",
    alt: "Preparing fresh papadam and crispy sides with guests",
    guestName: "Yuki Tanaka",
    country: "Japan",
    date: "Oct 2026",
    isoDate: "2026-10-05",
    category: "Hands-On Cooking",
    caption: "Frying golden papadam to add crunch to our rice and curry.",
  },
  {
    id: "moment-20",
    src: "/images/home/rise_curry_2.png",
    alt: "Guests taking group photos with our kitchen hosts",
    guestName: "Emma & Leo",
    country: "Netherlands",
    date: "Oct 2026",
    isoDate: "2026-10-01",
    category: "Shared Feast",
    caption: "Leaving with full stomachs, new friends, and family recipes.",
  },
];

export function ClientMomentsFeed({
  moments = defaultClientMoments,
  townLabel,
}: {
  moments?: ClientMoment[];
  townLabel: string;
}) {
  const [activeCategory, setActiveCategory] = useState<MomentCategory>("All");
  const [showAll, setShowAll] = useState(false);
  const [selectedMoment, setSelectedMoment] = useState<ClientMoment | null>(
    null,
  );

  // Sort newest first by isoDate
  const sortedMoments = [...moments].sort((a, b) =>
    b.isoDate.localeCompare(a.isoDate),
  );

  const filteredMoments =
    activeCategory === "All"
      ? sortedMoments
      : sortedMoments.filter((m) => m.category === activeCategory);

  const visibleMoments = showAll
    ? filteredMoments
    : filteredMoments.slice(0, INITIAL_VISIBLE_COUNT);

  const hasMore = filteredMoments.length > INITIAL_VISIBLE_COUNT;

  return (
    <section
      aria-labelledby="client-feed-heading"
      className="bg-[#f8faf8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Our Kitchen Feed · {moments.length}+ Moments
          </p>
          <h2
            id="client-feed-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-brand sm:text-4xl"
          >
            How Our Guests Cook With Us
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Real moments from our hands-on cooking classes in {townLabel}—from
            market prep and spice roasting to sharing a warm clay-pot feast.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter cooking class moments by stage"
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setShowAll(false);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-brand text-white shadow-sm"
                    : "border border-brand/15 bg-white text-foreground hover:bg-brand/5"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 4-Column Gallery Feed Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleMoments.map((moment) => (
            <article
              key={moment.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setSelectedMoment(moment)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-brand/5 text-left focus:outline-none focus:ring-2 focus:ring-brand"
                aria-label={`View photo: ${moment.alt}`}
              >
                <Image
                  src={moment.src}
                  alt={moment.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-brand/90 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                  {moment.category}
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-muted">
                    <span className="font-semibold text-foreground">
                      {moment.guestName} · {moment.country}
                    </span>
                    <time dateTime={moment.isoDate}>{moment.date}</time>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                    {moment.caption}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Load More / Show Less Button */}
        {hasMore && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-brand bg-white px-6 py-2.5 text-xs font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
            >
              {showAll
                ? "Show Fewer Photos"
                : `View All ${filteredMoments.length} Class Photos`}
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedMoment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedMoment.alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedMoment(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedMoment(null)}
              aria-label="Close photo"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black"
            >
              ✕
            </button>
            <div className="relative aspect-[4/3] w-full bg-black/10">
              <Image
                src={selectedMoment.src}
                alt={selectedMoment.alt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                  {selectedMoment.category}
                </span>
                <time
                  dateTime={selectedMoment.isoDate}
                  className="text-xs text-muted"
                >
                  {selectedMoment.date}
                </time>
              </div>
              <p className="mt-3 text-sm font-bold text-foreground">
                {selectedMoment.guestName} · {selectedMoment.country}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {selectedMoment.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
