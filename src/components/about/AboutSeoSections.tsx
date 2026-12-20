import Image from "next/image";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
import { Reveal } from "@/components/ui/Reveal";
import { siteColors } from "@/data/colors";
import { businessInfo, hostListingUrl } from "@/data/business";

const values = [
  {
    title: "Warm Sri Lankan Hospitality",
    description:
      "You are welcomed into a real family home in Negombo—not a commercial studio—with genuine care and personal attention.",
  },
  {
    title: "True Culinary Authenticity",
    description:
      "We cook with clay pots, freshly scraped coconut, and hand-roasted spice blends passed down through generations.",
  },
  {
    title: "Small-Group & Personal",
    description:
      "Every guest gets their own cooking station, plenty of hands-on practice, and time to ask questions.",
  },
];

const aboutFaqs: FaqItem[] = [
  {
    q: "What makes Sri Lankan cuisine unique?",
    a: "Sri Lankan cuisine combines aromatic spices, fresh coconut, tropical vegetables, and traditional cooking methods. Ingredients such as curry leaves, cinnamon, turmeric, and coconut milk create the distinctive flavours found in Sri Lankan rice and curry.",
  },
  {
    q: "What spices are commonly used in traditional Sri Lankan cooking?",
    a: "Traditional Sri Lankan cooking uses cinnamon, cardamom, cloves, cumin, coriander, turmeric, chilli, black pepper, and curry leaves. Each ingredient contributes its own aroma, flavour, and character to the dishes.",
  },
  {
    q: "Is traditional Sri Lankan food always spicy?",
    a: "Sri Lankan cuisine offers a wide range of flavours, from mild coconut-based curries to spicy sambols. Chilli levels can easily be adjusted according to personal preferences without losing the authentic character of the dish.",
  },
  {
    q: "What is the difference between Sri Lankan curry and Indian curry?",
    a: "Although both cuisines share some ingredients, Sri Lankan cooking has its own regional traditions, including distinctive roasted curry powders, coconut-based preparations, sambols, and combinations of local spices.",
  },
  {
    q: "Will I learn about Sri Lankan food culture during the class?",
    a: "Our cooking experience introduces you to the ingredients, flavours, and cooking traditions that form an important part of everyday Sri Lankan life. It is an opportunity to discover the stories behind the island's cuisine.",
  },
];

export function AboutSeoSections() {
  return (
    <>
      {/* Our Story & Meet the Host */}
      <section
        aria-labelledby="about-our-story-heading"
        className="bg-surface/60 py-14 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal direction="left">
            <p
              className="text-sm font-semibold uppercase tracking-[0.16em]"
              style={{ color: siteColors.accent }}
            >
              OUR STORY
            </p>
            <h2
              className="mt-2 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
              id="about-our-story-heading"
            >
              Sharing the Flavours of Sri Lanka
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              What began as a family passion for traditional Sri Lankan cooking
              in Negombo grew into an authentic Sri Lankan food experience for
              travelers from around the world. We wanted visitors to taste real
              Sri Lankan home cooking—far beyond restaurant menus.
            </p>
          </Reveal>

          <Reveal direction="right">
            <div className="rounded-3xl border border-brand/10 bg-white p-6 shadow-xs">
              <p
                className="text-sm font-semibold uppercase tracking-[0.16em]"
                style={{ color: siteColors.accent }}
              >
                MEET THE HOST
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-brand sm:text-3xl">
                Meet Your Local Cooking Host
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
                {businessInfo.familyTradition} Erangi guides guests through vegetable preparation, coconut milk and curry techniques alongside Nuwan.
              </p>
              <a href={hostListingUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-brand underline">Meet the hosts on Airbnb</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Food Culture & Ingredients */}
      <section
        aria-labelledby="about-culture-heading"
        className="bg-white py-14 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-brand/10 bg-surface/50 p-6 sm:p-8">
              <p
                className="text-sm font-semibold uppercase tracking-[0.16em]"
                style={{ color: siteColors.accent }}
              >
                FOOD CULTURE
              </p>
              <h2
                className="mt-2 text-2xl font-semibold text-brand sm:text-3xl"
                id="about-culture-heading"
              >
                Discover Sri Lanka&apos;s Culinary Heritage
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
                Sri Lankan cuisine is a vibrant tapestry of island spices,
                coastal seafood, and centuries-old traditions. Learn how
                cinnamon, curry leaves, pandan, and coconut milk come together
                in everyday island meals.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="h-full rounded-3xl border border-brand/10 bg-surface/50 p-6 sm:p-8">
              <p
                className="text-sm font-semibold uppercase tracking-[0.16em]"
                style={{ color: siteColors.accent }}
              >
                INGREDIENTS
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-brand sm:text-3xl">
                Fresh Ingredients, Authentic Flavours
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
                Every morning we source fresh tropical vegetables, crisp greens,
                and whole spices from local Negombo markets, paired with
                freshly grated coconut for rich, natural flavour.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Kitchen & Cooking Experience */}
      <section
        aria-labelledby="about-kitchen-heading"
        className="bg-surface/60 py-14 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal direction="left">
            <div className="grid aspect-[5/4] grid-cols-[1.15fr_0.85fr] grid-rows-2 gap-2 sm:gap-3">
              <div className="relative row-span-2 overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-sm sm:rounded-3xl">
                <Image
                  alt="A guest preparing a traditional Sri Lankan curry at the kitchen stove"
                  className="object-cover transition-transform duration-500 motion-safe:hover:scale-105"
                  fill
                  sizes="(min-width: 1024px) 27vw, 53vw"
                  src="/images/abuotUs/guest/IMG_1278.webp"
                />
              </div>
              <div className="relative overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-sm sm:rounded-3xl">
                <Image
                  alt="Fresh vegetables and spices prepared in clay bowls for the cooking class"
                  className="object-cover transition-transform duration-500 motion-safe:hover:scale-105"
                  fill
                  sizes="(min-width: 1024px) 20vw, 40vw"
                  src="/images/abuotUs/guest/IMG_7003.webp"
                />
              </div>
              <div className="relative overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-sm sm:rounded-3xl">
                <Image
                  alt="Freshly cooked rice and traditional Sri Lankan curries served in clay bowls"
                  className="object-cover transition-transform duration-500 motion-safe:hover:scale-105"
                  fill
                  sizes="(min-width: 1024px) 20vw, 40vw"
                  src="/images/abuotUs/guest/IMG_0414.webp"
                />
              </div>
            </div>
          </Reveal>

          <Reveal direction="right">
            <p
              className="text-sm font-semibold uppercase tracking-[0.16em]"
              style={{ color: siteColors.accent }}
            >
              OUR KITCHEN
            </p>
            <h2
              className="mt-2 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
              id="about-kitchen-heading"
            >
              Inside Our Traditional Sri Lankan Kitchen
            </h2>
            <p className="mt-3 text-base leading-7 text-muted">
              At Negombo Cooking Class, our clean, open cooking space is equipped with traditional clay
              pots, stone grinders, and comfortable prep stations—blending
              authentic island tools with modern hygiene.
            </p>
            <div className="mt-6 rounded-2xl border border-brand/10 bg-white p-5">
              <h3 className="text-lg font-semibold text-brand">
                More Than Just a Cooking Class
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Share stories over welcome drinks, learn local dining customs,
                and leave with both new skills and lifelong memories of Sri
                Lanka.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Values */}
      <section
        aria-labelledby="about-values-heading"
        className="bg-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="text-center">
            <p
              className="text-sm font-semibold uppercase tracking-[0.16em]"
              style={{ color: siteColors.accent }}
            >
              OUR VALUES
            </p>
            <h2
              className="mt-2 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
              id="about-values-heading"
            >
              What Makes Our Cooking Experience Special
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((val, idx) => (
              <Reveal key={val.title} delayMs={idx * 100}>
                <div className="h-full rounded-3xl border border-brand/10 bg-surface/50 p-6 shadow-xs">
                  <h3 className="text-lg font-semibold text-brand">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural FAQs */}
      <FaqAccordion
        heading="Discover More About Sri Lankan Cooking"
        id="about-faq"
        items={aboutFaqs}
        subtitle="Culinary Culture"
      />

      {/* CTA */}
      <section
        aria-labelledby="about-cta-heading"
        className="py-16 text-center sm:py-20"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal direction="scale">
            <h2
              className="text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
              id="about-cta-heading"
            >
              Join Us for an Authentic Cooking Experience
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-muted">
              Explore our daily morning and evening classes in Negombo and
              reserve your spot at the table.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link prefetch={false}
                className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
                href="/classes/#timetable"
              >
                Book Your Cooking Class
              </Link>
              <Link href="/classes/" className={`${buttonStyles} border border-brand/25 bg-white text-brand hover:bg-brand/5`}>View Class Timetable</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
