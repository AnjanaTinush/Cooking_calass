"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/FormFields";
import { sendBookingRequest } from "@/lib/emailjs";
import {
  DAILY_SESSIONS,
  formatColomboDateLabel,
  getColomboNowParts,
  isSessionDisabledForDate,
  MIN_BOOKING_GUESTS,
  PRICE_PER_GUEST,
  type SessionId,
} from "@/data/timetable";

export function ReservationForm() {
  const searchParams = useSearchParams();
  const initialDate = searchParams.get("date") ?? "";
  const initialSessionParam = searchParams.get("session");
  const initialSessionId: SessionId =
    initialSessionParam === "dinner" ? "dinner" : "lunch";
  const initialGuestsRaw = Number(searchParams.get("guests"));
  const initialGuests =
    Number.isFinite(initialGuestsRaw) && initialGuestsRaw >= MIN_BOOKING_GUESTS
      ? Math.floor(initialGuestsRaw)
      : MIN_BOOKING_GUESTS;

  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [sessionId, setSessionId] = useState<SessionId>(initialSessionId);
  const [guests, setGuests] = useState<number>(initialGuests);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [isLocating, setIsLocating] = useState(false);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedSession =
    DAILY_SESSIONS.find((s) => s.id === sessionId) ?? DAILY_SESSIONS[0];

  function useCurrentLocation() {
    if (!navigator.geolocation) {
      setError("Your browser does not support location access.");
      return;
    }

    setError("");
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setPickupLocation(
          `https://www.google.com/maps/search/?api=1&query=${coords.latitude},${coords.longitude}`,
        );
        setIsLocating(false);
      },
      () => {
        setError("We could not access your location. You can enter a hotel name or Google Maps link instead.");
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const colomboNow = getColomboNowParts();

    if (!selectedDate || selectedDate < colomboNow.dateKey) {
      setError("Please choose today or a future date in Sri Lanka time.");
      return;
    }

    if (isSessionDisabledForDate(selectedDate, selectedSession, colomboNow)) {
      setError(
        "The selected session has already started in Sri Lanka time. Please choose another session or date.",
      );
      return;
    }

    if (guests < MIN_BOOKING_GUESTS) {
      setError(
        `A minimum of ${MIN_BOOKING_GUESTS} guests is required for a class booking.`,
      );
      return;
    }

    if (!whatsappNumber.trim()) {
      setError("Please enter your WhatsApp number.");
      return;
    }

    setIsSubmitting(true);
    try {
      await sendBookingRequest({
        guestName: name.trim(),
        guestEmail: email.trim(),
        whatsappNumber: whatsappNumber.trim(),
        guestCount: guests,
        bookingDate: formatColomboDateLabel(selectedDate),
        session: selectedSession.name,
        sessionTime: selectedSession.timeLabel,
        pickupLocation: pickupLocation.trim() || "Not provided",
        dietaryNotes: message.trim() || "None",
        totalAmount: `$${guests * PRICE_PER_GUEST}`,
      });
      setSubmitted(true);
    } catch (submissionError) {
      const reason =
        submissionError instanceof Error ? submissionError.message : "Unknown EmailJS error.";
      setError(`We could not send your booking request: ${reason}`);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div
        aria-live="polite"
        className="space-y-4 rounded-3xl border border-brand/15 bg-white p-6 shadow-sm sm:p-8"
        role="status"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
          Booking request received
        </p>
        <h2 className="text-2xl font-semibold text-brand">
          Thank you, {name || "guest"}.
        </h2>
        <p className="text-sm leading-6 text-foreground/85">
          Your request for <strong>{selectedSession.name}</strong> (
          {selectedSession.timeLabel}, Sri Lanka time) on{" "}
          <strong>{formatColomboDateLabel(selectedDate)}</strong> for{" "}
          <strong>{guests} guests</strong> has been sent to our kitchen. We
          will confirm availability with you directly.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
            href="/contact"
          >
            Contact Us
          </Link>
          <Button
            onClick={() => setSubmitted(false)}
            type="button"
            variant="secondary"
          >
            Edit Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="space-y-5 rounded-3xl border border-brand/10 bg-white p-6 shadow-sm sm:p-8"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name">
          <Input
            autoComplete="name"
            id="name"
            name="name"
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Anjana Tinush"
            required
            value={name}
          />
        </Field>
        <Field id="email" label="Email address">
          <Input
            autoComplete="email"
            id="email"
            name="email"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            type="email"
            value={email}
          />
        </Field>
        <Field id="session" label="Class session (Sri Lanka time)">
          <select
            className="min-h-11 w-full rounded-xl border border-brand/20 bg-background/40 px-3.5 text-sm text-foreground focus:border-brand focus:outline-none"
            id="session"
            name="session"
            onChange={(e) => setSessionId(e.target.value as SessionId)}
            value={sessionId}
          >
            {DAILY_SESSIONS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} — {s.timeLabel}
              </option>
            ))}
          </select>
        </Field>
        <Field id="preferred-date" label="Preferred date">
          <Input
            id="preferred-date"
            name="preferred-date"
            onChange={(e) => setSelectedDate(e.target.value)}
            required
            type="date"
            value={selectedDate}
          />
        </Field>
        <Field id="guests" label={`Guests (minimum ${MIN_BOOKING_GUESTS})`}>
          <Input
            id="guests"
            min={MIN_BOOKING_GUESTS}
            name="guests"
            onChange={(e) =>
              setGuests(
                Math.max(MIN_BOOKING_GUESTS, Math.floor(Number(e.target.value) || MIN_BOOKING_GUESTS)),
              )
            }
            required
            type="number"
            value={guests}
          />
        </Field>
        <Field id="phone" label="WhatsApp number (required)">
          <Input
            autoComplete="tel"
            id="phone"
            name="phone"
            onChange={(e) => setWhatsappNumber(e.target.value)}
            placeholder="+94 77 123 4567"
            required
            type="tel"
            value={whatsappNumber}
          />
        </Field>
        <div className="sm:col-span-2">
          <Field id="pickup-location" label="Pickup location (optional)">
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                id="pickup-location"
                name="pickup-location"
                onChange={(e) => setPickupLocation(e.target.value)}
                placeholder="Hotel name or Google Maps link"
                value={pickupLocation}
              />
              <Button
                className="shrink-0"
                disabled={isLocating}
                onClick={useCurrentLocation}
                type="button"
                variant="secondary"
              >
                {isLocating ? "Locating..." : "Use my location"}
              </Button>
            </div>
            <p className="mt-1 text-xs text-muted">
              Add a hotel name, map link, or use your current location for pickup.
            </p>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id="message" label="Dietary notes or anything else? (optional)">
            <Textarea
              id="message"
              name="message"
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Allergies, vegetarian preferences, spice level, or anything else..."
              rows={4}
              value={message}
            />
          </Field>
        </div>
      </div>

      <p className="flex flex-wrap items-center justify-between gap-2 border-t border-brand/10 pt-4 text-sm text-muted">
        <span>${PRICE_PER_GUEST} per person</span>
        <strong className="text-brand">Total ${guests * PRICE_PER_GUEST}</strong>
      </p>

      {error && (
        <p aria-live="assertive" className="text-sm font-medium text-red-700" role="alert">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <Button disabled={isSubmitting} type="submit">
          {isSubmitting ? "Sending request..." : "Request a Booking"}
        </Button>
        <Link
          className="text-sm font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
          href="/classes"
        >
          Back to Timetable
        </Link>
      </div>
    </form>
  );
}
