import Image from "next/image";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { siteColors } from "@/data/colors";

const steps = [
  {
    number: "01",
    title: "Meet Your Local Host",
    description: "Discover spices for Sri Lankan rice and curry.",
  },
  {
    number: "02",
    title: "Cook Traditional Sri Lankan Dishes",
    description: "Make vegetable curries and coconut sambol.",
  },
  {
    number: "03",
    title: "Enjoy the Meal You Made",
    description: "Share lunch or dinner with papadam and dessert.",
  },
];

export function ExperienceSection() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="flex items-center bg-white pt-20"
      id="how-it-works"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 sm:gap-4 sm:px-6 sm:py-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-8">
        <div className="col-start-1 row-start-1">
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
            What to Expect at Your Sri Lankan Cooking Class
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
            Cook with a local host. Hands-on classes for groups of two or more.
          </p>
        </div>

        <div className="col-span-2 col-start-1 row-start-2 lg:col-span-1">
          <ol className="space-y-2">
            {steps.map((step) => (
              <li
                className="flex gap-3 rounded-2xl bg-[#f7f8f6] p-2.5 sm:p-3"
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
                  <p className="mt-0.5 text-sm leading-5 text-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <Link
            className={`${buttonStyles} mt-3 bg-brand text-center text-white hover:bg-[#294231] sm:mt-4`}
            href="/classes#timetable"
          >
            View Lunch &amp; Dinner Class Times
          </Link>
        </div>

        <Image
          alt="Sri Lankan rice and curry served on a banana leaf"
          className="col-start-2 row-start-1 h-auto w-[clamp(4.25rem,22vw,9rem)] sm:w-[min(24vw,15rem)] lg:row-end-3 lg:-mr-4 lg:w-full lg:max-w-[540px] lg:justify-self-end"
          height={764}
          sizes="(min-width: 1280px) 540px, (min-width: 1024px) 44vw, (min-width: 640px) 24vw, max(68px, 22vw)"
          src="/images/home/rise_curry_2.png"
          width={1248}
        />
      </div>
    </section>
  );
}
