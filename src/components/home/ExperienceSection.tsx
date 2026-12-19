import Image from "next/image";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { siteColors } from "@/data/colors";

const steps = [
  {
    number: "01",
    title: "Welcome & Spice Introduction",
    description:
      "Arrive at Negombo Cooking Class and enjoy a warm welcome drink. Your host introduces fresh Sri Lankan spices, herbs, and how to balance roasted curry powders and coconut milk.",
  },
  {
    number: "02",
    title: "Hands-On Clay Pot Cooking",
    description:
      "Prepare multiple authentic dishes step by step—from tempering Brinjal Moju and simmering curries in clay pots to pounding fresh Pol Sambol on a traditional stone.",
  },
  {
    number: "03",
    title: "Feast Together & Take Recipes Home",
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
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-10">
        <div>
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

          <ol className="mt-6 space-y-3">
            {steps.map((step) => (
              <li
                className="flex gap-3.5 rounded-2xl border border-brand/10 bg-white p-3.5 shadow-xs sm:p-4"
                key={step.number}
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xs font-bold text-brand sm:size-9 sm:text-sm"
                >
                  {step.number}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-brand sm:text-base">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <Link prefetch={false}
            className={`${buttonStyles} mt-5 bg-brand text-center text-white hover:bg-[#294231]`}
            href="/classes/"
          >
            View Class Timetable
          </Link>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-[540px] lg:justify-self-end">
          <Image
            alt="Two guests preparing traditional Sri Lankan vegetable curries in clay pots"
            className="h-auto w-full rounded-2xl object-cover shadow-sm"
            height={1067}
            sizes="(min-width: 1280px) 540px, (min-width: 1024px) 44vw, 90vw"
            src="/images/home/negombo-cooking-class.webp"
            width={800}
          />
        </div>
      </div>
    </section>
  );
}
