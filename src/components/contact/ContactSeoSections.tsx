"use client";

import { buttonStyles } from "@/components/ui/Button";
import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
import { Reveal } from "@/components/ui/Reveal";
import { whatsappHref } from "@/data/business";
import { siteColors } from "@/data/colors";

const contactFaqs: FaqItem[] = [
  {
    q: "Where is Negombo Cooking Class located?",
    a: "Our Sri Lankan cooking experience is located in the Negombo area. Visit our Contact page for our exact address, Google Maps location, and directions to the cooking venue.",
  },
  {
    q: "Is your cooking class near Colombo International Airport?",
    a: "Yes! Our cooking class is based in Negombo, just a short drive from Colombo International Airport (CMB), making it an ideal experience on your arrival or departure day.",
  },
  {
    q: "Can I attend a cooking class before my flight from Colombo Airport?",
    a: "Depending on your flight schedule and class availability, you can enjoy a Lunch (10:00 AM – 2:00 PM) or Dinner (4:00 PM – 8:00 PM) session before leaving Sri Lanka. Please allow sufficient time for the 3–4 hour class, transport, and airport check-in.",
  },
  {
    q: "How do I get to the cooking class from my hotel in Negombo?",
    a: "You can use the Google Maps location provided on our Contact page to plan your journey. Contact us if you need assistance arranging transport or finding the cooking venue.",
  },
  {
    q: "Do you offer hotel pickup and drop-off in Negombo?",
    a: "Please contact us before booking to enquire about available transport arrangements and any applicable additional charges.",
  },
  {
    q: "Are the cooking classes conducted in English?",
    a: "Yes, our cooking demonstrations are conducted in English. Please contact us if you have any specific language questions before booking.",
  },
  {
    q: "Can you accommodate food allergies and special dietary requirements?",
    a: "Please inform us about food allergies, intolerances, and dietary restrictions before making a reservation so we can tailor the curries and ingredients safely for you.",
  },
  {
    q: "How can I contact Negombo Cooking Class directly?",
    a: "You can contact us anytime through WhatsApp, email, or our website contact form for information about bookings, dietary preferences, and directions.",
  },
];

export function ContactSeoSections() {
  const waLink = whatsappHref;

  return (
    <>
      {/* Directions, Opening Hours & Special Requests */}
      <section
        aria-labelledby="directions-heading"
        className="bg-surface/60 py-14 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3">
          <Reveal delayMs={0}>
            <div className="h-full rounded-3xl border border-brand/10 bg-white p-6 shadow-xs">
              <p
                className="text-xs font-semibold uppercase tracking-[0.16em]"
                style={{ color: siteColors.accent }}
              >
                DIRECTIONS
              </p>
              <h2
                className="mt-2 text-xl font-semibold text-brand"
                id="directions-heading"
              >
                How to Reach Our Cooking Class
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                <li>• 5 mins from Colombo international Airport (CMB) — ideal if you&apos;re looking for a cooking class near Negombo Airport</li>
                <li>• 20 mins from Negombo Beach hotels</li>
                <li>• 10 mins from Negombo city &amp; lagoon</li>
              </ul>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="h-full rounded-3xl border border-brand/10 bg-white p-6 shadow-xs">
              <p
                className="text-xs font-semibold uppercase tracking-[0.16em]"
                style={{ color: siteColors.accent }}
              >
                OPENING HOURS
              </p>
              <h2 className="mt-2 text-xl font-semibold text-brand">
                When We&apos;re Available
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                We host daily morning (lunch) and evening (dinner) cooking
                sessions in Negombo, 7 days a week. Messages are answered
                daily between 8:00 AM and 9:00 PM (Sri Lanka Time).
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={200}>
            <div className="h-full rounded-3xl border border-brand/10 bg-white p-6 shadow-xs">
              <p
                className="text-xs font-semibold uppercase tracking-[0.16em]"
                style={{ color: siteColors.accent }}
              >
                SPECIAL REQUESTS
              </p>
              <h2 className="mt-2 text-xl font-semibold text-brand">
                Let Us Personalise Your Experience
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                Planning a private class, family group, or have vegetarian,
                vegan, or allergy requirements? Let us know and we will tailor
                the menu for you.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <FaqAccordion
        className="bg-background py-14 sm:py-20"
        heading="Planning Your Visit to Our Cooking Class"
        id="contact-faq"
        items={contactFaqs}
        subtitle="Location & Travel"
      />

      {/* WhatsApp CTA */}
      <section
        aria-labelledby="whatsapp-cta-heading"
        className="py-16 text-center sm:py-20"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal direction="scale">
            <h2
              className="text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
              id="whatsapp-cta-heading"
            >
              Chat With Us on WhatsApp
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-muted">
              Need quick directions, same-day availability, or custom group
              arrangements in Negombo? Message us directly on WhatsApp.
            </p>
            <div className="mt-7 flex justify-center">
              <a
                className={`${buttonStyles} bg-brand text-white hover:bg-[#294231]`}
                href={waLink}
                rel="noopener noreferrer"
                target="_blank"
              >
                Message on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
