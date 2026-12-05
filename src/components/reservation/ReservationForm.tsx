"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/FormFields";
import {
  DAILY_SESSIONS,
  formatColomboDateLabel,
  getColomboNowParts,
  isSessionDisabledForDate,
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
    Number.isFinite(initialGuestsRaw) && initialGuestsRaw >= 2
      ? Math.floor(initialGuestsRaw)
      : 2;

  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [sessionId, setSessionId] = useState<SessionId>(initialSessionId);
  const [guests, setGuests] = useState<number>(initialGuests);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedSession =
    DAILY_SESSIONS.find((s) => s.id === sessionId) ?? DAILY_SESSIONS[0];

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

    if (guests < 2) {
      setError("A minimum of 2 guests is required for a class booking.");
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => window.setTimeout(resolve, 350));
    setIsSubmitting(false);
    setSubmitted(true);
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
          Your manual request for <strong>{selectedSession.name}</strong> (
          {selectedSession.timeLabel}, Sri Lanka time) on{" "}
          <strong>{formatColomboDateLabel(selectedDate)}</strong> for{" "}
          <strong>{guests} guests</strong> has been recorded. Because this
          starter form is not yet connected to a booking backend, please also
          contact us directly if you need immediate confirmation.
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
        <Field id="guests" label="Guests (minimum 2)">
          <Input
            id="guests"
            min={2}
            name="guests"
            onChange={(e) =>
              setGuests(Math.max(2, Math.floor(Number(e.target.value) || 2)))
            }
            required
            type="number"
            value={guests}
          />
        </Field>
        <Field id="phone" label="Phone or WhatsApp (optional)">
          <Input
            autoComplete="tel"
            id="phone"
            name="phone"
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+94 ..."
            type="tel"
            value={phone}
          />
        </Field>
        <div className="sm:col-span-2">
          <Field id="message" label="Dietary notes or anything else? (optional)">
            <Textarea
              id="message"
              name="message"
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              value={message}
            />
          </Field>
        </div>
      </div>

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
          href="/classes#timetable"
        >
          Back to Timetable
        </Link>
      </div>
    </form>
  );
}
