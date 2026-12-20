import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, socialMetadata } from "@/lib/seo";
import Link from "next/link";
import { TimetableSeoSections } from "@/components/timetable/TimetableSeoSections";
import { getLocationLabel } from "@/data/business";
import {
  DAILY_SESSIONS,
  MAX_BOOKING_GUESTS,
  MIN_BOOKING_GUESTS,
  PRICE_PER_GUEST,
} from "@/data/timetable";

const townLabel = getLocationLabel();

const pageTitle = "Cooking Class Schedule & Booking | Negombo Cooking Class";
const pageDescription =
  "Explore Sri Lankan cooking class schedules, available sessions, menus and packages in Negombo. Choose your preferred time and reserve your cooking experience.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  ...socialMetadata(pageTitle, pageDescription, "/timetable/"),
};

const sessionHighlights = {
  lunch: [
    "$30 USD per person · 2 to 8 guests · No hidden charges",
    "Tea or coffee, mineral water & all provisions included",
    "Cook Rice (Red or White), 6 Vegetable Curries, Chicken or Fish Curry, Coconut Sambol, Papadam & Traditional Dessert",
    "Enjoy your handmade lunch & receive all recipes by email",
  ],
  dinner: [
    "$30 USD per person · 2 to 8 guests · No hidden charges",
    "Tea or coffee, mineral water & all provisions included",
    "Cook Rice (Red or White), 6 Vegetable Curries, Chicken or Fish Curry, Coconut Sambol, Papadam & Traditional Dessert",
    "Enjoy your handmade dinner & receive all recipes by email",
  ],
};

const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function TimetablePage() {
  return (
    <div className="bg-white">
      <JsonLd data={breadcrumbSchema({ name: "Cooking Class Schedule", path: "/timetable/" })} />
      {/* 1. HERO BANNER WITH TORN-PAPER BOTTOM EDGE */}
      <section
        aria-labelledby="timetable-hero-heading"
        className="relative overflow-hidden bg-brand pb-20 pt-32 text-center text-white sm:pb-24 sm:pt-40"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(198,120,66,0.22),_transparent_55%),linear-gradient(180deg,_rgba(26,42,30,0.92)_0%,_rgba(53,83,61,0.96)_100%)]"
        />

        <div className="motion-hero relative mx-auto max-w-3xl px-4 sm:px-6">
          <span className="inline-block rounded-full border border-white/40 px-4 py-1 text-xs font-medium tracking-wide text-white/90">
            Sri Lanka Time (IST)
          </span>
          <h1
            id="timetable-hero-heading"
            className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Sri Lankan Cooking Class Schedule in Negombo
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            Daily hands-on cooking sessions in {townLabel}. Choose a lunch or
            dinner class for ${PRICE_PER_GUEST} USD per person ({MIN_BOOKING_GUESTS}–{MAX_BOOKING_GUESTS} guests, no hidden charges).
          </p>
          <p className="mt-5 text-xs font-medium tracking-wide text-white/80 sm:text-sm">
            <Link prefetch={false} href="/" className="hover:text-white hover:underline">
              Home
            </Link>{" "}
            <span className="mx-1.5 text-accent-light">&gt;&gt;</span>{" "}
            <span className="text-white">Timetable</span>
          </p>
        </div>

        {/* Torn-paper / organic wave bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 leading-none"
        >
          <svg
            viewBox="0 0 1440 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-full sm:h-12"
            preserveAspectRatio="none"
          >
            <path
              d="M0 28L38 19L74 31L115 16L158 29L201 18L244 33L288 15L331 28L376 20L419 34L464 17L509 29L553 16L598 31L642 18L687 29L731 14L775 30L820 19L864 32L908 16L953 28L997 19L1042 33L1086 15L1131 29L1175 18L1220 31L1264 17L1309 28L1353 19L1397 30L1440 21V56H0V28Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      </section>

      {/* 2. DAILY SESSIONS */}
      <section
        aria-labelledby="daily-sessions-heading"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
      >
        <div className="reveal-on-scroll text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Daily Schedule
          </p>
          <h2
            id="daily-sessions-heading"
            className="mt-2 text-3xl font-bold text-brand sm:text-4xl"
          >
            Choose Your Session
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {DAILY_SESSIONS.map((session) => {
            const featured = session.id === "lunch";

            return (
              <div
                key={session.id}
                className={`motion-lift reveal-on-scroll flex flex-col justify-between rounded-2xl border border-dashed p-6 ${
                  featured
                    ? "border-white/30 bg-brand text-white shadow-lg"
                    : "border-brand/35 bg-[#f4efe4] text-foreground"
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold ${
                      featured
                        ? "bg-accent text-white"
                        : "bg-brand/10 text-brand"
                    }`}
                  >
                    {featured ? "Morning" : "Evening"}
                  </span>
                  <h3
                    className={`mt-4 text-xl font-bold ${
                      featured ? "text-white" : "text-brand"
                    }`}
                  >
                    {session.name}
                  </h3>
                  <p
                    className={`mt-1 text-sm font-semibold ${
                      featured ? "text-white/90" : "text-accent"
                    }`}
                  >
                    {session.timeLabel} · {session.windowLabel}
                  </p>

                  <ul
                    className={`mt-5 space-y-2 text-xs leading-relaxed sm:text-sm ${
                      featured ? "text-white/85" : "text-muted"
                    }`}
                  >
                    {sessionHighlights[session.id].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <Link prefetch={false}
                    href="/classes"
                    className={`motion-press inline-flex w-full items-center justify-center rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                      featured
                        ? "bg-white text-brand hover:bg-[#f4efe4]"
                        : "bg-brand text-white hover:bg-[#294231]"
                    }`}
                  >
                    Reserve This Session
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. WEEKLY TIMETABLE TABLE */}
      <section
        aria-labelledby="weekly-schedule-heading"
        className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-24"
      >
        <div className="reveal-on-scroll min-w-0 rounded-3xl border border-brand/10 bg-white p-3 shadow-[0_12px_40px_rgba(36,49,39,0.06)] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                Weekly Overview
              </p>
              <h2
                id="weekly-schedule-heading"
                className="mt-1 text-2xl font-bold text-brand sm:text-3xl"
              >
                Weekly Class Timetable
              </h2>
            </div>
            <Link prefetch={false}
              href="/classes"
              className="rounded-full bg-accent px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#7c3e1d]"
            >
              Book a Class
            </Link>
          </div>

          <div className="mt-6">
            <table className="w-full table-fixed border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-brand/15 text-xs uppercase tracking-wider text-muted">
                  <th className="py-3 pr-1 font-semibold sm:pr-4" scope="col">Day</th>
                  {DAILY_SESSIONS.map((session) => (
                    <th className="py-3 pl-1 font-semibold sm:pl-4" key={session.id} scope="col">
                      {session.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-brand/10">
                {weekdays.map((day) => (
                  <tr key={day} className="transition-colors hover:bg-[#f4efe4]/50">
                    <th className="py-3.5 pr-1 font-semibold break-words sm:pr-4 text-brand" scope="row">
                      {day}
                    </th>
                    {DAILY_SESSIONS.map((session) => (
                      <td className="py-3.5 pl-1 text-foreground break-words sm:pl-4" key={session.id}>
                        {day === "Sunday" ? "By Reservation" : session.timeLabel}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 text-xs text-muted">
            Available classes: {DAILY_SESSIONS.map((session) => session.name).join(" · ")}.
            {" "}{MIN_BOOKING_GUESTS} to {MAX_BOOKING_GUESTS} guests per booking · No hidden charges · Recipes emailed after class.
          </p>
        </div>
      </section>

      <TimetableSeoSections />
    </div>
  );
}
