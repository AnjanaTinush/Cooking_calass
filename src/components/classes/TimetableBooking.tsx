"use client";

import Link from "next/link";
import { useState, useSyncExternalStore, type FormEvent } from "react";
import { trackBookingEvent } from "@/lib/booking-analytics";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/FormFields";
import { LocationPicker } from "@/components/reservation/LocationPicker";
import { sendBookingRequest } from "@/lib/emailjs";
import { siteColors } from "@/data/colors";
import { businessInfo } from "@/data/business";
import {
  addDaysToDateKey,
  DAILY_SESSIONS,
  formatColomboDateLabel,
  formatDateKey,
  formatMonthYearLabel,
  getColomboNowParts,
  isSessionDisabledForDate,
  MIN_BOOKING_GUESTS,
  MAX_BOOKING_GUESTS,
  PRICE_PER_GUEST,
  type SessionId,
} from "@/data/timetable";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function buildCalendarCells(year: number, month: number) {
  const firstDay = new Date(Date.UTC(year, month - 1, 1));
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  // Convert JS Sunday=0..Saturday=6 to Monday=0..Sunday=6
  const startOffset = (firstDay.getUTCDay() + 6) % 7;

  const cells: Array<{ day: number; dateKey: string } | null> = [];
  for (let i = 0; i < startOffset; i++) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({ day, dateKey: formatDateKey(year, month, day) });
  }
  return cells;
}

const emptySubscribe = () => () => {};

export function TimetableBooking() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const colomboNow = isClient ? getColomboNowParts() : null;

  const defaultSelection = (() => {
    if (!colomboNow) {
      return {
        year: 2026,
        month: 12,
        dateKey: "",
        sessionId: "lunch" as SessionId,
      };
    }

    const lunchDisabled = isSessionDisabledForDate(
      colomboNow.dateKey,
      DAILY_SESSIONS[0],
      colomboNow,
    );
    const dinnerDisabled = isSessionDisabledForDate(
      colomboNow.dateKey,
      DAILY_SESSIONS[1],
      colomboNow,
    );

    if (lunchDisabled && dinnerDisabled) {
      const tomorrowKey = addDaysToDateKey(colomboNow.dateKey, 1);
      const [ty, tm] = tomorrowKey.split("-").map(Number);
      return {
        year: ty,
        month: tm,
        dateKey: tomorrowKey,
        sessionId: "lunch" as SessionId,
      };
    }

    return {
      year: colomboNow.year,
      month: colomboNow.month,
      dateKey: colomboNow.dateKey,
      sessionId: (lunchDisabled ? "dinner" : "lunch") as SessionId,
    };
  })();

  const [userView, setUserView] = useState<{
    year: number;
    month: number;
  } | null>(null);
  const [userDateKey, setUserDateKey] = useState<string | null>(null);
  const [userSessionId, setUserSessionId] = useState<SessionId | null>(null);
  const [guests, setGuests] = useState(MIN_BOOKING_GUESTS);

  const viewYear = userView?.year ?? defaultSelection.year;
  const viewMonth = userView?.month ?? defaultSelection.month;
  const selectedDateKey = userDateKey ?? defaultSelection.dateKey;
  const selectedSessionId = userSessionId ?? defaultSelection.sessionId;

  // Booking form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [isLocating, setIsLocating] = useState(false);
  const [dietaryNotes, setDietaryNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [submittedRequest, setSubmittedRequest] = useState<{
    dateLabel: string;
    sessionName: string;
    sessionTime: string;
    guests: number;
    name: string;
  } | null>(null);

  const selectedSession =
    DAILY_SESSIONS.find((s) => s.id === selectedSessionId) ?? DAILY_SESSIONS[0];

  const isSelectedSessionDisabled =
    colomboNow && selectedDateKey
      ? isSessionDisabledForDate(selectedDateKey, selectedSession, colomboNow)
      : false;

  const formattedSelectedDate = selectedDateKey
    ? formatColomboDateLabel(selectedDateKey)
    : "Select a date";

  const calendarCells = buildCalendarCells(viewYear, viewMonth);

  const canGoPrevMonth = colomboNow
    ? viewYear > colomboNow.year ||
      (viewYear === colomboNow.year && viewMonth > colomboNow.month)
    : false;

  function handlePrevMonth() {
    if (!canGoPrevMonth) return;
    if (viewMonth === 1) {
      setUserView({ year: viewYear - 1, month: 12 });
    } else {
      setUserView({ year: viewYear, month: viewMonth - 1 });
    }
  }

  function handleNextMonth() {
    if (viewMonth === 12) {
      setUserView({ year: viewYear + 1, month: 1 });
    } else {
      setUserView({ year: viewYear, month: viewMonth + 1 });
    }
  }

  function handleSelectDate(dateKey: string) {
    if (!colomboNow || dateKey < colomboNow.dateKey) return;
    setUserDateKey(dateKey);
    setErrorMessage("");
    setSubmittedRequest(null);

    const currentDisabled = isSessionDisabledForDate(
      dateKey,
      selectedSession,
      colomboNow,
    );
    if (currentDisabled) {
      const firstAvailable = DAILY_SESSIONS.find(
        (s) => !isSessionDisabledForDate(dateKey, s, colomboNow),
      );
      if (firstAvailable) {
        setUserSessionId(firstAvailable.id);
      }
    }
  }

  function handleGuestChange(nextValue: number) {
    if (!Number.isFinite(nextValue) || nextValue < MIN_BOOKING_GUESTS) {
      setGuests(MIN_BOOKING_GUESTS);
    } else {
      setGuests(Math.min(MAX_BOOKING_GUESTS, Math.floor(nextValue)));
    }
  }

  function useCurrentLocation() {
    if (!navigator.geolocation) {
      setErrorMessage("Your browser does not support location access.");
      return;
    }

    setErrorMessage("");
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setPickupLocation(
          `https://www.google.com/maps/search/?api=1&query=${coords.latitude},${coords.longitude}`,
        );
        setIsLocating(false);
      },
      () => {
        setErrorMessage("We could not access your location. You can enter a hotel name or Google Maps link instead.");
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  function validateBookingRequest(requireEmail: boolean) {
    setErrorMessage("");

    const latestColomboNow = getColomboNowParts();

    if (!selectedDateKey || selectedDateKey < latestColomboNow.dateKey) {
      setErrorMessage("Please select today or a future date in Sri Lanka time.");
      return false;
    }

    if (
      isSessionDisabledForDate(selectedDateKey, selectedSession, latestColomboNow)
    ) {
      setErrorMessage(
        "The selected session has already started in Sri Lanka time. Please choose another session or date.",
      );
      return false;
    }

    if (guests < MIN_BOOKING_GUESTS || guests > MAX_BOOKING_GUESTS) {
      setErrorMessage(
        `Please select ${MIN_BOOKING_GUESTS} to ${MAX_BOOKING_GUESTS} guests.`,
      );
      return false;
    }

    if (!name.trim()) {
      setErrorMessage("Please enter your name.");
      return false;
    }

    if (requireEmail && !email.trim()) {
      setErrorMessage("Please enter your email address for email booking.");
      return false;
    }

    if (!whatsappNumber.trim()) {
      setErrorMessage("Please enter your WhatsApp number.");
      return false;
    }

    return true;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validateBookingRequest(true)) return;
    if (!window.confirm("Send this booking request now?")) return;

    await confirmBooking();
  }

  function handleWhatsAppBooking() {
    if (!validateBookingRequest(false)) return;

    if (!window.confirm("Continue to WhatsApp with this booking request?")) {
      return;
    }

    const bookingMessage = [
      "Hello, I would like to book a Sri Lankan cooking class.",
      "",
      `Name: ${name.trim()}`,
      `Email: ${email.trim() || "Not provided"}`,
      `WhatsApp: ${whatsappNumber.trim()}`,
      `Date: ${formattedSelectedDate}`,
      `Class: ${selectedSession.name}`,
      `Time: ${selectedSession.timeLabel} (Sri Lanka time)`,
      `Guests: ${guests}`,
      `Pickup location: ${pickupLocation.trim() || "Not provided"}`,
      `Dietary notes: ${dietaryNotes.trim() || "None"}`,
      `Total: $${guests * PRICE_PER_GUEST}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${businessInfo.whatsappNumber}?text=${encodeURIComponent(bookingMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    trackBookingEvent("whatsapp", guests, selectedSession.id);
  }

  async function confirmBooking() {
  setIsSubmitting(true);

  try {
    await sendBookingRequest({
      guestName: name.trim(),
      guestEmail: email.trim(),
      whatsappNumber: whatsappNumber.trim(),
      guestCount: guests,
      bookingDate: formatColomboDateLabel(selectedDateKey),
      session: selectedSession.name,
      sessionTime: selectedSession.timeLabel,
      pickupLocation: pickupLocation.trim(),
      dietaryNotes: dietaryNotes.trim() || "None",
      totalAmount: `$${guests * PRICE_PER_GUEST}`,
    });

    trackBookingEvent("email", guests, selectedSession.id);

    setSubmittedRequest({
      dateLabel: formatColomboDateLabel(selectedDateKey),
      sessionName: selectedSession.name,
      sessionTime: selectedSession.timeLabel,
      guests,
      name: name.trim(),
    });
  } catch (submissionError) {
    const reason =
      submissionError instanceof Error
        ? submissionError.message
        : "Unknown EmailJS error.";

    setErrorMessage(
      `We could not send your booking request: ${reason}`
    );
  } finally {
    setIsSubmitting(false);
  }
}

  return (
    <div className="scroll-mt-24 space-y-12" id="timetable">
      {/* SECTION 2: CHOOSE YOUR DATE AND CLASS */}
      <section aria-labelledby="choose-date-class-heading">
        <div className="reveal-on-scroll mb-6">
          <p
            className="text-sm font-semibold uppercase tracking-[0.16em]"
            style={{ color: siteColors.accent }}
          >
            Step 1 · Schedule
          </p>
          <h2
            className="mt-2 text-2xl font-semibold tracking-tight text-brand sm:text-3xl"
            id="choose-date-class-heading"
          >
            Choose Your Date and Class
          </h2>
        </div>

        <div className="grid min-w-0 gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          {/* Compact Month Calendar */}
          <div className="reveal-on-scroll min-w-0 rounded-3xl bg-[#f7f8f6] p-3 sm:p-6" data-reveal-direction="left">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-brand sm:text-lg">
                {formatMonthYearLabel(viewYear, viewMonth)}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  aria-label="Previous month"
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-brand/20 text-brand transition hover:bg-brand/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-40"
                  disabled={!canGoPrevMonth}
                  onClick={handlePrevMonth}
                  type="button"
                >
                  <span aria-hidden="true">←</span>
                </button>
                <button
                  aria-label="Next month"
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-brand/20 text-brand transition hover:bg-brand/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  onClick={handleNextMonth}
                  type="button"
                >
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>

            <div
              aria-label="Calendar days"
              className="mt-4 grid grid-cols-7 grid-rows-[auto_repeat(6,2.75rem)] gap-0.5 sm:gap-1 text-center sm:grid-rows-[auto_repeat(6,2.75rem)]"
              role="grid"
            >
              {WEEKDAYS.map((day) => (
                <div
                  className="py-2 text-[11px] font-semibold uppercase sm:text-xs sm:tracking-wider text-muted"
                  key={day}
                  role="columnheader"
                >
                  {day}
                </div>
              ))}

              {calendarCells.map((cell, idx) => {
                if (!cell) {
                  return <div aria-hidden="true" key={`empty-${idx}`} />;
                }

                const isPast = colomboNow
                  ? cell.dateKey < colomboNow.dateKey
                  : false;
                const isToday = colomboNow
                  ? cell.dateKey === colomboNow.dateKey
                  : false;
                const isSelected = cell.dateKey === selectedDateKey;

                const bothSessionsEndedToday =
                  isToday &&
                  colomboNow &&
                  DAILY_SESSIONS.every((s) =>
                    isSessionDisabledForDate(cell.dateKey, s, colomboNow),
                  );

                const isDisabled = isPast || Boolean(bothSessionsEndedToday);

                return (
                  <button
                    aria-label={formatColomboDateLabel(cell.dateKey)}
                    aria-pressed={isSelected}
                    className={`booking-date motion-press relative m-auto flex h-11 w-full max-w-11 items-center justify-center rounded-full text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:max-w-11 ${
                      isDisabled
                        ? "cursor-not-allowed text-muted/40 line-through"
                        : isSelected
                          ? "font-semibold text-white"
                          : "text-foreground hover:bg-brand/10"
                    }`}
                    disabled={isDisabled}
                    key={cell.dateKey}
                    onClick={() => handleSelectDate(cell.dateKey)}
                    style={
                      isSelected && !isDisabled
                        ? { backgroundColor: siteColors.brand }
                        : undefined
                    }
                    type="button"
                  >
                    {cell.day}
                    {isToday && !isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 size-1 rounded-full"
                        style={{ backgroundColor: siteColors.accent }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Daily Session Cards */}
          <div className="reveal-on-scroll min-w-0" data-reveal-direction="right">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-brand sm:text-xl">
                {formattedSelectedDate}
              </h3>
              <p className="mt-1 text-sm text-muted">
                ${PRICE_PER_GUEST} USD per person · {MIN_BOOKING_GUESTS}–{MAX_BOOKING_GUESTS} guests
              </p>
            </div>

            <div
              aria-label="Daily cooking class sessions"
              className="space-y-4"
              role="radiogroup"
            >
              {DAILY_SESSIONS.map((session) => {
                const isDisabled =
                  colomboNow && selectedDateKey
                    ? isSessionDisabledForDate(
                        selectedDateKey,
                        session,
                        colomboNow,
                      )
                    : false;
                const isSelected =
                  selectedSessionId === session.id && !isDisabled;

                return (
                  <button
                    aria-checked={isSelected}
                    className={`booking-session motion-press flex w-full items-start justify-between gap-4 rounded-3xl p-5 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-6 ${
                      isDisabled
                        ? "cursor-not-allowed bg-[#f7f8f6] opacity-55"
                        : isSelected
                          ? "bg-brand/10"
                          : "bg-[#f7f8f6] hover:bg-brand/5"
                    }`}
                    disabled={isDisabled}
                    key={session.id}
                    onClick={() => {
                      setUserSessionId(session.id);
                      setErrorMessage("");
                      setSubmittedRequest(null);
                    }}
                    role="radio"
                    type="button"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-lg font-semibold text-brand">
                          {session.name}
                        </span>
                        <span className="rounded-full bg-brand/8 px-2.5 py-0.5 text-xs font-medium text-brand">
                          {session.windowLabel}
                        </span>
                      </div>
                      <p className="mt-1.5 text-base font-medium text-foreground">
                        {session.timeLabel}
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        {isDisabled
                          ? "This session has already started for today."
                          : "Host confirms availability after you send your request."}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`booking-check mt-1 inline-flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition ${
                        isSelected
                          ? "border-brand bg-brand text-white"
                          : "border-brand/25 bg-transparent text-transparent"
                      }`}
                    >
                      ✓
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-4 text-sm text-muted">
              All times are in Sri Lanka (UTC+05:30).
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: COMPLETE THE BOOKING */}
      <section
        aria-labelledby="complete-booking-heading"
        className="min-w-0 rounded-3xl bg-[#f7f8f6] p-3 sm:p-8"
      >
        <div className="grid min-w-0 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          {/* Compact Summary + Guest Count */}
          <div className="reveal-on-scroll min-w-0" data-reveal-direction="left">
            <p
              className="text-sm font-semibold uppercase tracking-[0.16em]"
              style={{ color: siteColors.accent }}
            >
              Step 2 · Summary
            </p>
            <h2
              className="mt-2 text-2xl font-semibold tracking-tight text-brand"
              id="complete-booking-heading"
            >
              Complete the Booking
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Availability is confirmed manually by your local host after you
              submit your request.
            </p>

            <dl className="mt-6 space-y-3 rounded-2xl bg-white p-3 text-sm sm:p-5">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Date</dt>
                <dd className="font-semibold text-brand text-right">
                  {formattedSelectedDate}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Class</dt>
                <dd className="font-semibold text-brand text-right">
                  {selectedSession.name}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Time (Sri Lanka)</dt>
                <dd className="font-semibold text-brand text-right">
                  {selectedSession.timeLabel}
                </dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-brand/10 pt-3">
                <dt className="font-medium text-foreground">
                  Guests <span className="text-xs text-muted">({MIN_BOOKING_GUESTS}–{MAX_BOOKING_GUESTS})</span>
                </dt>
                <dd className="flex items-center gap-2">
                  <button
                    aria-label="Decrease guest count"
                    className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-brand/25 bg-white font-semibold text-brand transition hover:bg-brand/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-40"
                    disabled={guests <= MIN_BOOKING_GUESTS}
                    onClick={() => handleGuestChange(guests - 1)}
                    type="button"
                  >
                    −
                  </button>
                  <input
                    aria-label="Number of guests"
                    className="h-11 w-12 rounded-lg border border-brand/20 bg-white py-1 text-center text-base font-semibold text-brand focus:border-brand focus:outline-none"
                    inputMode="numeric"
                    min={MIN_BOOKING_GUESTS}
                    max={MAX_BOOKING_GUESTS}
                    onChange={(e) => handleGuestChange(Number(e.target.value))}
                    type="number"
                    value={guests}
                  />
                  <button
                    aria-label="Increase guest count"
                    className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-brand/25 bg-white font-semibold text-brand transition hover:bg-brand/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    onClick={() => handleGuestChange(guests + 1)}
                    disabled={guests >= MAX_BOOKING_GUESTS}
                    type="button"
                  >
                    +
                  </button>
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-brand/10 pt-3">
                <dt className="font-medium text-foreground">Total</dt>
                <dd className="motion-entrance font-semibold text-brand" key={guests}>${guests * PRICE_PER_GUEST}</dd>
              </div>
            </dl>

          </div>

          {/* Booking Details Form (reuses site form styling & fields) */}
          <div className="reveal-on-scroll min-w-0" data-reveal-direction="right">
            {submittedRequest ? (
              <div
                aria-live="polite"
                className="motion-entrance rounded-2xl border border-brand/20 bg-background/80 p-6"
                role="status"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
                  Booking request received
                </p>
                <h3 className="mt-2 text-xl font-semibold text-brand">
                  Thank you, {submittedRequest.name}.
                </h3>
                <p className="mt-2 text-sm leading-6 text-foreground/85">
                  We’ve recorded your request for{" "}
                  <strong>{submittedRequest.sessionName}</strong> on{" "}
                  <strong>{submittedRequest.dateLabel}</strong> (
                  {submittedRequest.sessionTime}, Sri Lanka time) for{" "}
                  <strong>{submittedRequest.guests} guests</strong>. Because
                  We will confirm availability with you directly. If you need
                  immediate help, please contact us on WhatsApp.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link prefetch={false}
                    className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
                    href="/contact"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            ) : (
              <form
                className="min-w-0 space-y-4 rounded-2xl bg-white p-3 sm:p-6"
                onSubmit={handleSubmit}
              >
                <h3 className="text-lg font-semibold text-brand">
                  Your Details
                </h3>

                <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                  <Field id="booking-name" label="Your name">
                    <Input
                      autoComplete="name"
                      id="booking-name"
                      name="name"
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      required
                      value={name}
                    />
                  </Field>
                  <Field id="booking-email" label="Email address">
                    <Input
                      autoComplete="email"
                      id="booking-email"
                      name="email"
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      type="email"
                      value={email}
                    />
                  </Field>
                </div>

                <Field id="booking-phone" label="WhatsApp number (required)">
                  <Input
                    autoComplete="tel"
                    id="booking-phone"
                    name="phone"
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="+94 77 123 4567"
                    required
                    type="tel"
                    value={whatsappNumber}
                  />
                </Field>

                <Field
                  id="booking-pickup-location"
                  label="Pickup location (optional)"
                >
                  <LocationPicker
                    id="booking-pickup-location"
                    isLocating={isLocating}
                    name="pickup-location"
                    onChange={setPickupLocation}
                    onUseCurrentLocation={useCurrentLocation}
                    placeholder="Search for your hotel or pickup location"
                    value={pickupLocation}
                  />
                </Field>

                <Field
                  id="booking-dietary"
                  label="Dietary notes or preferences (optional)"
                >
                  <Textarea
                    id="booking-dietary"
                    name="dietary"
                    onChange={(e) => setDietaryNotes(e.target.value)}
                    placeholder="Allergies, vegetarian preferences, spice level, or anything else..."
                    rows={3}
                    value={dietaryNotes}
                  />
                </Field>

                {errorMessage && (
                  <p
                    aria-live="assertive"
                    className="text-sm font-medium text-red-700"
                    role="alert"
                  >
                    {errorMessage}
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
                  <Button
                    className="w-full sm:w-auto"
                    disabled={isSubmitting || Boolean(isSelectedSessionDisabled)}
                    type="submit"
                  >
                    {isSubmitting ? "Sending request..." : "Continue with Email"}
                  </Button>
                  <Button
                    className="w-full border-transparent bg-[#087f3d] text-white hover:bg-[#076632] sm:w-auto"
                    disabled={isSubmitting || Boolean(isSelectedSessionDisabled)}
                    onClick={handleWhatsAppBooking}
                    type="button"
                  >
                    Continue with WhatsApp
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
