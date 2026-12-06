import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import {
  businessInfo,
  getDietaryWhatsAppHref,
  getLocationLabel,
} from "@/data/business";

const townLabel = getLocationLabel();

const pageTitle = `Contact & Directions | Sri Lankan Cooking Class in ${townLabel}`;
const pageDescription = `Find our Sri Lankan cooking class in ${townLabel}. Get directions to the meeting point or WhatsApp us about dietary requirements before booking.`;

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
  const hasEntrancePhoto = Boolean(businessInfo.entrancePhoto);

  const directionItems = [
    { label: "Address", value: businessInfo.address },
    { label: "Meeting point", value: businessInfo.meetingPoint },
    { label: "Look for", value: businessInfo.lookFor },
    { label: "Getting here", value: businessInfo.gettingHere },
    { label: "Tuk-tuk, taxi & parking", value: businessInfo.transportNotes },
  ].filter((item): item is { label: string; value: string } =>
    Boolean(item.value),
  );

  const hasMapOrDirections =
    directionItems.length > 0 ||
    Boolean(businessInfo.googleMapsPinUrl) ||
    Boolean(businessInfo.googleMapsEmbedUrl);

  return (
    <div className="bg-white">
      {/* 1. CONTACT HERO */}
      <section
        aria-labelledby="contact-hero-heading"
        className="mx-auto max-w-7xl px-4 pb-12 pt-28 sm:px-6 sm:pb-16 sm:pt-32"
      >
        <div
          className={`grid items-center gap-10 ${
            hasEntrancePhoto ? "lg:grid-cols-[1.08fr_0.92fr] lg:gap-12" : ""
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              CONTACT &amp; DIRECTIONS
            </p>
            <h1
              id="contact-hero-heading"
              className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-brand sm:text-5xl"
            >
              Contact Our Sri Lankan Cooking Class
            </h1>
            <p className="mt-5 text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Have a question before you book? Message us about dietary
              requirements, your group, or how to find our kitchen.
            </p>

            {(whatsappHref || businessInfo.email) && (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
                  >
                    Ask About Dietary Requirements
                  </a>
                ) : null}

                {businessInfo.email ? (
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${businessInfo.email}`}
                      className={`${buttonStyles} border border-brand/25 bg-white text-brand hover:bg-brand/5`}
                    >
                      Email Us
                    </a>
                    <span className="select-all text-sm font-medium text-foreground">
                      {businessInfo.email}
                    </span>
                  </div>
                ) : null}
              </div>
            )}
          </div>

          {businessInfo.entrancePhoto ? (
            <div className="relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[400px]">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-dashed border-brand/25"
              />
              <div className="relative aspect-square w-[84%] overflow-hidden rounded-full border-4 border-white bg-[#f7f8f6] shadow-md">
                <Image
                  src={businessInfo.entrancePhoto.src}
                  alt={businessInfo.entrancePhoto.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 320px, 360px"
                  className="object-cover"
                />
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* 2. MAP AND MEETING POINT */}
      {hasMapOrDirections ? (
        <section
          aria-labelledby="map-meeting-heading"
          className="bg-[#f7f8f6] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2
              id="map-meeting-heading"
              className="text-2xl font-semibold tracking-tight text-brand sm:text-4xl"
            >
              Find Our Cooking Class in {townLabel}
            </h2>

            <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
              {/* Directions card first on mobile, right column on desktop */}
              <Reveal className="order-1 lg:order-2">
                <div className="rounded-3xl border border-brand/10 bg-white p-6 shadow-sm sm:p-8">
                  {directionItems.length > 0 ? (
                    <dl className="space-y-4">
                      {directionItems.map((item) => (
                        <div key={item.label}>
                          <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                            {item.label}
                          </dt>
                          <dd className="mt-1 text-sm leading-6 text-foreground sm:text-base">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}

                  {businessInfo.googleMapsPinUrl ? (
                    <a
                      href={businessInfo.googleMapsPinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${buttonStyles} ${
                        directionItems.length > 0 ? "mt-6" : ""
                      } bg-brand text-white hover:bg-[#294231]`}
                    >
                      Open in Google Maps
                    </a>
                  ) : null}
                </div>
              </Reveal>

              {/* Map embed second on mobile, left column on desktop */}
              {businessInfo.googleMapsEmbedUrl ? (
                <div className="order-2 overflow-hidden rounded-3xl border border-brand/15 bg-white shadow-sm lg:order-1">
                  <iframe
                    title={`Map showing our Sri Lankan cooking class in ${townLabel}`}
                    src={businessInfo.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[320px] w-full border-0 sm:h-[400px]"
                    allowFullScreen
                  />
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* 3. DIETARY REQUIREMENTS */}
      <section
        aria-labelledby="dietary-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20"
      >
        <Reveal>
          <div className="rounded-3xl border border-brand/15 bg-[#f7f8f6] p-6 sm:p-10">
            <div className="max-w-2xl">
              <h2
                id="dietary-heading"
                className="text-2xl font-semibold tracking-tight text-brand sm:text-4xl"
              >
                Ask Us About Dietary Requirements Before Booking
              </h2>
              <p className="mt-3 text-base leading-7 text-muted">
                If you have a food allergy or need a vegetarian, vegan, or other
                dietary option, please message us before booking. Tell us what
                you need so we can explain what we can accommodate.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
                  >
                    Ask About Dietary Requirements
                  </a>
                ) : null}

                <Link
                  href="/classes#timetable"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-brand underline decoration-brand/35 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  View Class Times
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
