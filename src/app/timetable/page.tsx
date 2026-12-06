import type { Metadata } from "next";
import Link from "next/link";
import { getLocationLabel } from "@/data/business";
import { cookingClasses } from "@/data/classes";

const townLabel = getLocationLabel();

export const metadata: Metadata = {
  title: `Class Timetable | Sri Lankan Cooking Class in ${townLabel}`,
  description: `View our daily and weekly Sri Lankan cooking class timetable in ${townLabel}. Morning lunch and evening dinner sessions available.`,
  alternates: {
    canonical: "/timetable",
  },
};

const dailySessions = [
  {
    name: "Morning Lunch Session",
    time: "9:30 AM – 12:30 PM",
    duration: "3 Hours",
    highlights: [
      "Optional local market walk at 8:45 AM",
      "Hands-on rice, 4 vegetable curries & coconut sambol",
      "Sit-down lunch with papadam & dessert",
    ],
    badge: "Most Popular",
    featured: true,
  },
  {
    name: "Afternoon Street Food & Hoppers",
    time: "2:00 PM – 4:30 PM",
    duration: "2.5 Hours",
    highlights: [
      "Crispy-edged hoppers & egg hoppers",
      "Spicy katta sambol & coconut sambol",
      "Ceylon tea tasting included",
    ],
    badge: "Afternoon",
    featured: false,
  },
  {
    name: "Evening Dinner Session",
    time: "5:00 PM – 8:00 PM",
    duration: "3 Hours",
    highlights: [
      "Traditional clay-pot curry preparation",
      "Spice roasting & grinding from scratch",
      "Candlelit family-style dinner",
    ],
    badge: "Evening",
    featured: false,
  },
];

const weeklySchedule = [
  {
    day: "Monday",
    morning: "9:30 AM (Rice & Curry)",
    afternoon: "2:00 PM (Hoppers)",
    evening: "5:00 PM (Dinner)",
  },
  {
    day: "Tuesday",
    morning: "9:30 AM (Rice & Curry)",
    afternoon: "2:00 PM (Street Food)",
    evening: "5:00 PM (Dinner)",
  },
  {
    day: "Wednesday",
    morning: "9:30 AM (Rice & Curry)",
    afternoon: "2:00 PM (Hoppers)",
    evening: "5:00 PM (Dinner)",
  },
  {
    day: "Thursday",
    morning: "9:30 AM (Rice & Curry)",
    afternoon: "2:00 PM (Street Food)",
    evening: "5:00 PM (Dinner)",
  },
  {
    day: "Friday",
    morning: "9:30 AM (Rice & Curry)",
    afternoon: "2:00 PM (Hoppers)",
    evening: "5:00 PM (Dinner)",
  },
  {
    day: "Saturday",
    morning: "9:30 AM (Rice & Curry)",
    afternoon: "2:00 PM (Hoppers & Street Food)",
    evening: "5:00 PM (Dinner)",
  },
  {
    day: "Sunday",
    morning: "By Reservation",
    afternoon: "By Reservation",
    evening: "By Reservation",
  },
];

export default function TimetablePage() {
  return (
    <div className="bg-white">
      {/* 1. HERO BANNER WITH TORN-PAPER BOTTOM EDGE */}
      <section
        aria-labelledby="timetable-hero-heading"
        className="relative overflow-hidden bg-brand pb-20 pt-32 text-center text-white sm:pb-24 sm:pt-40"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(198,120,66,0.22),_transparent_55%),linear-gradient(180deg,_rgba(26,42,30,0.92)_0%,_rgba(53,83,61,0.96)_100%)]"
        />

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <span className="inline-block rounded-full border border-white/40 px-4 py-1 text-xs font-medium tracking-wide text-white/90">
            Sri Lanka Time (IST)
          </span>
          <h1
            id="timetable-hero-heading"
            className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Class Timetable
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            Daily hands-on cooking sessions in {townLabel}. Choose a morning,
            afternoon, or evening class that fits your travel schedule.
          </p>
          <p className="mt-5 text-xs font-medium tracking-wide text-white/80 sm:text-sm">
            <Link href="/" className="hover:text-white hover:underline">
              Home
            </Link>{" "}
            <span className="mx-1.5 text-accent">&gt;&gt;</span>{" "}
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
        <div className="text-center">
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

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {dailySessions.map((session) => (
            <div
              key={session.name}
              className={`flex flex-col justify-between rounded-2xl border border-dashed p-6 ${
                session.featured
                  ? "border-white/30 bg-brand text-white shadow-lg"
                  : "border-brand/35 bg-[#f4efe4] text-foreground"
              }`}
            >
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold ${
                    session.featured
                      ? "bg-accent text-white"
                      : "bg-brand/10 text-brand"
                  }`}
                >
                  {session.badge}
                </span>
                <h3
                  className={`mt-4 text-xl font-bold ${
                    session.featured ? "text-white" : "text-brand"
                  }`}
                >
                  {session.name}
                </h3>
                <p
                  className={`mt-1 text-sm font-semibold ${
                    session.featured ? "text-white/90" : "text-accent"
                  }`}
                >
                  {session.time} · {session.duration}
                </p>

                <ul
                  className={`mt-5 space-y-2 text-xs leading-relaxed sm:text-sm ${
                    session.featured ? "text-white/85" : "text-muted"
                  }`}
                >
                  {session.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <Link
                  href="/reserve"
                  className={`inline-flex w-full items-center justify-center rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                    session.featured
                      ? "bg-white text-brand hover:bg-[#f4efe4]"
                      : "bg-brand text-white hover:bg-[#294231]"
                  }`}
                >
                  Reserve This Session
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WEEKLY TIMETABLE TABLE */}
      <section
        aria-labelledby="weekly-schedule-heading"
        className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-24"
      >
        <div className="rounded-3xl border border-brand/10 bg-white p-6 shadow-[0_12px_40px_rgba(36,49,39,0.06)] sm:p-8">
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
            <Link
              href="/reserve"
              className="rounded-full bg-accent px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#b56a36]"
            >
              Book a Class
            </Link>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-brand/15 text-xs uppercase tracking-wider text-muted">
                  <th className="py-3 pr-4 font-semibold">Day</th>
                  <th className="py-3 px-4 font-semibold">Morning</th>
                  <th className="py-3 px-4 font-semibold">Afternoon</th>
                  <th className="py-3 pl-4 font-semibold">Evening</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand/10">
                {weeklySchedule.map((row) => (
                  <tr key={row.day} className="hover:bg-[#f4efe4]/50">
                    <td className="py-3.5 pr-4 font-semibold text-brand">
                      {row.day}
                    </td>
                    <td className="py-3.5 px-4 text-foreground">
                      {row.morning}
                    </td>
                    <td className="py-3.5 px-4 text-foreground">
                      {row.afternoon}
                    </td>
                    <td className="py-3.5 pl-4 text-foreground">
                      {row.evening}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 text-xs text-muted">
            Available classes: {cookingClasses.map((c) => c.title).join(" · ")}.
            Minimum 2 guests per booking.
          </p>
        </div>
      </section>
    </div>
  );
}
