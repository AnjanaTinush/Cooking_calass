import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with us about cooking classes and availability.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-14 sm:py-20">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
        Contact
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-brand sm:text-5xl">
        Let’s plan a class
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
        Have a question about a menu, group booking, or available dates? Send a
        reservation inquiry and include a note with what you’d like to know.
      </p>
      <Link
        className="mt-8 inline-flex rounded-full bg-brand px-5 py-3 font-semibold text-white hover:bg-[#294231]"
        href="/reserve"
      >
        Contact us about a class
      </Link>
    </section>
  );
}
