import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { GoogleMapSection } from "@/components/contact/GoogleMapSection";
import {
  businessInfo,
  getDietaryWhatsAppHref,
  getLocationLabel,
} from "@/data/business";

const townLabel = getLocationLabel();

const pageTitle = `Contact Us | Sri Lankan Cooking Class in ${townLabel}`;
const pageDescription = `Find our Sri Lankan cooking class in ${townLabel}. Get directions, check our working hours, or send us a message about dietary requirements and bookings.`;

export const metadata: Metadata = {
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function ContactPage() {
  const whatsappHref = getDietaryWhatsAppHref();
  const displayPhone = businessInfo.whatsappNumber
    ? `+${businessInfo.whatsappNumber.replace(/[^\d]/g, "")}`
    : "(+94) 77 123 4567";
  const displayEmail = businessInfo.email ?? "hello@srilankancooking.com";
  const displayLocation = businessInfo.address ?? `${townLabel}, Sri Lanka`;
  const mapQuery = businessInfo.address
    ? `${businessInfo.address}, ${townLabel}`
    : `${townLabel}, Sri Lanka`;

  return (
    <div className="bg-white">
      {/* 1. HERO BANNER WITH TORN-PAPER BOTTOM EDGE */}
      <section
        aria-labelledby="contact-hero-heading"
        className="relative overflow-hidden bg-brand pb-20 pt-32 text-center text-white sm:pb-24 sm:pt-40"
      >
        {/* Subtle dark green botanical gradient overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(198,120,66,0.22),_transparent_55%),linear-gradient(180deg,_rgba(26,42,30,0.92)_0%,_rgba(53,83,61,0.96)_100%)]"
        />

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <span className="inline-block rounded-full border border-white/40 px-4 py-1 text-xs font-medium tracking-wide text-white/90">
            Sri Lankan Cooking Class
          </span>

          <h1
            id="contact-hero-heading"
            className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Contact Us
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            Have a question before you book? Message us about dietary
            requirements, group sizes, or how to find our kitchen in {townLabel}.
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

      {/* 2. THREE CONTACT INFO CARDS */}
      <section
        aria-label="Contact details"
        className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-12"
      >
        <div className="grid gap-8 md:grid-cols-3 md:gap-6">
          {/* Card 1: Phone / WhatsApp */}
          <div className="relative rounded-2xl border border-dashed border-brand/35 bg-[#f4efe4] px-6 pb-6 pt-10 text-foreground">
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
            <h2 className="text-lg font-bold text-foreground">{displayPhone}</h2>
            <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
              Message us on WhatsApp for quick replies about class availability
              and dietary requirements.
            </p>
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
              >
                <span>→</span> Learn More
              </a>
            ) : (
              <Link
                href="/reserve"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
              >
                <span>→</span> Learn More
              </Link>
            )}
          </div>

          {/* Card 2: Email (Featured Dark Green Card) */}
          <div className="relative rounded-2xl border border-dashed border-white/25 bg-brand px-6 pb-6 pt-10 text-white shadow-md">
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
              {displayEmail}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
              Send us an email for private group bookings, custom menus, or
              general inquiries.
            </p>
            <a
              href={`mailto:${displayEmail}`}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:underline"
            >
              <span>→</span> Learn More
            </a>
          </div>

          {/* Card 3: Location */}
          <div className="relative rounded-2xl border border-dashed border-brand/35 bg-[#f4efe4] px-6 pb-6 pt-10 text-foreground">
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
            {businessInfo.googleMapsPinUrl ? (
              <a
                href={businessInfo.googleMapsPinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
              >
                <span>→</span> Learn More
              </a>
            ) : (
              <a
                href="#location-map"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
              >
                <span>→</span> Learn More
              </a>
            )}
          </div>
        </div>
      </section>

      {/* 3. WORKING TIME + MAP (LEFT) & GET IN TOUCH FORM (RIGHT) */}
      <section
        aria-labelledby="get-in-touch-heading"
        className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-24"
      >
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left Column: Working Time + Google Map */}
          <div>
            <h2 className="text-2xl font-bold text-brand">Our Working Time</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              We host morning and afternoon hands-on Sri Lankan cooking classes
              every week. Reach out anytime to reserve your spot.
            </p>

            <ul className="mt-5 space-y-3 text-sm text-foreground">
              <li className="flex items-center gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <svg
                    className="h-3 w-3"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </span>
                <span>Monday - Friday : 8:30 AM - 6:00 PM</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <svg
                    className="h-3 w-3"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </span>
                <span>Saturday : 8:30 AM - 6:00 PM</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/80 text-white">
                  <svg
                    className="h-3 w-3"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </span>
                <span>Sunday : By Reservation</span>
              </li>
            </ul>

            <div id="location-map" className="mt-8">
              <h2 className="text-2xl font-bold text-brand">Location :</h2>
              <GoogleMapSection
                locationQuery={mapQuery}
                locationLabel={displayLocation}
              />
            </div>
          </div>

          {/* Right Column: Get In Touch Form */}
          <div>
            <span className="inline-block rounded-full border border-brand/25 px-4 py-1 text-xs font-medium text-brand">
              Contact Us
            </span>
            <h2
              id="get-in-touch-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-brand sm:text-4xl"
            >
              Get In Touch !
            </h2>

            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
