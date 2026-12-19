import Image from "next/image";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
import { Reveal } from "@/components/ui/Reveal";
import type { CookingClass } from "@/data/classes";
import { siteColors } from "@/data/colors";
import { businessInfo, guestReviews, whatsappHref } from "@/data/business";
import { DAILY_SESSIONS, PRICE_PER_GUEST, MIN_BOOKING_GUESTS, MAX_BOOKING_GUESTS } from "@/data/timetable";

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
            Discover the Taste of Sri Lanka
          </h2>
          <p className="mt-4 text-base leading-7 text-muted sm:text-lg">
            Step into a welcoming home kitchen in Negombo, Sri Lanka. Grind
            fresh spices, simmer traditional curries in clay pots, and enjoy a
            rice and curry feast you have prepared yourself. Discover the local
            flavours and everyday food traditions of the island.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function HostSection() {
  return (
    <section aria-labelledby="host-heading" id="host" className="bg-surface/60 py-14 sm:py-20">
      <Reveal className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 id="host-heading" className="text-3xl font-semibold tracking-tight text-brand sm:text-4xl">
          Meet Your Local Cooking Host
        </h2>
        {businessInfo.hostPortrait && (
          <div className="relative mx-auto mt-6 aspect-[4/3] max-w-md overflow-hidden rounded-2xl">
            <Image src={businessInfo.hostPortrait.src} alt={businessInfo.hostPortrait.alt} fill sizes="(max-width: 640px) 90vw, 448px" className="object-cover" />
          </div>
        )}
        <p className="mt-4 text-base leading-7 text-muted sm:text-lg">
          Your hosts, {businessInfo.hostName}, welcome you into their home kitchen.{" "}
          Learn how Sri Lankan families prepare their everyday meals, discover
          the ingredients behind each recipe and ask questions as you cook together.
        </p>
        <Link prefetch={false} href="/about/" className={`${buttonStyles} mt-6 border border-brand/25 bg-white text-brand hover:bg-brand/5`}>
          Get to Know Our Kitchen
        </Link>
      </Reveal>
    </section>
  );
}

export function TimetableSection() {
  return (
    <section aria-labelledby="home-timetable-heading" id="timetable" className="scroll-mt-24 bg-background py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 id="home-timetable-heading" className="text-3xl font-semibold tracking-tight text-brand sm:text-4xl">
          Cooking Class Timetable
        </h2>
        <p className="mt-4 text-base leading-7 text-muted">
          Choose a lunch or dinner session for ${PRICE_PER_GUEST} USD per person.
          Classes welcome {MIN_BOOKING_GUESTS} to {MAX_BOOKING_GUESTS} guests, and Sunday sessions are by reservation.
        </p>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {DAILY_SESSIONS.map((session) => (
            <div key={session.id} className="rounded-2xl border border-brand/10 bg-white p-6 text-brand shadow-xs">
              <h3 className="text-lg font-semibold">{session.name}</h3>
              <p className="mt-2 font-medium">{session.timeLabel}</p>
              <p className="mt-1 text-sm text-muted">{session.windowLabel} · Sri Lanka time</p>
            </div>
          ))}
        </div>
        <Link prefetch={false} href="/classes/#timetable" className={`${buttonStyles} mt-6 bg-brand text-white hover:bg-[#294231]`}>
          Book Your Cooking Class
        </Link>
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
                    href="/classes/#timetable"
                  >
                    Book Your Cooking Class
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
            Why Choose Our Cooking Class?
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
  ...businessInfo.kitchenGallery,
  {
    src: "/images/abuotUs/guest/IMG_9708.webp",
    alt: "Two guests serving themselves Sri Lankan rice and curries at the dining table",
    caption: "Sharing the meal together",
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
              <figure className="overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-xs">
                <div className="group relative aspect-[4/5] overflow-hidden">
                  <Image
                    alt={photo.alt}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    src={photo.src}
                  />
                </div>
                <figcaption className="p-3 text-sm font-medium text-brand">{photo.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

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
            Guest Experiences
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {guestReviews.map((review, idx) => (
            <Reveal key={review.name} delayMs={idx * 100}>
              <blockquote className="flex h-full flex-col justify-between rounded-3xl border border-brand/10 bg-white p-6 shadow-xs">
                <p className="text-sm leading-6 text-foreground/85">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <footer className="mt-4 border-t border-brand/10 pt-3">
                  <p className="text-sm font-semibold text-brand">
                    {review.name}
                  </p>
                  <p className="text-xs text-muted">{review.country} · {review.date}</p>
                  <a className="mt-1 inline-block text-xs font-semibold text-brand underline" href={review.href} target="_blank" rel="noopener noreferrer">Read on {review.source}</a>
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
            Our kitchen in Negombo is convenient for visitors staying near
            Negombo Beach, the lagoon or Colombo International Airport (CMB).
          </p>
          <ul className="mt-4 space-y-2 text-sm text-foreground/85">
            <li>• Accessible from Negombo Beach hotels &amp; guesthouses</li>
            <li>• From Colombo International Airport (CMB): {businessInfo.airportDistance}</li>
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
              {businessInfo.address}, Sri Lanka. Contact us for directions before your class.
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
    q: "What is included in the cooking class?",
    a: `For $${PRICE_PER_GUEST} USD per person, you receive all ingredients, hands-on guidance, tea or coffee, mineral water, the meal you prepare (rice, six vegetable curries, chicken or fish curry, coconut sambol, papadam and dessert), and recipes by email.`,
  },
  {
    q: "How long does the cooking class take?",
    a: `Allow 3 to 4 hours, including cooking and eating together. Lunch runs ${DAILY_SESSIONS[0].timeLabel} and dinner runs ${DAILY_SESSIONS[1].timeLabel}, Sri Lanka time.`,
  },
  {
    q: "Do I need previous cooking experience?",
    a: "No. Complete beginners are welcome, and your host will guide you through each step, from preparing fresh ingredients to cooking the curries.",
  },
  {
    q: "Are vegetarian and vegan options available?",
    a: "Yes. We can prepare plant-based dishes and adapt the menu with advance notice. Please tell us about any allergies or dietary needs when booking.",
  },
  {
    q: "How far is the cooking class from Colombo Airport?",
    a: `Our home kitchen in Katunayake is ${businessInfo.airportDistance} from Bandaranaike International Airport (CMB). Allow extra time for airport check-in if you have a flight.`,
  },
  {
    q: "Can I book a private cooking class?",
    a: `Yes. Couples, families and small groups of ${MIN_BOOKING_GUESTS} to ${MAX_BOOKING_GUESTS} guests can enquire about a private session. Contact us with your preferred date and group size.`,
  },
  {
    q: "Is the cooking class conducted in English?",
    a: "Yes. Nuwan and Erangi explain the ingredients, cooking methods and family recipes in English.",
  },
  {
    q: "Can children participate?",
    a: "Yes. Families with children aged five and above are welcome. Please tell us the children's ages when booking so we can arrange suitable activities with their accompanying adults.",
  },
  {
    q: "How do I book a cooking class?",
    a: "Choose the lunch or dinner session, date and guest count on our class timetable, then send the booking request by email or WhatsApp. Your host will confirm availability.",
  },
  {
    q: "What is the cancellation policy?",
    a: "Free cancellation or rescheduling is available up to 24 hours before your scheduled session. Contact us by WhatsApp or email if you need to make changes.",
  },
];

export function FaqSection() {
  return (
    <>
      <FaqAccordion
        description="Find practical answers about the menu, class times, airport travel and booking your experience."
        heading="Frequently Asked Questions"
        id="faq"
        items={faqs}
        subtitle="YOUR QUESTIONS, ANSWERED"
      />
      <div className="bg-surface/60 px-4 pb-10 text-center text-sm text-muted">
        Ready to plan your visit? <Link href="/classes/#timetable" className="font-semibold text-brand underline">View Class Timetable</Link> or <Link href="/contact/" className="font-semibold text-brand underline">contact us</Link>.
      </div>
    </>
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
            Book Your Cooking Experience
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-muted">
            Join our hands-on Sri Lankan cooking class in Negombo and take home
            unforgettable flavors and memories.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link prefetch={false}
              className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
              href="/classes/#timetable"
            >
              Book Your Cooking Class
            </Link>
            <a href={whatsappHref} className={`${buttonStyles} border border-brand/25 bg-white text-brand hover:bg-brand/5`} target="_blank" rel="noopener noreferrer">
              Enquire on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
