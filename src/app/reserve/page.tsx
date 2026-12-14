import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ReservationForm } from "@/components/reservation/ReservationForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Request a Booking",
  description:
    "Request a Sri Lankan cooking class booking for lunch or dinner in Sri Lanka time.",
};

export default function ReservePage() {
  return (
    <div className="bg-background">
      <section
        aria-labelledby="reserve-hero-heading"
        className="relative overflow-hidden bg-brand pb-16 pt-32 text-center text-white sm:pb-20 sm:pt-40"
      >
        <Image
          src="/images/home/rise_curry_2.png"
          alt="Traditional Sri Lankan rice and curry spread"
          fill
          priority
          className="object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1a2a1e]/85 via-brand/85 to-brand/95"
        />

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <h1
            id="reserve-hero-heading"
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Request a Booking
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Share your preferred date, lunch or dinner session (Sri Lanka time),
            and guest count (minimum 2). Your host will confirm availability
            directly.
          </p>
          <p className="mt-5 text-xs font-medium tracking-wide text-white/80 sm:text-sm">
            <Link href="/" className="hover:text-white hover:underline">
              Home
            </Link>{" "}
            <span className="mx-1.5 text-accent">&gt;&gt;</span>{" "}
            <span className="text-white">Request a Booking</span>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <Suspense
            fallback={
              <div className="rounded-3xl border border-brand/10 bg-white p-8 text-sm text-muted">
                Loading booking form...
              </div>
            }
          >
            <ReservationForm />
          </Suspense>
        </Reveal>
      </section>
    </div>
  );
}
