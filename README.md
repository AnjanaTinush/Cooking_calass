# Cooking Class

A Next.js App Router starter for a cooking-class website, built with TypeScript
and Tailwind CSS.

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the
canonical site URL before deploying. It is used to generate metadata, robots,
and sitemap URLs.

The reservation form is a UI scaffold and does not send or store submissions
until it is connected to a booking service.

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
