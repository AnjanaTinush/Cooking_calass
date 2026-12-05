import Image from "next/image";

const steps = [
  {
    number: "01",
    title: "Meet Your Host",
    description:
      "Arrive at a welcoming kitchen, get introduced to your local host, and explore the spices and fresh ingredients for your menu.",
  },
  {
    number: "02",
    title: "Cook Sri Lankan Dishes",
    description:
      "Follow along step by step in a hands-on, small-group session—grating coconut, balancing spices, and cooking classic dishes from scratch.",
  },
  {
    number: "03",
    title: "Share the Meal",
    description:
      "Sit down together at the table to enjoy the full Sri Lankan spread you prepared.",
  },
];

export function ExperienceSection() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="bg-[#f7f8f6]"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-3xl bg-white">
          <Image
            alt="Traditional Sri Lankan rice and curry spread prepared in clay pots"
            className="object-cover"
            fill
            sizes="(min-width: 1024px) 460px, 100vw"
            src="/images/home/rise_curry_2.png"
          />
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
            How It Works
          </p>
          <h2
            className="mt-2 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
            id="experience-heading"
          >
            What You’ll Experience
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            Hands-on, small-group classes lasting 2.5 to 3 hours—welcoming to
            cooks of all experience levels.
          </p>

          <ol className="mt-8 space-y-5">
            {steps.map((step) => (
              <li
                className="flex gap-4 rounded-2xl bg-white p-5"
                key={step.number}
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-sm font-bold text-brand"
                >
                  {step.number}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-brand">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
