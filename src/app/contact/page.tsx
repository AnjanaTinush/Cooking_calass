import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactSeoSections } from "@/components/contact/ContactSeoSections";
import { GoogleMapSection } from "@/components/contact/GoogleMapSection";
import { businessInfo, getLocationLabel, whatsappHref } from "@/data/business";
import { siteName } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, socialMetadata } from "@/lib/seo";
import { DAILY_SESSIONS, RICE_AND_CURRY_MENU_TEXT } from "@/data/timetable";
import { buttonStyles } from "@/components/ui/Button";

const townLabel = getLocationLabel();

const pageTitle = "Contact Us | Negombo Cooking Class Sri Lanka";
const pageDescription =
  "Looking for a cooking class near Colombo airport? Contact our Negombo kitchen for bookings, directions, transport enquiries and dietary requests.";

export const metadata: Metadata = {
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  ...socialMetadata(pageTitle, pageDescription, "/contact/"),
};

export default function ContactPage() {
  const displayPhone = `+${businessInfo.whatsappNumber}`;
  const displayLocation = businessInfo.address ?? `${townLabel}, Sri Lanka`;
  const mapQuery = `${siteName}, ${displayLocation}`;
  const mapHref =
    businessInfo.googleMapsPinUrl ??
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;

  return (
    <div className="bg-background">
      <JsonLd data={breadcrumbSchema({ name: "Contact Us", path: "/contact/" })} />
      {/* 1. HERO BANNER (Matches About Us style) */}
      <section
        aria-labelledby="contact-hero-heading"
        className="relative overflow-hidden bg-brand pb-16 pt-32 text-center text-white sm:pb-20 sm:pt-40"
      >
        <Image
          src="/images/home/rice_currt.webp"
          alt="Traditional Sri Lankan rice and curry meal with papadam and vegetable sambol"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1a2a1e]/85 via-brand/85 to-brand/95"
        />

        <div className="motion-hero relative mx-auto max-w-3xl px-4 sm:px-6">
          <h1
            id="contact-hero-heading"
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Contact Negombo Cooking Class
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Looking for a cooking class near Colombo airport? Message us about
            bookings, dietary requirements, group sizes or directions to our
            kitchen in {townLabel}.
          </p>

          <p className="mt-5 text-xs font-medium tracking-wide text-white/80 sm:text-sm">
            <Link prefetch={false} href="/" className="hover:text-white hover:underline">
              Home
            </Link>{" "}
            <span className="mx-1.5 text-accent-light">&gt;&gt;</span>{" "}
            <span className="text-white">Contact Us</span>
          </p>
        </div>
      </section>

      {/* 2. THREE CONTACT INFO CARDS */}
      <section
        aria-label="Contact details"
        className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-12"
      >
        <div className="grid gap-8 md:grid-cols-3 md:gap-6">
          {/* Card 1: Phone / WhatsApp */}
          <div className="motion-lift reveal-on-scroll relative rounded-2xl border border-dashed border-brand/35 bg-[#f4efe4] px-6 pb-6 pt-10 text-foreground">
            <div className="absolute -top-6 left-6 flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-md">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <h2 className="text-lg font-bold text-foreground">
              <a className="hover:underline" href={`tel:${displayPhone}`}>
                {displayPhone}
              </a>
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
              Message us on WhatsApp for quick replies about class availability
              and dietary requirements.
            </p>
            <a
              href={whatsappHref}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
            >
              <span aria-hidden="true">→</span> Message on WhatsApp
            </a>
          </div>

          {/* Card 2: Email (Featured Dark Green Card) */}
          <div className="motion-lift reveal-on-scroll relative rounded-2xl border border-dashed border-white/25 bg-brand px-6 pb-6 pt-10 text-white shadow-md">
            <div className="absolute -top-6 left-6 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white shadow-md">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
            <h2 className="break-all text-lg font-bold text-white">
              {businessInfo.email}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
              Send us an email for private group bookings, custom menus, or
              general inquiries.
            </p>
            <a
              href={`mailto:${businessInfo.email}`}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:underline"
            >
              <span aria-hidden="true">→</span> Email Us
            </a>
          </div>

          {/* Card 3: Location */}
          <div className="motion-lift reveal-on-scroll relative rounded-2xl border border-dashed border-brand/35 bg-[#f4efe4] px-6 pb-6 pt-10 text-foreground">
            <div className="absolute -top-6 left-6 flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-md">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h2 className="text-lg font-bold text-foreground">
              {displayLocation}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
              Easy to reach by tuk-tuk or taxi. Exact meeting point details are
              shared upon reservation.
            </p>
            <a
              href={mapHref}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
            >
              <span aria-hidden="true">→</span> Open in Google Maps
            </a>
          </div>
        </div>
      </section>

      <section
        aria-label="Class times and email inquiries"
        className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-24"
      >
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="reveal-on-scroll" data-reveal-direction="left">
            <h2 className="text-2xl font-bold text-brand">Class Times</h2>
            <ul className="mt-5 space-y-3 text-sm text-foreground">
              {DAILY_SESSIONS.map((session) => (
                <li className="flex flex-wrap items-baseline gap-x-3" key={session.id}>
                  <span className="font-semibold text-brand">{session.name}</span>
                  <span>{session.timeLabel}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted">
              All times are in Sri Lanka. Sunday classes are by reservation.
            </p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Both sessions include {RICE_AND_CURRY_MENU_TEXT}.
            </p>
            <Link href="/classes/#timetable" className={`${buttonStyles} mt-5 bg-brand text-white hover:bg-[#294231]`}>
              Book Your Cooking Class
            </Link>

            <GoogleMapSection
              locationQuery={mapQuery}
              locationLabel={displayLocation}
            />
          </div>

          <div className="reveal-on-scroll" data-reveal-direction="right">
            <h2 className="text-3xl font-bold tracking-tight text-brand sm:text-4xl">
              Email the Kitchen
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>

      <ContactSeoSections />
    </div>
  );
}
