import type { Metadata } from "next";
import { Suspense } from "react";
import { ReservationForm } from "@/components/reservation/ReservationForm";

export const metadata: Metadata = {
  title: "Request a Booking",
  description:
    "Request a Sri Lankan cooking class booking for lunch or dinner in Sri Lanka time.",
};

export default function ReservePage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
        Manual Booking Request
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-brand sm:text-5xl">
        Request a Booking
      </h1>
      <p className="mb-8 mt-4 max-w-2xl leading-7 text-muted">
        Share your preferred date, lunch or dinner session (Sri Lanka time), and
        guest count (minimum 2). Your host will confirm availability directly.
      </p>
      <Suspense
        fallback={
          <div className="rounded-3xl border border-brand/10 bg-white p-8 text-sm text-muted">
            Loading booking form...
          </div>
        }
      >
        <ReservationForm />
      </Suspense>
    </section>
  );
}
