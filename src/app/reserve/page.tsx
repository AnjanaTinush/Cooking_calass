import type { Metadata } from "next";
import { ReservationForm } from "@/components/reservation/ReservationForm";

export const metadata: Metadata = {
  title: "Reserve a Class",
  description: "Tell us which cooking class you would like to attend.",
};

export default function ReservePage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-14 sm:py-20">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
        Get in touch
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-brand sm:text-5xl">
        Ask about a class
      </h1>
      <p className="mb-8 mt-4 max-w-2xl leading-7 text-muted">
        Share your details and preferred date. We’ll confirm availability once
        the booking form is connected to a reservation service.
      </p>
      <ReservationForm />
    </section>
  );
}
