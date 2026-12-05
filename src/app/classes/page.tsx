import type { Metadata } from "next";
import { ClassCard } from "@/components/classes/ClassCard";
import { ClassTimetable } from "@/components/classes/ClassTimetable";
import { cookingClasses } from "@/data/classes";

export const metadata: Metadata = {
  title: "Cooking Classes",
  description:
    "Browse our hands-on cooking classes, package options, and availability.",
};

export default function ClassesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
      <section>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
          Learn by cooking
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-brand sm:text-5xl">
          Find your next favorite class
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
          Choose a class to explore its menu and details. Sessions are arranged
          in advance, so get in touch to check availability.
        </p>
      </section>

      <section aria-label="Class packages" className="mt-10">
        <div className="grid gap-5 md:grid-cols-3">
          {cookingClasses.map((cookingClass) => (
            <ClassCard cookingClass={cookingClass} key={cookingClass.slug} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold text-brand">Timetable</h2>
        <p className="mb-5 mt-2 text-muted">
          Dates are flexible and confirmed when you make an inquiry.
        </p>
        <ClassTimetable cookingClasses={cookingClasses} />
      </section>
    </div>
  );
}
