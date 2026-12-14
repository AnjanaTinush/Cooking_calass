"use client";

import { useState } from "react";
import { buttonStyles } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { whatsappHref } from "@/data/business";
import { siteColors } from "@/data/colors";

const contactFaqs = [
  {
    q: "How far is the cooking class from Bandaranaike International Airport (CMB)?",
    a: "We are about 20 minutes by taxi or tuk-tuk from Bandaranaike International Airport, making our Negombo cooking class easy to join on your arrival or departure day.",
  },
  {
    q: "Can my hotel or guesthouse in Negombo arrange transport?",
    a: "Yes! Any hotel or tuk-tuk driver in Negombo Beach or Negombo city can drop you right at our gate using the Google Maps pin we send upon booking.",
  },
  {
    q: "Is there parking available if we arrive with a private driver?",
    a: "Yes, we have safe space for tuk-tuks and private tour vehicles right outside our home kitchen.",
  },
];

export function ContactSeoSections() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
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
                <li>• 20 mins from Colombo Airport (CMB) — ideal if you&apos;re looking for a cooking class near Negombo Airport</li>
                <li>• 5–10 mins from Negombo Beach hotels</li>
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
      <section
        aria-labelledby="contact-faq-heading"
        className="bg-background py-14 sm:py-20"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal className="text-center">
            <p
              className="text-sm font-semibold uppercase tracking-[0.16em]"
              style={{ color: siteColors.accent }}
            >
              FAQ
            </p>
            <h2
              className="mt-2 text-3xl font-semibold tracking-tight text-brand sm:text-4xl"
              id="contact-faq-heading"
            >
              Questions Before Your Visit?
            </h2>
          </Reveal>

          <div className="mt-8 space-y-3">
            {contactFaqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <Reveal key={item.q} delayMs={idx * 70}>
                  <div className="rounded-2xl border border-brand/10 bg-white shadow-xs">
                    <button
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-brand"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      type="button"
                    >
                      <span>{item.q}</span>
                      <span className="text-xl leading-none text-muted">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm leading-6 text-muted">
                        {item.a}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section
        aria-labelledby="whatsapp-cta-heading"
        className="bg-brand py-16 text-center text-white sm:py-20"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal direction="scale">
            <h2
              className="text-3xl font-semibold tracking-tight sm:text-4xl"
              id="whatsapp-cta-heading"
            >
              Chat With Us on WhatsApp
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-white/85">
              Need quick directions, same-day availability, or custom group
              arrangements in Negombo? Message us directly on WhatsApp.
            </p>
            <div className="mt-7 flex justify-center">
              <a
                className={`${buttonStyles} bg-white text-brand hover:bg-white/90`}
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
