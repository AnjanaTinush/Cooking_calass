import Image from "next/image";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { siteColors } from "@/data/colors";

const steps = [
  {
    number: "01",
    title: "Welcome & Spice Introduction",
    image: "/images/abuotUs/guest/IMG_4843.webp",
    alt: "Basket of fresh Sri Lankan vegetables and ingredients ready for the cooking class",
    description:
      "Arrive at Negombo Cooking Class and enjoy a warm welcome drink. Your host introduces fresh Sri Lankan spices, herbs, and how to balance roasted curry powders and coconut milk.",
  },
  {
    number: "02",
    title: "Hands-On Clay Pot Cooking",
    image: "/images/abuotUs/guest/IMG_1360.webp",
    alt: "A guest stirring a curry in a traditional clay pot at the stove",
    description:
      "Prepare multiple authentic dishes step by step—from tempering Brinjal Moju and simmering curries in clay pots to pounding fresh Pol Sambol on a traditional stone.",
  },
  {
    number: "03",
    title: "Feast Together & Take Recipes Home",
    image: "/images/abuotUs/guest/IMG_7012.webp",
    alt: "Guests sharing a freshly cooked Sri Lankan meal around the dining table",
    description:
      "Sit down to enjoy the full rice and curry spread you cooked, served with crisp papadam and traditional dessert, plus recipe notes so you can recreate it at home.",
  },
];

export function ExperienceSection() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="flex items-center bg-background py-12 sm:py-16"
      id="how-it-works"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="reveal-on-scroll mx-auto max-w-2xl text-center">
          <p
            className="text-sm font-semibold uppercase tracking-[0.16em]"
            style={{ color: siteColors.accent }}
          >
            HOW IT WORKS
          </p>
          <h2
            className="mt-2 text-2xl font-semibold tracking-tight text-brand sm:text-4xl"
            id="experience-heading"
          >
            What You Will Learn
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
            Cook with a local host in a relaxed, small-group setting. Hands-on
            classes are available daily for groups of two or more.
          </p>
        </div>

        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <li
              className="motion-lift reveal-on-scroll group flex flex-col overflow-hidden rounded-3xl border border-brand/10 bg-white shadow-sm"
              key={step.number}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-brand/5">
                <Image
                  alt={step.alt}
                  className="object-cover object-[center_35%] transition-transform duration-500 motion-safe:group-hover:scale-105"
                  fill
                  sizes="(min-width: 1280px) 400px, (min-width: 768px) 33vw, 92vw"
                  src={step.image}
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <span
                  aria-hidden="true"
                  className="mb-3 inline-flex size-9 items-center justify-center rounded-full bg-brand/10 text-sm font-bold text-brand"
                >
                  {step.number}
                </span>
                <h3 className="text-base font-semibold text-brand sm:text-lg">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="reveal-on-scroll mt-7 text-center">
          <Link prefetch={false}
            className={`${buttonStyles} bg-brand text-center text-white hover:bg-[#294231]`}
            href="/classes/"
          >
            View Class Timetable
          </Link>
        </div>
      </div>
    </section>
  );
}
