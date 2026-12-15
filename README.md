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
