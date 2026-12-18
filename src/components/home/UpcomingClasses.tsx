import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import type { CookingClass } from "@/data/classes";

export function UpcomingClasses({
  cookingClasses,
}: {
  cookingClasses: CookingClass[];
}) {
  const classesToShow = cookingClasses.slice(0, 3);

  return (
    <section
      aria-labelledby="upcoming-classes-heading"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
            Schedule &amp; Booking
          </p>
          <h2
            className="mt-2 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
            id="upcoming-classes-heading"
          >
            Upcoming Classes
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-7 text-muted">
            Sessions are scheduled in advance by arrangement. Choose a class
            below to request your preferred date, or{" "}
            <Link prefetch={false}
              className="font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
              href="/contact"
            >
              contact us
            </Link>{" "}
            with questions.
          </p>
        </div>

        <Link prefetch={false}
          className="shrink-0 font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          href="/classes"
        >
          View Full Timetable
        </Link>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {classesToShow.map((cookingClass) => (
          <article
            className="flex flex-col justify-between rounded-3xl bg-[#f7f8f6] p-7"
            key={cookingClass.slug}
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                <span>{cookingClass.duration}</span>
                <span aria-hidden="true">·</span>
                <span>{cookingClass.format}</span>
              </div>
              <h3 className="mt-3 text-xl font-semibold text-brand">
                {cookingClass.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {cookingClass.description}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-brand/10 pt-4">
              <span className="text-sm font-medium text-foreground/80">
                By arrangement
              </span>
              <Link prefetch={false}
                className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
                href="/classes"
              >
                Reserve
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
