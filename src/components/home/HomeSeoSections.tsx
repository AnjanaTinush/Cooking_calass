import Image from "next/image";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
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
          <Link prefetch={false}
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
                  <Link prefetch={false}
                    className={`${buttonStyles} flex-1 bg-brand text-center text-white hover:bg-[#294231]`}
                    href="/classes"
                  >
                    Book Class
                  </Link>
                  <Link prefetch={false}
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
    src: "/images/home/rice_currt.webp",
    alt: "Plate of rice surrounded by vegetable curries and side dishes",
  },
  {
    src: "/images/home/sambola.webp",
    alt: "Bowl of orange coconut sambol with a serving spoon",
  },
  {
    src: "/images/home/batumoju.webp",
    alt: "Eggplant moju with sliced chilies and greens in a white bowl",
  },
  {
    src: "/images/home/chicken.webp",
    alt: "Bowl of red chicken curry with herbs and spices",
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
            Negombo Beach, the Negombo Lagoon, and 20 minutes from colombo
            International Airport (CMB).
          </p>
          <ul className="mt-4 space-y-2 text-sm text-foreground/85">
            <li>• 20 mins from Negombo Beach hotels &amp; guesthouses</li>
            <li>• 5 mins from Colombo International Airport (CMB)</li>
            <li>• Tuk-tuk &amp; taxi drop-off right at our gate</li>
          </ul>
          <div className="mt-6">
            <Link prefetch={false}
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

const faqs: FaqItem[] = [
  {
    q: "What is a Sri Lankan cooking class in Negombo?",
    a: "A Sri Lankan cooking class in Negombo is an immersive culinary experience where you discover traditional recipes, learn about local spices, and prepare authentic Sri Lankan dishes. It is a wonderful way to explore the island's food culture beyond restaurants.",
  },
  {
    q: "What traditional Sri Lankan dishes will I learn to cook?",
    a: "You will learn to prepare fragrant Red or White Rice, 6 traditional Vegetable Curries, Chicken or Fish Curry, fresh Coconut Sambol, crisp Papadam, and a Traditional Sri Lankan Dessert.",
  },
  {
    q: "Is the cooking class a hands-on experience?",
    a: "Yes, every guest actively participates in preparing spices, grating coconut, and cooking traditional curries step by step with guidance from your host.",
  },
  {
    q: "Do I need any previous cooking experience?",
    a: "Not at all! Our Sri Lankan cooking class in Negombo is designed for all skill levels, from complete beginners to avid home cooks.",
  },
  {
    q: "How long does the cooking class in Negombo take?",
    a: "Each Lunch (10:00 AM – 2:00 PM) and Dinner (4:00 PM – 8:00 PM) session lasts between 3 to 4 hours, including welcome tea or coffee, hands-on cooking, and sitting down to enjoy your meal.",
  },
  {
    q: "Is Sri Lankan cooking suitable for vegetarians and vegans?",
    a: "Yes, Sri Lankan cuisine is naturally rich in plant-based curries. With 6 vegetable curries, rice, coconut sambol, and papadam, we easily accommodate vegetarian and vegan guests—just let us know when booking.",
  },
  {
    q: "Is a cooking class one of the best cultural things to do in Negombo?",
    a: "Yes! Joining a traditional Sri Lankan rice and curry cooking class is one of the most authentic cultural things to do in Negombo, connecting you directly with local flavours, spices, and warm hospitality.",
  },
  {
    q: "Will I get to eat the food I prepare during the cooking class?",
    a: "Yes, the full Lunch or Dinner feast you create during the class is yours to sit down and enjoy, accompanied by complimentary mineral water and tea or coffee.",
  },
  {
    q: "Can I take the Sri Lankan recipes home with me?",
    a: "Yes! All the authentic Sri Lankan recipes you learn during the demonstration will be emailed to you upon completion of the class so you can recreate them at home.",
  },
  {
    q: "Is the cooking class suitable for first-time visitors to Sri Lanka?",
    a: "Absolutely. Our small-group classes (minimum 2, maximum 8 guests) are welcoming, relaxed, and ideal for first-time visitors wanting an authentic introduction to Sri Lankan food.",
  },
];

export function FaqSection() {
  return (
    <FaqAccordion
      description="Planning a culinary adventure in Sri Lanka? Discover everything you need to know about our authentic cooking classes in Negombo, from traditional recipes and local ingredients to class schedules and booking your experience."
      heading="Frequently Asked Questions About Our Sri Lankan Cooking Classes"
      id="faq"
      items={faqs}
      subtitle="YOUR QUESTIONS, ANSWERED"
    />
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
            <Link prefetch={false}
              className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
              href="/classes"
            >
              Reserve Your Cooking Class
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
