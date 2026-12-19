# Cooking Class

A Next.js App Router starter for a cooking-class website, built with TypeScript
and Tailwind CSS.

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and set the site URL, Google Maps key, and
EmailJS values before deploying. The reservation form sends booking requests
through EmailJS and includes the guest details, selected lunch or dinner
session, WhatsApp number, dietary notes, and optional pickup location.

The EmailJS template can use these variables: `guest_name`, `guest_email`,
`whatsapp_number`, `guest_count`, `booking_date`, `class_session`,
`session_time`, `pickup_location`, `dietary_notes`, and `total_amount`.

## Booking analytics

When `NEXT_PUBLIC_GTM_ID` is set, the booking form pushes `booking_success`
after EmailJS accepts the request and `booking_whatsapp_click` when a guest
opens WhatsApp with a prepared request. Configure a GTM GA4 Event tag triggered
by `booking_success` with the GA4 event name `generate_lead`. Map the data layer
variables `currency`, `value`, `guest_count`, `class_session`, and `booking_method`
to event parameters. Configure `booking_whatsapp_click` as a separate intent
event. Mark `generate_lead` as a key event in GA4 if desired. The request does
not represent a confirmed or paid reservation.

If GTM is unset and `NEXT_PUBLIC_GA_ID` is configured, the site sends these
events directly using the Google Analytics integration. No guest contact or
dietary details are sent to analytics. Verify delivery in GA4 DebugView using
the deployed property's configuration.

## Project structure

```text
public/
  images/
    classes/
    dishes/
src/
  app/
    about/
    classes/
      [slug]/
    contact/
    reserve/
  components/
    classes/
    layout/
    reservation/
    ui/
  data/
```

## Useful commands

```bash
npm run lint
npm run build
npm run start
```
