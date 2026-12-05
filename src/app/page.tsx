import Link from "next/link";
import { ClassCard } from "@/components/classes/ClassCard";
import { buttonStyles } from "@/components/ui/Button";
import { cookingClasses } from "@/data/classes";

export default function HomePage() {
  return (
    <>
      <section className="bg-brand text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:py-28 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#edc19d]">
              Cook · Share · Enjoy
            </p>
            <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
              A little more confidence in every dish.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">
              Join a welcoming, hands-on cooking class and discover the joy of
              making flavorful food from scratch.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                className={`${buttonStyles} bg-[#edc19d] text-brand hover:bg-[#f4d5ba]`}
                href="/classes"
              >
                Explore classes
              </Link>
              <Link
                className={`${buttonStyles} border border-white/35 text-white hover:bg-white/10`}
                href="/about"
              >
                Our approach
              </Link>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="hidden aspect-square items-center justify-center rounded-full border border-white/20 bg-white/5 md:flex"
          >
            <span className="text-8xl">🥘</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              Made for curious cooks
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-brand">
              Find a class to try
            </h2>
          </div>
          <Link
            className="font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
            href="/classes"
          >
            View all classes
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {cookingClasses.map((cookingClass) => (
            <ClassCard cookingClass={cookingClass} key={cookingClass.slug} />
          ))}
        </div>
      </section>
    </>
  );
}
