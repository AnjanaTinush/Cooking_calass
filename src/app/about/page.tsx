import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about the people and approach behind our cooking classes.",
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
        About us
      </p>
      <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-brand sm:text-5xl">
        Good food is even better when it’s made together.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
        Our hands-on cooking classes make it easy to explore new ingredients,
        learn practical techniques, and share a meal around the table. Classes
        are welcoming to cooks of every experience level.
      </p>
      <Link
        className="mt-8 inline-flex rounded-full bg-brand px-5 py-3 font-semibold text-white hover:bg-[#294231]"
        href="/classes"
      >
        Browse the classes
      </Link>
    </section>
  );
}
