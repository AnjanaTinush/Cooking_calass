import Image from "next/image";
import Link from "next/link";
import {
  businessInfo,
  reviewAndBookingLinks,
  socialLinks,
  whatsappHref,
} from "@/data/business";
import { siteColors } from "@/data/colors";
import { siteName } from "@/data/site";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/classes", label: "Timetable" },
  { href: "/classes/#timetable", label: "Book Your Cooking Class" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contact", label: "Contact Us" },
];

const externalLinkGroups = [
  { title: "Reviews & Booking", links: reviewAndBookingLinks },
  { title: "Follow Us", links: socialLinks },
];

const linkStyles =
  "text-white/90 transition hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edc19d]";
const headingStyles = "text-sm font-semibold uppercase tracking-[0.14em]";

export function Footer() {
  const phoneNumber = `+${businessInfo.whatsappNumber}`;

  return (
    <footer
      className="mt-8 rounded-t-[2rem] pb-16 text-white sm:pb-0"
      style={{ backgroundColor: siteColors.brand }}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1fr_0.75fr]">
          <div className="reveal-on-scroll min-w-0">
            <Link prefetch={false} href="/" aria-label={`${siteName} home`} className="inline-block">
              <Image
                src="/logo.webp"
                alt={siteName}
                width={440}
                height={293}
                sizes="96px"
                className="h-14 w-auto object-contain brightness-0 invert sm:h-16"
              />
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-white/85">
              Hands-on Sri Lankan cooking classes in {businessInfo.town}. Learn
              authentic family recipes with fresh market spices.
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a className={`${linkStyles} break-words`} href={`mailto:${businessInfo.email}`}>
                  {businessInfo.email}
                </a>
              </li>
              <li className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <a className={linkStyles} href={`tel:${phoneNumber}`}>
                  {phoneNumber}
                </a>
                <a className={linkStyles} href={whatsappHref}>
                  WhatsApp
                </a>
              </li>
            </ul>
            <Link prefetch={false}
              className="mt-5 inline-flex min-h-10 items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edc19d]"
              href="/classes#timetable"
              style={{
                backgroundColor: siteColors.highlight,
                color: siteColors.foreground,
              }}
            >
              Book Your Cooking Class
            </Link>
          </div>

          <nav className="reveal-on-scroll" aria-labelledby="footer-quick-links">
            <h2
              className={headingStyles}
              id="footer-quick-links"
              style={{ color: siteColors.highlight }}
            >
              Quick Links
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {quickLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link prefetch={false} className={linkStyles} href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {externalLinkGroups.map(({ title, links }) => (
            <div className="reveal-on-scroll" key={title}>
              <h2 className={headingStyles} style={{ color: siteColors.highlight }}>
                {title}
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <a className={linkStyles} href={href}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="reveal-on-scroll mt-10 border-t border-white/15 pt-6 text-xs text-white/75">
          <p>© 2026 {siteName}. Sri Lanka.</p>
        </div>
      </div>
    </footer>
  );
}
